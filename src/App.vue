<script setup>
import { useHead } from '@unhead/vue'
import { site } from './data/site'
import { abs } from './lib/useSeo'
import { imageFor } from './lib/images'
import TopBar from './components/TopBar.vue'
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import WhatsAppFloat from './components/WhatsAppFloat.vue'

const sameAs = Object.values(site.social).filter(Boolean)
const organization = {
  '@context': 'https://schema.org', '@type': 'Organization', '@id': abs('/#organization'),
  name: site.name, url: abs('/'), description: site.description,
  logo: imageFor('logo') ? (imageFor('logo').startsWith('/') ? abs(imageFor('logo')) : imageFor('logo')) : abs('/apple-touch-icon.png'),
  areaServed: 'Worldwide',
  address: { '@type': 'PostalAddress', streetAddress: site.contact.street, addressLocality: site.contact.city, addressRegion: site.contact.region, addressCountry: site.contact.country },
  ...(sameAs.length ? { sameAs } : {}),
  ...((site.contact.email || site.contact.phone || site.contact.whatsapp)
    ? { contactPoint: { '@type': 'ContactPoint', contactType: 'sales', availableLanguage: 'English',
        ...(site.contact.email ? { email: site.contact.email } : {}),
        ...((site.contact.phone || site.contact.whatsapp) ? { telephone: site.contact.phone || `+${site.contact.whatsapp}` } : {}) } }
    : {})
}
const website = { '@context': 'https://schema.org', '@type': 'WebSite', '@id': abs('/#website'), name: site.name, url: abs('/'), publisher: { '@id': abs('/#organization') } }

const meta = [{ name: 'theme-color', content: '#12324a' }]
if (site.verification.google) meta.push({ name: 'google-site-verification', content: site.verification.google })
if (site.verification.bing) meta.push({ name: 'msvalidate.01', content: site.verification.bing })

useHead({
  htmlAttrs: { lang: 'en' },
  meta,
  link: [{ rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32.png' }, { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }],
  script: [
    { type: 'application/ld+json', innerHTML: JSON.stringify(organization) },
    { type: 'application/ld+json', innerHTML: JSON.stringify(website) }
  ]
})
</script>

<template>
  <a class="skip" href="#main">Skip to main content</a>
  <TopBar />
  <SiteHeader />
  <main id="main"><RouterView /></main>
  <SiteFooter />
  <WhatsAppFloat />
</template>
