# Kemi-Pack website

Company profile and product catalog for **PT. Kemilau Gema Indopack (Kemi-Pack)**: a static site built with [Astro](https://astro.build) and deployed to GitHub Pages.

Live preview: https://yosuanovry.github.io/kemi-pack-web/

## Run locally

```sh
npm install
npm run dev       # http://localhost:4321/kemi-pack-web/
npm run build     # static output in dist/
npm run preview
```

## Where things live

| What | Where |
| --- | --- |
| Company facts (address, contact, vision, mission, standards) | `src/data/company.ts` |
| Product catalog A–G | `src/data/products.ts` |
| Pages | `src/pages/` |
| Design tokens and base styles | `src/styles/global.css` |
| Product brief | `PRODUCT.md` |

All content comes from the 2026 company-profile PDF. Do not add certifications, clients or figures that are not in it.

## Placeholders to replace before launch

- **Logo:** `src/components/Logo.astro` and `public/favicon.svg` are approximations of the KGI mark. Swap in the official files.
- **Product imagery:** `src/components/ProductArt.astro` draws line illustrations. Replace them with real product photos (WebP/AVIF, lazy-loaded).
- **Contact form:** UI and validation only. Connect a form service (for example Formspree or Web3Forms) with Turnstile, or a backend, after the proposal is approved.
- **Open Graph image:** add a 1200×630 image and an `og:image` tag in `src/layouts/Base.astro`.

## Deployment

Each push to `main` builds and deploys through `.github/workflows/deploy.yml`. In the repository settings, set **Pages → Source** to **GitHub Actions**.

For the production domain (`kemilaugemaindopack.com`), set `site` to the domain in `astro.config.mjs` and remove `base`. GitHub Pages cannot send HTTP security headers, so the site sets a Content-Security-Policy meta tag. On a production host, also send CSP, `X-Frame-Options` and HSTS as real headers.
