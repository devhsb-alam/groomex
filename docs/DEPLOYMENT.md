# Deployment

1. Set the real domain in `src/data/site.js` (`url`). Add the form endpoint and contact details.
2. `npm install && npm run build && npm run audit` and fix anything reported.
3. Upload `dist/`:
   - Cloudflare Pages / Netlify: build command `npm run build`, output directory `dist`. The `_headers` file applies automatically.
   - Any static host (Apache, Nginx, S3): upload the contents of `dist/`; serve `404.html` for missing pages; set the headers from `public/_headers`.
4. Force HTTPS and pick one hostname (www or not) with a 301 redirect.
5. In Google Search Console and Bing Webmaster Tools: add the site, verify (paste codes in `site.js` and rebuild), submit `https://your-domain/sitemap.xml`.
6. Test: PageSpeed Insights on the home page and one product page, Rich Results Test on a product page, and a real enquiry from a phone.
7. After adding real photos, check that the home page hero text remains the largest paint (it is text, so LCP stays fast), and keep photos under about 200 KB each in WebP.
