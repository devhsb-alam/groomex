// Writes sitemap.xml and robots.txt into dist, and copies the 404 page to dist/404.html.
import { writeFileSync, copyFileSync, existsSync } from 'node:fs'
import { site, isPlaceholderUrl } from '../src/data/site.js'
import { allPaths } from '../src/data/paths.js'

const base = site.url.replace(/\/$/, '')
const today = new Date().toISOString().slice(0, 10)
const urls = allPaths().map(p => {
  const priority = p === '/' ? '1.0' : p.split('/').filter(Boolean).length <= 2 ? '0.8' : '0.6'
  return `  <url><loc>${base}${p}</loc><lastmod>${today}</lastmod><priority>${priority}</priority></url>`
})
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`)
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`)
if (existsSync('dist/404/index.html')) copyFileSync('dist/404/index.html', 'dist/404.html')
console.log(`Wrote sitemap.xml (${urls.length} URLs), robots.txt and 404.html`)
if (isPlaceholderUrl) console.warn('\nWARNING: site.url in src/data/site.js is still the placeholder domain. Set your real domain, then rebuild.')
