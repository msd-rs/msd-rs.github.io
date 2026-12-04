import path from "node:path";
import { serve } from "bun";
import index from "./index.html";
import {
  buildLlmsTxt,
  buildRobotsTxt,
  buildSitemapXml,
} from "./lib/seo";

const publicDir = path.join(process.cwd(), "public");

const server = serve({
  routes: {
    "/": index,
    "/en": index,
    "/en/": index,
    "/robots.txt": () =>
      new Response(buildRobotsTxt(), {
        headers: { "Content-Type": "text/plain; charset=utf-8" },
      }),
    "/sitemap.xml": () =>
      new Response(buildSitemapXml(), {
        headers: { "Content-Type": "application/xml; charset=utf-8" },
      }),
    "/llms.txt": () =>
      new Response(buildLlmsTxt(), {
        headers: { "Content-Type": "text/plain; charset=utf-8" },
      }),
    "/og-image.png": () =>
      new Response(Bun.file(path.join(publicDir, "og-image.png"))),
    "/apple-touch-icon.png": () =>
      new Response(Bun.file(path.join(publicDir, "apple-touch-icon.png"))),
    "/*": index,
  },

  development: process.env.NODE_ENV !== "production" && {
    // Enable browser hot reloading in development
    hmr: true,

    // Echo console logs from the browser to the server
    console: true,
  },
});

console.log(`🚀 Server running at ${server.url}`);
