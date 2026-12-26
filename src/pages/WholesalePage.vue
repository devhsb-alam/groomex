<script setup>
import { site, waLink } from '../data/site'
import { productByCode } from '../data/divisions'
import { companyStats, privateLabelCategories, wholesaleFaqs } from '../data/pageSections'
import { useSeo, abs } from '../lib/useSeo'
import PageHero from '../components/PageHero.vue'
import StatsBar from '../components/StatsBar.vue'
import ImageBox from '../components/ImageBox.vue'
import FaqList from '../components/FaqList.vue'
import CtaBand from '../components/CtaBand.vue'
import Icon from '../components/Icon.vue'

const crumbs = [{ name: 'Home', path: '/' }, { name: 'Wholesale & Bulk Supply', path: '/wholesale/' }]
const desc = 'Source wholesale pet grooming tools, barber scissors, hair clippers, brushes and salon equipment from Groomex International in Sialkot, Pakistan.'
useSeo({
  title: 'Wholesale Pet Grooming & Barber Supplies | Groomex',
  description: desc,
  path: '/wholesale/',
  breadcrumbs: crumbs,
  jsonLd: [{
    '@context': 'https://schema.org', '@type': 'Service',
    name: 'Wholesale & Bulk Supply', description: desc,
    provider: { '@id': abs('/#organization') }, areaServed: 'Worldwide', url: abs('/wholesale/')
  }]
})

const heroTiles = ['GX-001', 'GX-014', 'GX-036', 'BX-007', 'BX-021', 'GS-08'].map(productByCode)
const wholesaleBuyers = [
  'Pet grooming salons and professional groomers',
  'Barbershops and hair salons',
  'Pet supply stores and retail shops',
  'Beauty and personal care product retailers',
  'Importers and international distributors',
  'E-commerce businesses and online retailers'
]
const requestSteps = [
  'Select products from our online catalogue',
  'Note the product codes (GX-, GS-, BX- or BS-) and required quantities',
  'Share your destination country and any special requirements',
  'Contact us through WhatsApp or our enquiry form',
  'Review the quotation and confirm your order specifications'
]
const exportHighlights = [
  { icon: 'tag', title: 'Exact product codes', text: 'Send GX, GS, BX or BS codes for fast, unambiguous wholesale quotes across both pet and barber ranges.' },
  { icon: 'globe', title: 'International enquiries', text: 'Based in Sialkot, Pakistan, we welcome wholesale and export enquiries from buyers worldwide.' },
  { icon: 'download', title: '2027 PDF catalogue', text: 'Share our downloadable PDF catalogue internally with your purchasing or retail team.' }
]
</script>

<template>
  <PageHero
    :crumbs="crumbs"
    eyebrow="Wholesale & bulk supply"
    title-before="Wholesale "
    title-accent="Grooming Supplies"
    lead="Professional pet grooming tools, barber equipment and salon accessories for retailers, salons, distributors and international buyers."
  >
    <template #actions>
      <RouterLink class="button button-red" to="/contact/">Request Wholesale Pricing</RouterLink>
      <a class="button button-wa" :href="waLink('Hello Groomex International, I would like to request wholesale pricing.')" target="_blank" rel="noopener">Chat on WhatsApp</a>
    </template>
    <template #aside>
      <ul class="hero-tiles" aria-label="Popular wholesale grooming products">
        <li v-for="p in heroTiles" :key="p.code">
          <RouterLink :to="p.path" :title="p.name" :aria-label="`${p.name}, ${p.code}`">
            <ImageBox :slug="p.slug" :alt="`${p.name} by Groomex International`" :icon="p.icon" ratio="4 / 3" eager />
          </RouterLink>
        </li>
      </ul>
    </template>
  </PageHero>

  <StatsBar :items="companyStats" label="Wholesale catalogue overview" />

  <section class="section band-white" aria-labelledby="ws-cats-h">
    <div class="wrap">
      <header class="left-head">
        <p class="eyebrow">Wholesale categories</p>
        <h2 id="ws-cats-h">Explore our wholesale product ranges</h2>
        <p>Every item and ready-made set carries a unique code to simplify bulk ordering and repeat restocks.</p>
      </header>
      <div class="cat-grid-4">
        <article v-for="c in privateLabelCategories" :key="c.title" class="cat-card">
          <ImageBox :slug="c.slug" :alt="`${c.title} wholesale by Groomex International`" :icon="c.icon" ratio="4 / 3" />
          <div class="cat-card-body">
            <h3><RouterLink class="stretch" :to="c.to">{{ c.title }}</RouterLink></h3>
            <p>{{ c.text }}</p>
            <span class="cat-card-link">View range <Icon name="arrow" :size="14" /></span>
          </div>
        </article>
      </div>
    </div>
  </section>

  <section class="section band-paper" aria-labelledby="ws-who-h">
    <div class="wrap dual-cards">
      <article class="info-card">
        <div class="info-card-head">
          <span class="feat-icon"><Icon name="package" :size="22" /></span>
          <h2 id="ws-who-h" style="font-size:1.35rem">Who can buy wholesale?</h2>
        </div>
        <p>Our wholesale supply supports businesses and professionals sourcing grooming products for resale, commercial use or distribution.</p>
        <ul class="checks">
          <li v-for="item in wholesaleBuyers" :key="item"><Icon name="check" :size="16" /> <span>{{ item }}</span></li>
        </ul>
      </article>

      <article class="info-card info-card-dark">
        <div class="info-card-head">
          <span class="feat-icon"><Icon name="clipboard" :size="22" /></span>
          <h2 style="font-size:1.35rem">How to request wholesale pricing</h2>
        </div>
        <p>Send us your product codes, quantities and destination country so our team can respond with available pricing and details.</p>
        <ul class="checks">
          <li v-for="item in requestSteps" :key="item"><Icon name="check" :size="16" /> <span>{{ item }}</span></li>
        </ul>
        <div class="split-actions">
          <RouterLink class="button button-red" to="/contact/">Send Wholesale Enquiry</RouterLink>
          <a v-if="site.catalogue.file" class="button button-ghost" :href="site.catalogue.file" download><Icon name="download" :size="16" /> Catalogue PDF</a>
        </div>
      </article>
    </div>
  </section>

  <section class="section band-deep" aria-labelledby="ws-exp-h">
    <div class="wrap">
      <div class="band-head">
        <div>
          <p class="eyebrow">International &amp; export</p>
          <h2 id="ws-exp-h">Sourcing grooming products from Pakistan</h2>
          <p class="band-intro">Share your destination, product requirements and estimated quantities to discuss pricing, shipping arrangements and order details.</p>
        </div>
        <RouterLink class="button button-red" to="/blog/how-to-request-a-wholesale-quote/">Read Quote Guide</RouterLink>
      </div>
      <div class="audience-grid">
        <article v-for="h in exportHighlights" :key="h.title" class="audience-card">
          <span class="feat-icon"><Icon :name="h.icon" :size="22" /></span>
          <h3>{{ h.title }}</h3>
          <p>{{ h.text }}</p>
        </article>
      </div>
    </div>
  </section>

  <section class="section band-white" aria-labelledby="ws-faq-h">
    <div class="wrap faq-split">
      <div class="faq-side">
        <p class="eyebrow">Wholesale FAQ</p>
        <h2 id="ws-faq-h">Questions from wholesale buyers</h2>
        <p>Quick answers on quoting, combining product ranges, private label options and international enquiries.</p>
        <ul class="chips chips-lg">
          <li><RouterLink to="/products/">Browse all products</RouterLink></li>
          <li><RouterLink to="/how-to-order/">How to order</RouterLink></li>
          <li><RouterLink to="/private-label/">Private label</RouterLink></li>
        </ul>
      </div>
      <FaqList :items="wholesaleFaqs" />
    </div>
  </section>

  <CtaBand title="Looking for a wholesale supplier?" />
</template>
