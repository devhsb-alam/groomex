import { divisions, allProducts } from './divisions.js'
import { posts } from './blog.js'
import { pageList } from './pages.js'

export function allPaths() {
  return [
    '/', '/products/', '/faq/', '/contact/', '/blog/',
    ...pageList.map(p => p.path),
    ...divisions.map(d => `/products/${d.slug}/`),
    ...allProducts.map(p => p.path),
    ...posts.map(p => `/blog/${p.slug}/`)
  ]
}
