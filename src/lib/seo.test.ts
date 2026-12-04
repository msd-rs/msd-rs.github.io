import { describe, expect, test } from "bun:test";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { App } from "../App";
import { detectLangFromPath } from "./i18n";
import {
  buildJsonLd,
  buildLlmsTxt,
  buildRobotsTxt,
  buildSitemapXml,
  getPageSeo,
  renderSeoHeadTags,
  SITE_URL,
} from "./seo";

describe("SEO metadata and discovery generators", () => {
  test("getPageSeo returns distinct canonicals and localized metadata for zh and en", () => {
    const zh = getPageSeo("zh");
    const en = getPageSeo("en");

    expect(zh.lang).toBe("zh-CN");
    expect(zh.canonicalUrl).toBe(`${SITE_URL}/`);
    expect(zh.alternateEnUrl).toBe(`${SITE_URL}/en/`);

    expect(en.lang).toBe("en");
    expect(en.canonicalUrl).toBe(`${SITE_URL}/en/`);
    expect(en.alternateZhUrl).toBe(`${SITE_URL}/`);

    expect(zh.title).not.toBe(en.title);
    expect(zh.description).not.toBe(en.description);
  });

  test("detectLangFromPath resolves /en/ routes accurately", () => {
    expect(detectLangFromPath("/")).toBeNull();
    expect(detectLangFromPath("/en")).toBe("en");
    expect(detectLangFromPath("/en/")).toBe("en");
  });

  test("renderSeoHeadTags emits canonical, hreflang, OG, Twitter, and valid JSON-LD", () => {
    for (const lang of ["zh", "en"] as const) {
      const headHtml = renderSeoHeadTags(lang);
      const seo = getPageSeo(lang);

      expect(headHtml).toContain(`<link rel="canonical" href="${seo.canonicalUrl}" />`);
      expect(headHtml).toContain(
        `<link rel="alternate" hreflang="zh-CN" href="${SITE_URL}/" />`,
      );
      expect(headHtml).toContain(
        `<link rel="alternate" hreflang="en" href="${SITE_URL}/en/" />`,
      );
      expect(headHtml).toContain(
        `<link rel="alternate" hreflang="x-default" href="${SITE_URL}/" />`,
      );
      expect(headHtml).toContain(`<meta property="og:title"`);
      expect(headHtml).toContain(`<meta property="og:image" content="${SITE_URL}/og-image.png" />`);
      expect(headHtml).toContain(`<meta name="twitter:card" content="summary_large_image" />`);

      const match = headHtml.match(
        /<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
      );
      expect(match?.[1]).toBeDefined();
      const parsed = JSON.parse(match![1]!);
      expect(parsed["@context"]).toBe("https://schema.org");
    }
  });

  test("buildJsonLd includes Organization, WebSite, and all 3 core projects", () => {
    const ld = buildJsonLd("en");
    const graph = ld["@graph"] as Array<Record<string, unknown>>;
    const types = graph.map((node) => node["@type"]);
    const names = graph.map((node) => node.name);

    expect(types).toContain("Organization");
    expect(types).toContain("WebSite");
    expect(names).toContain("msd-backtest");
    expect(names).toContain("py-alpha-lib");
    expect(names).toContain("msd");
  });

  test("robots.txt, sitemap.xml, and llms.txt contain expected directives and URLs", () => {
    const robots = buildRobotsTxt();
    expect(robots).toContain("User-agent: *");
    expect(robots).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);

    const sitemap = buildSitemapXml("2026-12-04");
    expect(sitemap).toContain(`<loc>${SITE_URL}/</loc>`);
    expect(sitemap).toContain(`<loc>${SITE_URL}/en/</loc>`);
    expect(sitemap).toContain('hreflang="zh-CN"');
    expect(sitemap).toContain('hreflang="en"');
    expect(sitemap).toContain('hreflang="x-default"');

    const llms = buildLlmsTxt();
    expect(llms).toContain("msd-backtest");
    expect(llms).toContain("py-alpha-lib");
    expect(llms).toContain("msd");
    expect(llms).toContain("npx skills add msd-rs/msd-backtest");
  });
});

describe("SSR pre-rendering and crawlable content", () => {
  test("renderToString renders full Chinese content including hidden tab panels", () => {
    const html = renderToString(createElement(App, { initialLang: "zh" }));

    expect(html).toContain("<h1");
    expect(html).toContain("面向 AI 时代的");
    // Crawlable language switch link
    expect(html).toContain('href="/en/"');
    expect(html).toContain('hrefLang="en"');
    // All 3 benchmark suites present in static HTML
    expect(html).toContain("729×");
    expect(html).toContain("~8,734,969 rows/s");
    expect(html).toContain("0.04s");
    // All 4 quickstart code blocks present in static HTML
    expect(html).toContain("npx skills add msd-rs/msd-backtest");
    expect(html).toContain("LowPBSelector");
    expect(html).toContain("ExecContext");
    expect(html).toContain("query_join");
    // All 7 tab panels (3 benchmark + 4 quickstart) stay mounted in DOM for indexing
    expect(html.match(/role="tabpanel"/g)?.length).toBe(7);
    expect(html).toContain('hidden=""');
  });

  test("renderToString renders full English content with link back to Chinese root", () => {
    const html = renderToString(createElement(App, { initialLang: "en" }));

    expect(html).toContain("<h1");
    expect(html).toContain("AI-First Open-Source");
    expect(html).toContain('href="/"');
    expect(html).toContain('hrefLang="zh-CN"');
    expect(html).toContain("~8,734,969 rows/s");
    expect(html).toContain("LowPBSelector");
  });
});
