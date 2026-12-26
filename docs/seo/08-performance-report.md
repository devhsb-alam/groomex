# 08 — Performance & Core Web Vitals Report

> **Testing Limitation:** No live production server or headless Chromium/Lighthouse runtime is available inside this offline sandbox. Targets below reflect verified static bundle/CSS/HTML engineering checks; run **Google PageSpeed Insights** and **Search Console Core Web Vitals** once deployed to your live domain.

## 1. Core Web Vitals Targets & Current Architecture Alignment
| Metric | Target | Codebase Enablers Implemented |
|---|---|---|
| **LCP** (Largest Contentful Paint) | `<= 2.5s` | Static prerendered HTML (`vite-ssg`), critical CSS inlined via `beasties`, `fetchpriority="high"` + `eager` loading on hero images (`ImageBox` & `SiteHeader` logo), Google Fonts `preconnect` + `display=swap`, compressed `.webp` product assets |
| **INP** (Interaction to Next Paint) | `<= 200ms` | Lightweight Vue 3 SPA hydration (`script: 'async'`), zero heavy UI/CSS frameworks, zero third-party chat widgets (floating WhatsApp link is pure HTML/CSS), zero unnecessary runtime dependencies |
| **CLS** (Cumulative Layout Shift) | `<= 0.1` | Every `ImageBox` enforces CSS `aspect-ratio` AND explicit HTML `width`/`height` attributes; header logo has explicit `width="908" height="212"`; inline SVGs for footer payment/shipping badges have fixed `viewBox`, `width`, and `height` |

## 2. Asset & Caching Optimizations
- **Images:** Product photos are served as optimized `.webp` files (most range 4 KB – 48 KB) with lazy loading (`loading="lazy" decoding="async"`) below the fold and eager loading above the fold.
- **Footer Partner Logos:** Converted to crisp inline SVGs (~0 extra HTTP requests, instant paint, razor-sharp on retina screens).
- **Fonts:** Google Fonts loads only required weights (`Manrope: 400–800`, `Instrument Serif italic`) with `preconnect` and `display=swap`.
- **Caching (`public/_headers`):**
  - `/assets/*`: `public, max-age=31536000, immutable` (hashed filenames)
  - `/favicon*.png`, `/apple-touch-icon.png`, `/Groomex-International-Catalogue-2027.pdf`: `public, max-age=604800`
  - `/sitemap.xml`, `/robots.txt`: `public, max-age=3600`
  - `/*.html`: `public, max-age=0, must-revalidate`
- **Responsiveness:** Comprehensive responsive breakpoints (`1280px`, `1000px`, `640px`, `480px`, `360px`), `overflow-x: clip`, touch-friendly horizontal scroll tracks (`-webkit-overflow-scrolling: touch`), and `prefers-reduced-motion: reduce`.

## 3. Code & Bundle Observations
- Removed unused imports (`allProducts`, `steps`) from `HomePage.vue`.
- Page routes use lazy dynamic imports in `src/router.js` so visitors only download the JS chunk for the current route.
- **Recommended Follow-Up (Post-Launch):**
  1. Test live homepage, `/products/`, `/private-label/`, and a product detail page in **PageSpeed Insights** (mobile & desktop).
  2. Consider self-hosting `Manrope` and `Instrument Serif` `.woff2` files locally if third-party Google Font latency impacts mobile LCP.
  3. Compress `public/Groomex-International-Catalogue-2027.pdf` if large, to keep catalogue downloads snappy on mobile connections.
  4. Verify `og-image.jpg` dimensions (`1200×630` recommended) and ensure social preview scrapers resolve it on the live HTTPS domain.
