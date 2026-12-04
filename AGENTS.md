Default to using Bun instead of Node.js.

- Use `bun <file>` instead of `node <file>` or `ts-node <file>`
- Use `bun test` instead of `jest` or `vitest`
- Use `bun check` instead of `tsc --noEmit`
- Use `bun build <file.html|file.ts|file.css>` instead of `webpack` or `esbuild`
- Use `bun install` instead of `npm install` or `yarn install` or `pnpm install`
- Use `bun run <script>` instead of `npm run <script>` or `yarn run <script>` or `pnpm run <script>`
- Use `bunx <package> <command>` instead of `npx <package> <command>`
- Bun automatically loads .env, so don't use dotenv.

## APIs

- `Bun.serve()` supports WebSockets, HTTPS, and routes. Don't use `express`.
- `bun:sqlite` for SQLite. Don't use `better-sqlite3`.
- `Bun.redis` for Redis. Don't use `ioredis`.
- `Bun.sql` for Postgres. Don't use `pg` or `postgres.js`.
- `WebSocket` is built-in. Don't use `ws`.
- Prefer `Bun.file` over `node:fs`'s readFile/writeFile
- Bun.$`ls` instead of execa.

## Testing

Use `bun test` to run tests.

```ts#index.test.ts
import { test, expect } from "bun:test";

test("hello world", () => {
  expect(1).toBe(1);
});
```

## Type checking

Use `bun check` to type check the project. It reads `tsconfig.json` and reports the same errors as `tsc`.

- `bun check src/index.ts` checks one file and what it imports
- `bun --check src/index.ts`, `bun test --check` and `bun build --check` type check first, and do nothing else if there is an error

## Frontend

Use HTML imports with `Bun.serve()`. Don't use `vite`. HTML imports fully support React, CSS, Tailwind.

Server:

```ts#index.ts
import index from "./index.html"

Bun.serve({
  routes: {
    "/": index,
    "/api/users/:id": {
      GET: (req) => {
        return new Response(JSON.stringify({ id: req.params.id }));
      },
    },
  },
  // optional websocket support
  websocket: {
    open: (ws) => {
      ws.send("Hello, world!");
    },
    message: (ws, message) => {
      ws.send(message);
    },
    close: (ws) => {
      // handle close
    }
  },
  development: {
    hmr: true,
    console: true,
  }
})
```

HTML files can import .tsx, .jsx or .js files directly and Bun's bundler will transpile & bundle automatically. `<link>` tags can point to stylesheets and Bun's CSS bundler will bundle.

```html#index.html
<html>
  <body>
    <h1>Hello, world!</h1>
    <script type="module" src="./frontend.tsx"></script>
  </body>
</html>
```

With the following `frontend.tsx`:

```tsx#frontend.tsx
import React from "react";
import { createRoot } from "react-dom/client";

// import .css files directly and it works
import './index.css';

const root = createRoot(document.body);

export default function Frontend() {
  return <h1>Hello, world!</h1>;
}

root.render(<Frontend />);
```

Then, run index.ts

```sh
bun --hot ./index.ts
```

For more information, read the Bun API docs in `node_modules/bun-types/docs/**.mdx`.

## SEO & Static Pre-rendering (SSG)

All pages and components in this site MUST preserve full Search Engine Optimization (SEO) and AI Search / Generative Engine Optimization (GEO) support:

- **Build-time SSG is mandatory:** `build.ts` pre-renders full HTML via `react-dom/server` (`renderToString`) into `dist/` and `src/frontend.tsx` hydrates with `hydrateRoot`. Never ship an empty `<div id="root"></div>` in production builds.
- **Zero hydration mismatches:** Components MUST NOT branch on `window`, `localStorage`, `matchMedia`, or `navigator` during initial React render. Theme UI state (such as sun/moon icons and screen-reader labels) is switched via CSS (`dark:` variants synced by the inline `<head>` script), and initial locale comes from `initialLang` (`data-initial-lang` / URL path).
- **Multilingual URLs & `hreflang` parity:** Keep separate static routes for Simplified Chinese (`/` → `dist/index.html`, `lang="zh-CN"`) and English (`/en/` → `dist/en/index.html`, `lang="en"`). Every route must include `<link rel="canonical">`, bidirectional `<link rel="alternate" hreflang="zh-CN" | "en" | "x-default">`, and use crawlable `<a href>` links (not click-only `<button>`) for switching languages.
- **Root-relative asset paths:** Keep `publicPath: "/"` (and root-relative `/...` asset links) in `build.ts` so nested routes like `/en/` resolve CSS, JS, and icon bundles identically.
- **Metadata & Structured Data (`src/lib/seo.ts`):** Every route must emit localized `<title>`, `<meta name="description">`, `<meta name="keywords">`, Open Graph (`og:*`), Twitter Card (`twitter:*`), `apple-touch-icon` (`/apple-touch-icon.png`), `og-image.png` (`1200x630`), and Schema.org JSON-LD (`Organization`, `WebSite`, and `SoftwareApplication` entries). Commit static PNG assets in `public/` and copy them into `dist/` in `build.ts`.
- **Crawler & AI discovery files:** `bun run build` must always generate `dist/robots.txt`, `dist/sitemap.xml` (with `xhtml:link` `hreflang` entries), and `dist/llms.txt`.
- **Crawlable UI & semantic structure:** Keep inactive tab/disclosure content mounted in the DOM (e.g. `hidden="until-found"` with `beforematch` in `src/components/Tabs.tsx`) rather than conditionally returning `null`, so search engines and find-in-page can index all benchmarks and code examples. Maintain one `<h1>` per page, sequential headings (`h1`→`h2`→`h3`), and semantic `<table>` markup for data comparisons.
- **Verification gate:** Any change touching routes, head tags, i18n, or build config must pass `bun check`, `bun test` (including `src/lib/seo.test.ts` SSR checks), and `bun run build`.
