# 05 — Technical SEO Report

## 1. Rendering & Crawlability
- **Framework:** Vue 3 + Vite 6 + `vite-ssg` 28 (full static prerendering at build time).
- **Result:** Every route outputs a standalone `index.html` containing complete semantic HTML, meta tags, JSON-LD, critical CSS (via `beasties`), and internal `<a href>` links—fully crawlable without client-side JS execution.
- **Custom 404:** `dist/404.html` generated from `NotFound.vue` with `noindex, follow`.
- **Clean URLs:** Trailing-slash nested directories (`dirStyle: 'nested'`), consistent canonical URLs, and zero query-parameter duplication for indexable routes.

## 2. Sitemap & Robots.txt
- `scripts/postbuild.mjs` auto-generates:
  - `dist/sitemap.xml` with priority weighting (`1.0` home, `0.8` hub/info/division pages, `0.6` product & blog detail pages) and current `<lastmod>`.
  - `dist/robots.txt` allowing full crawl and referencing `${site.url}/sitemap.xml`.
- **Manual launch blocker:** Replace `https://www.your-domain.com` in `src/data/site.js` with the live production domain and rebuild so `sitemap.xml`, `robots.txt`, `canonical`, `hreflang`, and JSON-LD URLs match production.

## 3. Structured Data (JSON-LD) Implemented
| Schema Type | Where Used | Notes |
|---|---|---|
| `Organization` | Global (`App.vue`) | Uses verified name, Sialkot/Pasrur address, logo, and WhatsApp contact |
| `WebSite` + `SearchAction` | Global (`App.vue`) | Added `SearchAction` pointing to `/products/?q={search_term_string}` |
| `BreadcrumbList` | All inner pages (`useSeo.js`) | Generated automatically from page breadcrumbs |
| `ItemList` | Home, Division pages | Lists live product ranges and products |
| `CollectionPage` | Division pages | Wraps category collections |
| `Product` | Product/set detail pages | Includes `sku`, `category`, `brand` (`Groomex International`), `url`, and `image` (intentionally omits `offers`/price and `aggregateRating` since orders are quote-based and no verified reviews exist) |
| `Service` | `/private-label/`, `/wholesale/` | `areaServed: 'Worldwide'`, provider linked to `#organization` |
| `AboutPage` | `/about/` | Added; links `about` to `#organization` |
| `HowTo` | `/how-to-order/` | Added; maps all 6 visible ordering steps |
| `ContactPage` | `/contact/` | Links contact page URL |
| `Blog` / `Article` | `/blog/`, `/blog/:slug/` | Article headline, date, publisher linked to `#organization` |

**Intentionally Omitted Schemas (policy compliance):**
- `FAQPage` — Google restricts FAQ rich results to authoritative government/health sites; adding it yields no rich result for B2B commercial sites.
- `AggregateRating` / `Review` — Omitted until genuine, verified customer reviews are published.
- `LocalBusiness` — Omitted until walk-in hours and public visit rules are confirmed.

## 4. Security & Caching Headers (`public/_headers`)
Updated CSP and caching headers for Netlify/Cloudflare Pages:
- Expanded `connect-src` to include `https://*.google-analytics.com` and `https://*.analytics.google.com` so GA4 beacons are never blocked.
- Added `Cache-Control` rules for `/assets/*` (1 year immutable), `/favicon*.png`, `/apple-touch-icon.png`, and `/Groomex-International-Catalogue-2027.pdf` (7 days), plus `/sitemap.xml` and `/robots.txt` (1 hour) and `/*.html` (`must-revalidate`).
- Security headers already present: `HSTS`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`.

## 5. Automated Audit Enhancements (`scripts/audit.mjs`)
Expanded the build-time technical SEO audit to verify:
- `<title>` presence, length (`<=65`), and uniqueness
- `<meta name="description">` presence, length (`70–165`), and uniqueness
- Exactly one `<h1>` per page
- `canonical` and `hreflang="en"` presence
- Open Graph (`og:title`, `og:description`, `og:url`, `og:type`, `og:image`) and `twitter:card`
- No accidental `noindex` on indexable pages
- `<html lang="en">`
- Valid JSON-LD parsing
- Every `<img>` has `alt`, `width`, and `height`
- Zero broken internal `/...` links
- `sitemap.xml` URL count and path parity against `dist/`
- Presence of `sitemap.xml`, `robots.txt`, and `404.html`

## 6. International SEO Status
- Target language: English (`lang="en"`, `hreflang="en"`, `hreflang="x-default"`).
- No multi-language or country-specific duplicates exist yet (deliberately avoided thin doorway pages).
- Future localization (e.g., German, French, Arabic, Spanish) should only be added with professional human translation and reciprocal `hreflang` pairs.
