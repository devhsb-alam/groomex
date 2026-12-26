import { useHead } from '@unhead/vue'
import { site } from '../data/site'
import { imageFor } from './images'

export const abs = path => site.url.replace(/\/$/, '') + path
const absUrl = u => (u && u.startsWith('/') ? abs(u) : u)

export function useSeo({ title, description, path, type = 'website', image, noindex = false, jsonLd = [], breadcrumbs = [] }) {
  const url = abs(path)
  const ogImage = absUrl(image || imageFor('og-image'))
  const crumbs = breadcrumbs.length
    ? { '@context': 'https://schema.org', '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((b, i) => ({ '@type': 'ListItem', position: i + 1, name: b.name, item: abs(b.path) })) }
    : null
  const meta = [
    { name: 'description', content: description },
    { name: 'robots', content: noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large' },
    { property: 'og:site_name', content: site.name },
    { property: 'og:type', content: type },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:url', content: url },
    { property: 'og:locale', content: 'en_US' },
    { name: 'twitter:card', content: ogImage ? 'summary_large_image' : 'summary' },
    { name: 'twitter:title', content: title },
    { name: 'twitter:description', content: description }
  ]
  if (ogImage) meta.push({ property: 'og:image', content: ogImage }, { name: 'twitter:image', content: ogImage })
  useHead({
    title,
    meta,
    link: [
      { rel: 'canonical', href: url },
      { rel: 'alternate', hreflang: 'en', href: url },
      { rel: 'alternate', hreflang: 'x-default', href: url }
    ],
    script: [...jsonLd, crumbs].filter(Boolean).map(o => ({ type: 'application/ld+json', innerHTML: JSON.stringify(o) }))
  })
}
