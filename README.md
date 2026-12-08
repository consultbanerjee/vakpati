# Vakpati Labs — vakpatilabs.com

Static website of Vakpati Labs, built with Astro and hosted on Cloudflare Pages.

- Live: https://vakpatilabs.com  (staging: https://vakpatilabs.pages.dev)
- Stack: Astro (static output), zero client JavaScript, self-hosted subset fonts, strict CSP via `public/_headers`.

## Build

```
npm ci
npm run build      # scripts/legal.mjs -> astro build -> scripts/post.mjs
```

Output is in `dist/`. Deploy by uploading `dist/` to the Cloudflare Pages project `vakpatilabs`.

## Layout

- `src/pages` — routes (home, vakpati product page, about, security, contact, legal)
- `src/components`, `src/layouts`, `src/styles/global.css`
- `src/data` — site facts, product sections, JSON-LD helpers
- `public` — fonts, icons, `_headers`, `_redirects`, robots, sitemap inputs
- `scripts` — icon rendering, legal-text generation, post-build step
