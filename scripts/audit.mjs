// Technical SEO audit of the built site in dist/. Run after `npm run build`.
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const root = 'dist'
const walk = d => readdirSync(d).flatMap(f => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p] })
const pages = walk(root).filter(f => f.endsWith('index.html') && !f.includes('/404/'))
const problems = [], titles = new Map(), descs = new Map()
const get = (html, re) => (html.match(re) || [])[1]
const exists = href => {
  const clean = href.split('#')[0].split('?')[0]
  if (!clean) return true
  const p = join(root, clean)
  return existsSync(p) && (statSync(p).isFile() || existsSync(join(p, 'index.html')))
}
for (const file of pages) {
  const html = readFileSync(file, 'utf8')
  const url = '/' + file.replace(/^dist\/?/, '').replace(/index\.html$/, '')
  const bad = msg => problems.push(`${url}  ${msg}`)
  const title = get(html, /<title[^>]*>([^<]*)<\/title>/)
  const desc = get(html, /<meta name="description" content="([^"]*)"/)
  if (!title) bad('missing <title>'); else { if (title.length > 65) bad(`title is ${title.length} chars`); titles.set(title, [...(titles.get(title) || []), url]) }
  if (!desc) bad('missing meta description'); else { if (desc.length > 165) bad(`description is ${desc.length} chars`); if (desc.length < 70) bad(`description is only ${desc.length} chars`); descs.set(desc, [...(descs.get(desc) || []), url]) }
  const h1s = (html.match(/<h1[\s>]/g) || []).length
  if (h1s !== 1) bad(`${h1s} h1 tags`)
  if (!/<link rel="canonical" href="https?:\/\/[^"]+"/.test(html)) bad('missing canonical')
  for (const p of ['og:title', 'og:description', 'og:url', 'og:type']) if (!html.includes(`property="${p}"`)) bad(`missing ${p}`)
  if (!/<html[^>]*lang="en"/.test(html)) bad('missing html lang')
  for (const m of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]) } catch { bad('invalid JSON-LD') }
  }
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\salt="/.test(m[0])) bad('image without alt')
    if (!/\swidth="/.test(m[0]) || !/\sheight="/.test(m[0])) bad('image without dimensions')
  }
  for (const m of html.matchAll(/<a\b[^>]*\shref="(\/[^"]*)"/g)) if (!exists(m[1])) bad(`broken internal link ${m[1]}`)
}
for (const [t, u] of titles) if (u.length > 1) problems.push(`duplicate title "${t}" on ${u.join(', ')}`)
for (const [d, u] of descs) if (u.length > 1) problems.push(`duplicate description on ${u.join(', ')}`)
for (const f of ['sitemap.xml', 'robots.txt', '404.html']) if (!existsSync(join(root, f))) problems.push(`missing ${f}`)
console.log(`Audited ${pages.length} pages.`)
if (problems.length) { console.log(`\n${problems.length} problem(s):`); problems.forEach(p => console.log(' - ' + p)); process.exit(1) }
console.log('No problems found: titles, descriptions, h1, canonical, Open Graph, JSON-LD, image alt text and dimensions, internal links, sitemap, robots and 404 all pass.')
