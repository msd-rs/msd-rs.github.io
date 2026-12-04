import tailwind from "bun-plugin-tailwind";
import { rm } from "node:fs/promises";
import path from "node:path";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { App } from "./src/App";
import type { Lang } from "./src/lib/i18n";
import {
  buildLlmsTxt,
  buildRobotsTxt,
  buildSitemapXml,
  getPageSeo,
  renderSeoHeadTags,
} from "./src/lib/seo";

const outdir = path.join(process.cwd(), "dist");
await rm(outdir, { recursive: true, force: true });

const entrypoints = [...new Bun.Glob("src/**/*.html").scanSync()];

const result = await Bun.build({
  entrypoints,
  outdir,
  plugins: [tailwind],
  minify: true,
  target: "browser",
  sourcemap: "linked",
  publicPath: "/",
  define: {
    "process.env.NODE_ENV": JSON.stringify("production"),
  },
});

if (!result.success) {
  for (const log of result.logs) {
    console.error(log);
  }
  process.exit(1);
}

for (const output of result.outputs) {
  console.log(
    ` ${path.relative(process.cwd(), output.path)}  ${(output.size / 1024).toFixed(1)} KB`,
  );
}

const templateHtmlPath = path.join(outdir, "index.html");
const rawTemplateHtml = await Bun.file(templateHtmlPath).text();

// Ensure bundled asset references use root-relative paths so /en/ resolves them properly
const baseTemplateHtml = rawTemplateHtml
  .replace(/(href|src)="\.\//g, '$1="/')
  .replace(/<meta\s+name="description"[^>]*>/i, "");

const targets: Array<{ lang: Lang; outPath: string }> = [
  { lang: "zh", outPath: path.join(outdir, "index.html") },
  { lang: "en", outPath: path.join(outdir, "en", "index.html") },
];

for (const target of targets) {
  const seo = getPageSeo(target.lang);
  const appHtml = renderToString(
    createElement(App, { initialLang: target.lang }),
  );
  const seoHeadTags = renderSeoHeadTags(target.lang);

  const renderedHtml = baseTemplateHtml
    .replace(
      /<html[^>]*>/i,
      `<html lang="${seo.lang}" data-initial-lang="${seo.shortLang}">`,
    )
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${seo.title}</title>`)
    .replace("<!-- SEO_HEAD -->", seoHeadTags)
    .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

  await Bun.write(target.outPath, renderedHtml);
  const sizeKb = (Buffer.byteLength(renderedHtml, "utf8") / 1024).toFixed(1);
  console.log(
    ` ${path.relative(process.cwd(), target.outPath)}  ${sizeKb} KB (SSG ${seo.lang})`,
  );
}

// Copy static public assets (OG image, Apple Touch Icon)
const publicAssets = ["og-image.png", "apple-touch-icon.png"];
for (const asset of publicAssets) {
  const srcPath = path.join(process.cwd(), "public", asset);
  const dstPath = path.join(outdir, asset);
  const file = Bun.file(srcPath);
  if (!(await file.exists())) {
    throw new Error(`Missing required public asset: ${srcPath}`);
  }
  await Bun.write(dstPath, file);
  console.log(
    ` ${path.relative(process.cwd(), dstPath)}  ${(file.size / 1024).toFixed(1)} KB`,
  );
}

// Generate crawler & AI discovery artifacts
const discoveryFiles: Array<{ name: string; content: string }> = [
  { name: "robots.txt", content: buildRobotsTxt() },
  { name: "sitemap.xml", content: buildSitemapXml() },
  { name: "llms.txt", content: buildLlmsTxt() },
];

for (const entry of discoveryFiles) {
  const filePath = path.join(outdir, entry.name);
  await Bun.write(filePath, entry.content);
  const sizeKb = (Buffer.byteLength(entry.content, "utf8") / 1024).toFixed(1);
  console.log(` ${path.relative(process.cwd(), filePath)}  ${sizeKb} KB`);
}
