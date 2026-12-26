# Groomex International website (Vue 3, prerendered for SEO)

Every page is built to static HTML (vite-ssg), so search engines read full content without running JavaScript. Vue then takes over in the browser.

    npm install
    npm run dev        # local development
    npm run build      # builds dist/, sitemap.xml, robots.txt, 404.html
    npm run audit      # technical SEO audit of dist/

## Before you go live (in this order)
1. `src/data/site.js`: set `url` to your real domain, and add your business email if you have one. WhatsApp and address come from the catalogue.
2. Form: set `formEndpoint` (for example a Formspree URL). Without it the form prepares a message to copy or email. WhatsApp ordering works without it.
3. Photos: product photos are from the catalogue (`src/assets/images`, named by product slug). Replace any file with your own using the same name.
4. Testimonials: add only real, permitted quotes to `src/data/testimonials.js`.
5. `npm run build && npm run audit`, then deploy `dist/` (see docs/DEPLOYMENT.md).

## Where things are
- `src/data/divisions.js` all 9 ranges and 78 products (generated from the catalogue; edit freely).
- `src/data/content.js`, `pages.js`, `blog.js` copy for the home page, info pages, FAQ and guides.
- `src/assets/brand/` logo files taken from the catalogue (white and navy versions).
- `src/style.css` colour tokens are at the top (`:root`).
- `public/Groomex-International-Catalogue-2027.pdf` the downloadable catalogue.
- `docs/` SEO strategy, security checklist, deployment.
