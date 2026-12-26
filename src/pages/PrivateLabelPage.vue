<script setup>
import { waLink } from '../data/site'
import { productByCode } from '../data/divisions'
import { companyStats, privateLabelCategories, privateLabelSteps, privateLabelFaqs } from '../data/pageSections'
import { useSeo, abs } from '../lib/useSeo'
import PageHero from '../components/PageHero.vue'
import StatsBar from '../components/StatsBar.vue'
import ImageBox from '../components/ImageBox.vue'
import FaqList from '../components/FaqList.vue'
import CtaBand from '../components/CtaBand.vue'
import Icon from '../components/Icon.vue'

const crumbs = [{ name: 'Home', path: '/' }, { name: 'Private Label & Custom Branding', path: '/private-label/' }]
const desc = 'Build your own grooming brand with private-label pet grooming tools, barber scissors, clippers and grooming kits from Groomex International, Sialkot.'
useSeo({
  title: 'Private Label Grooming Products & Custom Branding | Groomex',
  description: desc,
  path: '/private-label/',
  breadcrumbs: crumbs,
  jsonLd: [{
    '@context': 'https://schema.org', '@type': 'Service',
    name: 'Private Label & Custom Branding', description: desc,
    provider: { '@id': abs('/#organization') }, areaServed: 'Worldwide', url: abs('/private-label/')
  }]
})

const heroTiles = ['GX-001', 'GX-010', 'GX-028', 'BX-001', 'BS-03', 'GS-08'].map(productByCode)
const brandingOptions = [
  'Custom logo and brand identification on selected products',
  'Branded product packaging and presentation boxes',
  'Custom product combinations and grooming kits',
  'Branding requirements for retail and professional markets',
  'Curated product selection for your own grooming collection'
]
const whatWeNeed = [
  'Your company or brand name',
  'The product codes or categories you are interested in',
  'Your logo in a high-quality or vector format',
  'Estimated quantity per product',
  'Your preferred packaging and branding requirements',
  'Your target country or intended sales market'
]
const whoBenefits = [
  { icon: 'sparkles', title: 'New Grooming Brands', text: 'Entrepreneurs launching their first line of pet grooming or barber products under one name.' },
  { icon: 'scissors', title: 'Established Brands', text: 'Existing pet grooming and barber labels expanding their catalogue with complementary tools.' },
  { icon: 'globe', title: 'Importers & Distributors', text: 'Regional distributors building house-brand collections for salons and retail partners.' },
  { icon: 'package', title: 'E-Commerce & Retailers', text: 'Online stores and specialty shops sourcing customized products and bundled starter kits.' },
  { icon: 'gift', title: 'Wholesale Custom Sets', text: 'Wholesale buyers assembling tailored gift boxes, salon kits and combo packs.' },
  { icon: 'tag', title: 'One-Catalogue Sourcing', text: 'Combine pet grooming tools and barber equipment in a single code-based enquiry.' }
]
const plTerms = [
  { icon: 'clipboard', title: 'Project-based options', text: 'Customization possibilities depend on the specific tools, materials and finishes you select.' },
  { icon: 'package', title: 'Minimum quantities confirmed per item', text: 'MOQ and pricing vary by product code, branding method and packaging specification.' },
  { icon: 'palette', title: 'Custom kits & combinations', text: 'Pair existing GX, GS, BX or BS items into branded collections tailored to your customers.' },
  { icon: 'shield', title: 'Specs agreed upfront', text: 'Confirm logo placement, colour, size, material and packaging before approving your order.' }
]
</script>

<template>
  <PageHero
    :crumbs="crumbs"
    eyebrow="Private label & custom branding · Sialkot, Pakistan"
    title-before="Private Label & "
    title-accent="Custom Branding"
    lead="Your brand. Your products. Your packaging. Build a pet grooming or barber product range with custom branding options discussed around your exact requirements."
  >
    <template #actions>
      <RouterLink class="button button-red" to="/contact/">Discuss Your Project</RouterLink>
      <a class="button button-wa" :href="waLink('Hello Groomex International, I would like to discuss a private-label grooming project.')" target="_blank" rel="noopener">Chat on WhatsApp</a>
    </template>
    <template #aside>
      <ul class="hero-tiles" aria-label="Products available for private label enquiries">
        <li v-for="p in heroTiles" :key="p.code">
          <RouterLink :to="p.path" :title="p.name" :aria-label="`${p.name}, ${p.code}`">
            <ImageBox :slug="p.slug" :alt="`${p.name} by Groomex International`" :icon="p.icon" ratio="4 / 3" eager />
          </RouterLink>
        </li>
      </ul>
    </template>
  </PageHero>

  <section class="section band-white" aria-labelledby="pl-cats-h">
    <div class="wrap">
      <header class="left-head">
        <p class="eyebrow">Products available for enquiries</p>
        <h2 id="pl-cats-h">Pet grooming &amp; barber ranges for your brand</h2>
        <p>Select individual tools or ready-made sets across our 13 product ranges and tell us which codes you want to brand.</p>
      </header>
      <div class="cat-grid-4">
        <article v-for="c in privateLabelCategories" :key="c.title" class="cat-card">
          <ImageBox :slug="c.slug" :alt="`${c.title} by Groomex International`" :icon="c.icon" ratio="4 / 3" />
          <div class="cat-card-body">
            <h3><RouterLink class="stretch" :to="c.to">{{ c.title }}</RouterLink></h3>
            <p>{{ c.text }}</p>
            <span class="cat-card-link">Explore range <Icon name="arrow" :size="14" /></span>
          </div>
        </article>
      </div>
    </div>
  </section>

  <section class="section band-paper" aria-labelledby="pl-custom-h">
    <div class="wrap">
      <header class="left-head">
        <p class="eyebrow">Tailored to your market</p>
        <h2 id="pl-custom-h">What you can customise &amp; what we need</h2>
        <p>Share your brand vision and requirements so we can review available options for your product range.</p>
      </header>
      <div class="dual-cards">
        <article class="info-card">
          <div class="info-card-head">
            <span class="feat-icon"><Icon name="palette" :size="22" /></span>
            <h3>Custom Branding Options</h3>
          </div>
          <p>Depending on the product and order requirements, we can discuss branding and presentation options for your business.</p>
          <ul class="checks">
            <li v-for="item in brandingOptions" :key="item"><Icon name="check" :size="16" /> <span>{{ item }}</span></li>
          </ul>
        </article>
        <article class="info-card info-card-dark">
          <div class="info-card-head">
            <span class="feat-icon"><Icon name="clipboard" :size="22" /></span>
            <h3>What We Need From You</h3>
          </div>
          <p>To understand your project and prepare suitable options, please include these details in your enquiry:</p>
          <ul class="checks">
            <li v-for="item in whatWeNeed" :key="item"><Icon name="check" :size="16" /> <span>{{ item }}</span></li>
          </ul>
        </article>
      </div>
    </div>
  </section>

  <section class="section band-white" aria-labelledby="pl-steps-h">
    <div class="wrap">
      <header class="left-head">
        <p class="eyebrow">Simple workflow</p>
        <h2 id="pl-steps-h">How a private-label enquiry works</h2>
        <p>Four clear stages from sharing your brief to preparing your branded order.</p>
      </header>
      <div class="step-cards-4">
        <article v-for="s in privateLabelSteps" :key="s.num" class="step-card">
          <div class="step-card-top">
            <span class="step-badge">{{ s.num }}</span>
            <Icon :name="s.icon" :size="22" class="step-card-icon" />
          </div>
          <h3>{{ s.title }}</h3>
          <p>{{ s.text }}</p>
        </article>
      </div>
    </div>
  </section>

  <StatsBar :items="companyStats" label="Groomex catalogue capacity" />

  <section class="section band-deep" aria-labelledby="pl-who-h">
    <div class="wrap">
      <div class="band-head">
        <div>
          <p class="eyebrow">Who can benefit</p>
          <h2 id="pl-who-h">Built for brands, distributors &amp; retailers</h2>
          <p class="band-intro">Whether launching your first line or expanding an established range, start with a clear product-code brief.</p>
        </div>
        <RouterLink class="button button-red" to="/contact/">Request Private-Label Info</RouterLink>
      </div>
      <div class="audience-grid">
        <article v-for="w in whoBenefits" :key="w.title" class="audience-card">
          <span class="feat-icon"><Icon :name="w.icon" :size="22" /></span>
          <h3>{{ w.title }}</h3>
          <p>{{ w.text }}</p>
        </article>
      </div>
    </div>
  </section>

  <section class="section band-white" aria-labelledby="pl-faq-h">
    <div class="wrap faq-split">
      <div class="faq-side">
        <p class="eyebrow">Private label FAQ</p>
        <h2 id="pl-faq-h">Private label questions</h2>
        <p>Every private-label project has different requirements. Here are answers to the most common questions before you send your brief.</p>
        <ul class="chips chips-lg">
          <li><RouterLink to="/products/">Product catalogue</RouterLink></li>
          <li><RouterLink to="/products/gift-combo-sets/">Grooming sets</RouterLink></li>
          <li><RouterLink to="/how-to-order/">How to order</RouterLink></li>
        </ul>
      </div>
      <FaqList :items="privateLabelFaqs" />
    </div>
  </section>

  <section class="section band-paper" aria-labelledby="pl-notes-h">
    <div class="wrap">
      <header class="left-head">
        <p class="eyebrow">Planning your order</p>
        <h2 id="pl-notes-h">Discuss your custom order details</h2>
        <p>Product availability, customization possibilities, minimum quantities, pricing and timelines are confirmed with every quotation.</p>
      </header>
      <div class="dual-cards">
        <article v-for="t in plTerms" :key="t.title" class="term-card">
          <span class="term-icon"><Icon :name="t.icon" :size="20" /></span>
          <div>
            <h3>{{ t.title }}</h3>
            <p>{{ t.text }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>

  <CtaBand title="Ready to build your own grooming brand?" />
</template>
