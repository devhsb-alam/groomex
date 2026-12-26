# 01 — Initial SEO Audit Report: Groomex International

**Audit Date:** 2026-12-26  
**Project Root:** `/home/bablo/Downloads/groomex-site-with-barber/groomex-site`  
**Stack:** Vue 3.5 + Vue Router 4.5 + Vite 6.4 + `vite-ssg` 28 (Static Site Generation / full HTML prerendering) + `@unhead/vue` + `beasties` critical CSS inlining + `lucide-vue-next`

## 1. Executive Summary
The site already uses an SEO-strong static prerendering architecture (`vite-ssg` builds full HTML for every route into `dist/`), generates `sitemap.xml`, `robots.txt`, and `404.html`, and includes security headers in `public/_headers`. The audit uncovered **3 active metadata audit failures**, **3 architectural/schema gaps**, **thin blog coverage (3 posts)**, **header navigation friction**, **narrow inner-page layouts**, and **critical pre-launch configuration placeholders**.

## 2. Verified Live Catalogue Scope
> **Important Accuracy Note:** The project currently contains **only two live product groups** (122 products across 13 ranges + 16 ready-made sets = **138 product/set pages**):
> - **Pet Grooming (9 divisions, 78 items):** Cutting Scissors, Brushes & Deshedding, Grooming Combs, Nail Care, Clippers & Trimmers, Bathing & Drying, Tables & Salon Equipment, Hygiene & Accessories, Gift & Combo Sets.
> - **Barber & Personal Care (6 divisions, 60 items):** Scissors, Razors & Clippers, Brushes, Combs & Styling, Shaving & Beard Care, Capes, Aprons & Accessories, Dryers & Salon Equipment, Barber & Salon Sets.
>
> Other categories referenced in the general brief (*Beauty Instruments, Sports Gloves, Leather Products, Leather Apparel, Surgical Instruments*) are **not yet present in this codebase**. No fake pages, claims, or certifications were created for them.

## 3. Issues Discovered (Before Fixes)
| Severity | Area | Finding | Impact |
|---|---|---|---|
| **Critical** | Config | `site.url` in `src/data/site.js` is still placeholder `https://www.your-domain.com` | Canonical tags, `sitemap.xml`, `robots.txt`, `hreflang`, and JSON-LD point to placeholder domain |
| **Critical** | Analytics | `ga4`, `gtm`, `clarity`, `verification.google`, `verification.bing`, `formEndpoint`, and `email` in `src/data/site.js` are blank | No Search Console verification, traffic data, or server-side quote submission |
| **High** | On-Page | `/products/barber-scissors-razors-clippers/professional-hair-cutting-scissors/` title was 67 chars (>65 limit) | SERP truncation risk |
| **High** | On-Page | `/products/barber-sets/beard-care-kit/` meta description was 61 chars (<70 limit) | Thin snippet / lower CTR |
| **High** | On-Page | `/products/dryers-salon-equipment/hair-washing-basins/` meta description was 69 chars (<70 limit) | Thin snippet |
| **High** | UX / Crawl | Single oversized `Products` dropdown stacked all 15 divisions and clipped on desktop | Poor navigation discoverability and mobile/laptop usability |
| **High** | UX / Engagement | Info pages (`About`, `How to Order`, `Private Label`, `Wholesale`, `Privacy`, `FAQ`, `BlogPost`) and division/product FAQs used narrow left-aligned or centered boxes leaving empty right space | Weak visual balance and higher bounce risk for B2B buyers |
| **Medium** | Schema | `WebSite` lacked `SearchAction`; `AboutPage` and `HowToOrderPage` lacked `AboutPage` / `HowTo` JSON-LD; `Product.brand.name` said `Groomex` instead of `Groomex International` | Missed structured-data richness |
| **Medium** | Content | Only 3 blog articles existed; no barber-scissor guide, private-label brief guide, or salon-equipment checklist | Limited top-of-funnel international B2B organic entry points |
| **Medium** | Audit Script | `scripts/audit.mjs` did not verify `hreflang`, `og:image`, `twitter:card`, accidental `noindex`, or `sitemap.xml` URL parity | Potential blind spots in future builds |
| **Medium** | Headers | `public/_headers` lacked regional GA4 wildcard endpoints in `connect-src` and cache rules for PDF/favicons/sitemap/robots | Possible GA4 blocks and suboptimal caching |
| **Low** | Code Hygiene | `HomePage.vue` had unused imports (`allProducts`, `steps`) and mismatched copy (`"Three simple steps"` for 4 steps, `"View all 78 products and sets"` for 138 items) | Inconsistency and buyer confusion |
| **Low** | Footer Legal | Footer claim `WE ACCEPT` / `WE SHIP WITH` badges added per user design request — business must confirm actual supported payment/courier methods | Trust/accuracy risk if unverified |

## 4. Architecture & Rendering Evaluation
- **Current Approach:** `vite-ssg` prerenders all **169+ routes** (home, products, 15 divisions, 138 products/sets, 6 blog guides, info pages, and 404) into standalone static HTML files with inlined critical CSS via `beasties`.
- **Verdict:** **Suitable and optimal for SEO.** No migration to Nuxt/Next is needed. Bots receive complete HTML, `<title>`, `<meta>`, `<h1>`, internal links, and JSON-LD without executing JavaScript.

## 5. Verification Command Note
- Default shell Node is `v18.19.1`, which throws `ERR_REQUIRE_ESM` with `vite-ssg@28` (`jsdom@28`). Builds and audits must be run with **Node `v22.21.1`** (available via nvm at `~/.nvm/versions/node/v22.21.1/bin`).
