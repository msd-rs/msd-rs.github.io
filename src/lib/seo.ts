import { REPO_LINKS } from "./data";
import type { Lang } from "./i18n";

export const SITE_URL = "https://msd-rs.github.io";
export const SITE_NAME = "msd-rs";
export const OG_IMAGE_URL = `${SITE_URL}/og-image.png`;
export const APPLE_ICON_URL = `${SITE_URL}/apple-touch-icon.png`;

export interface PageSeo {
  lang: "zh-CN" | "en";
  shortLang: Lang;
  path: "/" | "/en/";
  alternatePath: "/en/" | "/";
  canonicalUrl: string;
  alternateZhUrl: string;
  alternateEnUrl: string;
  ogLocale: "zh_CN" | "en_US";
  ogLocaleAlternate: "en_US" | "zh_CN";
  title: string;
  description: string;
  keywords: string;
  ogImageUrl: string;
  ogImageAlt: string;
}

const PAGE_SEO: Record<Lang, PageSeo> = {
  zh: {
    lang: "zh-CN",
    shortLang: "zh",
    path: "/",
    alternatePath: "/en/",
    canonicalUrl: `${SITE_URL}/`,
    alternateZhUrl: `${SITE_URL}/`,
    alternateEnUrl: `${SITE_URL}/en/`,
    ogLocale: "zh_CN",
    ogLocaleAlternate: "en_US",
    title: "msd-rs — AI-First 高性能开源量化投研平台",
    description:
      "msd-rs 是面向 AI 时代的高性能开源量化投研平台，整合 msd-backtest 向量化回测框架、py-alpha-lib Rust 并行因子库（729× 加速）与 msd RocksDB 零拷贝时序数据库（10M/s 查询），助力 AI Agent 与研究员实现端到端量化闭环。",
    keywords:
      "msd-rs, msd-backtest, py-alpha-lib, msd, 量化回测, 量化投研, AI量化, 时序数据库, RocksDB, Rust, Alpha101, 因子计算, MCP",
    ogImageUrl: OG_IMAGE_URL,
    ogImageAlt:
      "msd-rs — AI-First Quantitative Research Platform (msd-backtest, py-alpha-lib, msd)",
  },
  en: {
    lang: "en",
    shortLang: "en",
    path: "/en/",
    alternatePath: "/",
    canonicalUrl: `${SITE_URL}/en/`,
    alternateZhUrl: `${SITE_URL}/`,
    alternateEnUrl: `${SITE_URL}/en/`,
    ogLocale: "en_US",
    ogLocaleAlternate: "zh_CN",
    title: "msd-rs — AI-First Open-Source Quantitative Research Platform",
    description:
      "msd-rs is an AI-First open-source quantitative research platform uniting the msd-backtest vectorized backtester, py-alpha-lib Rust factor engine (729x faster than pandas), and msd zero-copy RocksDB time-series database (up to 10M rows/s).",
    keywords:
      "msd-rs, msd-backtest, py-alpha-lib, msd, quantitative finance, backtesting, factor engine, time-series database, Rust, PyO3, RocksDB, Alpha 101, MCP",
    ogImageUrl: OG_IMAGE_URL,
    ogImageAlt:
      "msd-rs — AI-First Quantitative Research Platform (msd-backtest, py-alpha-lib, msd)",
  },
};

export function getPageSeo(lang: Lang): PageSeo {
  return PAGE_SEO[lang];
}

function escapeHtmlAttr(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

export function buildJsonLd(lang: Lang): Record<string, unknown> {
  const seo = getPageSeo(lang);
  const isZh = lang === "zh";

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        logo: {
          "@type": "ImageObject",
          url: APPLE_ICON_URL,
        },
        sameAs: [REPO_LINKS.org],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        inLanguage: seo.lang,
        description: seo.description,
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#msd-backtest`,
        name: "msd-backtest",
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Linux, macOS, Windows",
        softwareVersion: "0.3.4",
        license: "https://opensource.org/license/bsd-2-clause",
        codeRepository: REPO_LINKS.backtest,
        url: REPO_LINKS.backtest,
        programmingLanguage: "Python",
        description: isZh
          ? "基于 Python 的 AI-First 高性能向量化量化投研与回测框架（mbt），支持因子评估、横截面选股、单标的交易与多资产组合再平衡。"
          : "AI-First vectorized Python quantitative research and backtesting framework supporting factor evaluation, cross-sectional screening, trading, and portfolio rebalancing.",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        author: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#py-alpha-lib`,
        name: "py-alpha-lib",
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Linux, macOS, Windows",
        softwareVersion: "0.5.5",
        codeRepository: REPO_LINKS.alpha,
        url: REPO_LINKS.alpha,
        programmingLanguage: ["Rust", "Python", "WebAssembly", "Lua"],
        description: isZh
          ? "基于 Rust、PyO3 与 Rayon 的高性能滚动窗口与截面因子算法库，Alpha 101 全量计算比 pandas 快 729 倍。"
          : "High-performance rolling-window and cross-sectional factor library written in Rust with PyO3, JS/WASM, and Lua bindings—up to 729x faster than pandas on Alpha 101.",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        author: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#msd`,
        name: "msd",
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Linux, macOS, Windows",
        softwareVersion: "0.1.29",
        license: "https://www.gnu.org/licenses/agpl-3.0.html",
        codeRepository: REPO_LINKS.msd,
        url: REPO_LINKS.msd,
        programmingLanguage: ["Rust", "Python"],
        description: isZh
          ? "Micro Strategy Daemon——基于 RocksDB 的纯 Rust 金融量化时序数据库，内置 MCP 服务与 TableFrame 零拷贝 NumPy 协议。"
          : "Micro Strategy Daemon — pure Rust RocksDB time-series database for quantitative finance with built-in MCP server and zero-copy NumPy TableFrame protocol.",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        author: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
    ],
  };
}

export function renderSeoHeadTags(lang: Lang): string {
  const seo = getPageSeo(lang);
  const jsonLd = JSON.stringify(buildJsonLd(lang)).replaceAll("</", "<\\/");

  return [
    `<meta name="description" content="${escapeHtmlAttr(seo.description)}" />`,
    `<meta name="keywords" content="${escapeHtmlAttr(seo.keywords)}" />`,
    `<meta name="robots" content="index, follow" />`,
    `<link rel="canonical" href="${escapeHtmlAttr(seo.canonicalUrl)}" />`,
    `<link rel="alternate" hreflang="zh-CN" href="${escapeHtmlAttr(seo.alternateZhUrl)}" />`,
    `<link rel="alternate" hreflang="en" href="${escapeHtmlAttr(seo.alternateEnUrl)}" />`,
    `<link rel="alternate" hreflang="x-default" href="${escapeHtmlAttr(seo.alternateZhUrl)}" />`,
    `<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:title" content="${escapeHtmlAttr(seo.title)}" />`,
    `<meta property="og:description" content="${escapeHtmlAttr(seo.description)}" />`,
    `<meta property="og:url" content="${escapeHtmlAttr(seo.canonicalUrl)}" />`,
    `<meta property="og:locale" content="${seo.ogLocale}" />`,
    `<meta property="og:locale:alternate" content="${seo.ogLocaleAlternate}" />`,
    `<meta property="og:image" content="${escapeHtmlAttr(seo.ogImageUrl)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escapeHtmlAttr(seo.ogImageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtmlAttr(seo.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtmlAttr(seo.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtmlAttr(seo.ogImageUrl)}" />`,
    `<meta name="twitter:image:alt" content="${escapeHtmlAttr(seo.ogImageAlt)}" />`,
    `<script type="application/ld+json">${jsonLd}</script>`,
  ].join("\n    ");
}

export function buildRobotsTxt(): string {
  return `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
}

export function buildSitemapXml(lastmod = new Date().toISOString().slice(0, 10)): string {
  const zhUrl = `${SITE_URL}/`;
  const enUrl = `${SITE_URL}/en/`;

  const alternateLinks = [
    `    <xhtml:link rel="alternate" hreflang="zh-CN" href="${zhUrl}" />`,
    `    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}" />`,
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${zhUrl}" />`,
  ].join("\n");

  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"`,
    `        xmlns:xhtml="http://www.w3.org/1999/xhtml">`,
    `  <url>`,
    `    <loc>${zhUrl}</loc>`,
    alternateLinks,
    `    <lastmod>${lastmod}</lastmod>`,
    `    <changefreq>weekly</changefreq>`,
    `    <priority>1.0</priority>`,
    `  </url>`,
    `  <url>`,
    `    <loc>${enUrl}</loc>`,
    alternateLinks,
    `    <lastmod>${lastmod}</lastmod>`,
    `    <changefreq>weekly</changefreq>`,
    `    <priority>0.9</priority>`,
    `  </url>`,
    `</urlset>`,
    ``,
  ].join("\n");
}

export function buildLlmsTxt(): string {
  return `# msd-rs

> AI-First open-source quantitative research platform powered by Rust and Python.

- Website (ZH): ${SITE_URL}/
- Website (EN): ${SITE_URL}/en/
- GitHub Organization: ${REPO_LINKS.org}

## Core Projects

- **msd-backtest** (${REPO_LINKS.backtest}, v0.3.4, BSD-2-Clause): AI-First vectorized quantitative research and backtesting framework (\`mbt\`). Supports Factor evaluation (\`mbt.factor\`), multi-stage Selector (\`mbt.Selector\`), single-asset Strategy (\`mbt.Strategy\`), and shared-cash PortfolioStrategy (\`mbt.PortfolioStrategy\`) with strict lookahead protection and \`mbt-server\` Web UI. Install: \`uv add "msd-backtest[cli]"\`. AI Skill: \`npx skills add msd-rs/msd-backtest\`.
- **py-alpha-lib** (${REPO_LINKS.alpha}, v0.5.5): Rust + PyO3 + Rayon rolling-window and cross-sectional factor engine (\`alpha\`) with 60+ operators, \`alpha.lang\` transpiler, and Python / JS(WASM) / Lua bindings. Install: \`pip install py-alpha-lib\`.
- **msd** (${REPO_LINKS.msd}, v0.1.29, AGPL-3.0): Micro Strategy Daemon — single-binary pure Rust + RocksDB time-series database optimized for quantitative finance. Features built-in MCP server, \`msd shell\`, and zero-copy \`TableFrame\` binary protocol directly mapping to NumPy/pandas/polars. Releases: ${REPO_LINKS.msdReleases}. Python client: \`pip install pymsd\`.

## Verified Benchmarks

- **Alpha 101 (4,000 stocks × 261 trading days)**: \`py-alpha-lib\` computes all 101/101 factors in 3.9s (0.3s load + 3.6s compute), achieving a 729× speedup vs. pandas (2,675s / 44 min) and 46× vs. polars_ta (58.3s).
- **GTJA Alpha 191 (4,000 stocks × 261 trading days)**: 190/191 factors computed in ~4.5s (avg 24ms/factor).
- **msd Throughput (100M OHLCV rows, 10K stocks, 8C 16G SSD)**: ~8.73M rows/s DataFrame binary insert, ~5.23M rows/s CSV import, ~7.84M–10M rows/s full query to Python DataFrame (~40.5× faster real Python read throughput than general TSDB Python drivers).
- **msd-backtest Market-Wide Speed**: 5,031-stock volume breakout screen in 0.04s; 3-yr earnings growth + top 20% cap + MA15 screen in 0.07s; 5,000-stock × 5-year daily Dreman portfolio backtest in 5.0s.
`;
}
