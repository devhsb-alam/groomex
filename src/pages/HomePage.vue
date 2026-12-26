<script setup>
import { site, waLink } from '../data/site'
import { divisions, divisionPath, productByCode, allProducts } from '../data/divisions'
import { trust, why, steps, featured, heroTiles, disclaimer } from '../data/content'
import { testimonials } from '../data/testimonials'
import { useSeo } from '../lib/useSeo'
import DivisionCarousel from '../components/DivisionCarousel.vue'
import DivisionShowcase from '../components/DivisionShowcase.vue'
import FeatureBand from '../components/FeatureBand.vue'
import CtaBand from '../components/CtaBand.vue'
import ImageBox from '../components/ImageBox.vue'
import ProductCard from '../components/ProductCard.vue'
import Icon from '../components/Icon.vue'

useSeo({
  title: 'Groomex International | Pet Grooming & Barber Tools',
  description: 'Pet grooming scissors, brushes, combs, clippers, nail care, bathing and salon equipment from Sialkot, Pakistan. 122 products in 13 ranges. Order by code on WhatsApp.',
  path: '/',
  jsonLd: [{ '@context': 'https://schema.org', '@type': 'ItemList', name: 'Groomex International product ranges',
    itemListElement: divisions.map((d, i) => ({ '@type': 'ListItem', position: i + 1, name: d.name, url: `${site.url}${divisionPath(d)}` })) }]
})
const barber = ['BX-001', 'BX-007', 'BX-021', 'BX-023', 'BS-01', 'BS-02', 'BS-03', 'BS-08'].map(productByCode)
const tiles = heroTiles.map(productByCode)
const featuredProducts = featured.map(productByCode)
const sets = divisions.find(d => d.slug === 'gift-combo-sets').products.slice(0, 4)
const homeOrderSteps = [
  { num: '01', icon: 'search', title: 'Send your enquiry', text: 'Browse the ranges and note the product codes (GX-, GS-, BX- or BS-).' },
  { num: '02', icon: 'clipboard', title: 'Receive a quotation', text: 'We reply with prices, availability and details for your order.' },
  { num: '03', icon: 'package', title: 'Production & prep', text: 'Your order is prepared to the agreed specifications and checked.' },
  { num: '04', icon: 'truck', title: 'Packing & delivery', text: 'Your goods are packed safely and dispatched worldwide.' }
]
const qualityItems = [
  { icon: 'tag', title: 'Clear product codes', text: 'Every product has a GX code and every set a GS code, so ordering is quick and exact.' },
  { icon: 'clipboard', title: 'Features and best use', text: 'Each listing says what the tool is for and which coat, pet or task it suits best.' },
  { icon: 'shield', title: 'Safe-use notes', text: 'Practical guidance on using grooming tools with care, in plain language.' },
  { icon: 'package', title: 'Retail to wholesale', text: 'Single items, salon orders and wholesale quantities are all welcome.' },
  { icon: 'gift', title: 'Ready-made kits', text: 'Eight gift and combo sets for salons, new groomers and pet shops.' },
  { icon: 'chat', title: 'Answers on WhatsApp', text: 'Send product codes and quantities and we reply with price and availability.' }
]
</script>

<template>
  <section class="hero">
    <div class="hero-circle" aria-hidden="true"></div>
    <div class="wrap hero-in">
      <div class="hero-copy">
        <p class="eyebrow light">Product Catalogue 2027</p>
        <h1>Professional pet grooming tools &amp; equipment, <em>supplied from Sialkot</em></h1>
        <p class="hero-lead">Scissors, brushes, combs, clippers, nail care, bathing and drying, salon tables and ready-made kits. 122 products in 13 ranges plus 16 sets, for groomers, pet shops and wholesale buyers.</p>
        <div class="hero-actions">
          <RouterLink class="button button-red" to="/products/">Browse products</RouterLink>
          <a v-if="site.catalogue.file" class="button button-ghost" :href="site.catalogue.file" download><Icon name="download" :size="18" /> Catalogue PDF</a>
        </div>
      </div>
      <ul class="hero-tiles" aria-label="Featured products">
        <li v-for="p in tiles" :key="p.code">
          <RouterLink :to="p.path" :title="p.name" :aria-label="`${p.name}, ${p.code}`">
            <ImageBox :slug="p.slug" :alt="`${p.name} by Groomex International`" :icon="p.icon" ratio="4 / 3" eager />
          </RouterLink>
        </li>
      </ul>
    </div>
  </section>

  <section class="trust" aria-label="At a glance">
    <ul class="wrap trust-in">
      <li v-for="t in trust" :key="t.title"><strong>{{ t.title }}</strong><span>{{ t.text }}</span></li>
    </ul>
  </section>

  <section class="section band-paper" aria-labelledby="barber-h">
    <div class="wrap">
      <div class="band-head">
        <div>
          <p class="eyebrow">Personal grooming</p>
          <h2 id="barber-h">Barber and personal care tools</h2>
          <p class="band-intro" style="color:var(--muted)">Scissors, clippers, shaving tools, salon equipment and ready-made sets.</p>
        </div>
        <RouterLink class="button button-line" to="/products/?group=barber">View all personal grooming <Icon name="arrow" :size="16" /></RouterLink>
      </div>
      <div class="product-grid"><ProductCard v-for="p in barber" :key="p.path" :product="p" /></div>
    </div>
  </section>

  <DivisionCarousel />

  <FeatureBand eyebrow="How every listing helps you" title="Made easy to order"
    intro="Everything you need to choose and order with confidence is in the listing."
    :items="qualityItems" :cta="{ to: '/products/', label: 'See all products' }" />

  <section class="section featured" aria-labelledby="feat-h">
    <div class="wrap">
      <div class="band-head">
        <div>
          <p class="eyebrow">Popular picks</p>
          <h2 id="feat-h">Featured products</h2>
          <p class="band-intro" style="color:var(--muted)">A cross-section of the range, from everyday salon tools to a complete starter kit.</p>
        </div>
        <RouterLink class="button button-line" to="/products/">View all 122 products &amp; 16 sets <Icon name="arrow" :size="16" /></RouterLink>
      </div>
      <div class="product-grid"><ProductCard v-for="p in featuredProducts" :key="p.code" :product="p" /></div>
    </div>
  </section>

  <DivisionShowcase />

  <section class="banner">
    <div class="wrap banner-in">
      <div><h2>Starting a salon or stocking a shop?</h2><p>Ready-to-sell kits bundle the right tools together, from puppy starter kits to a full salon starter kit.</p></div>
      <RouterLink class="button button-red" to="/products/gift-combo-sets/">See gift and combo sets</RouterLink>
    </div>
  </section>

  <section class="section split">
    <div class="wrap split-in">
      <ImageBox slug="salon-starter-kit" alt="Salon Starter Kit (GS-08) by Groomex International" icon="gift" ratio="1 / 1" />
      <div class="split-copy">
        <p class="eyebrow">Kits and sets</p>
        <h2>Bundles that are ready to sell or use</h2>
        <p>Each set lists exactly which tools are included and carries its own GS code, so you can order a complete kit in one line.</p>
        <ul class="checks checks-lines">
          <li v-for="s in sets" :key="s.code"><Icon name="check" :size="16" /> <span><RouterLink :to="`/products/gift-combo-sets/${s.slug}/`"><strong>{{ s.name }}</strong></RouterLink> ({{ s.code }})</span></li>
        </ul>
        <RouterLink class="button button-red" to="/products/gift-combo-sets/">All 8 sets</RouterLink>
      </div>
    </div>
  </section>

  <section class="why" aria-labelledby="why-h">
    <div class="wrap">
      <header class="left-head light"><h2 id="why-h">Why buyers choose Groomex International</h2><p>One supplier for the whole grooming table.</p></header>
      <ul class="why-grid">
        <li v-for="w in why" :key="w.title"><span class="feat-icon"><Icon :name="w.icon" :size="22" /></span><h3>{{ w.title }}</h3><p>{{ w.text }}</p></li>
      </ul>
    </div>
  </section>

  <section v-if="testimonials.length" class="section testimonials" aria-labelledby="say-h">
    <div class="wrap">
      <header class="left-head"><h2 id="say-h">What customers say</h2></header>
      <ul class="quote-grid">
        <li v-for="t in testimonials" :key="t.name"><blockquote>“{{ t.quote }}”</blockquote><p><strong>{{ t.name }}</strong><span>{{ t.source }}</span></p></li>
      </ul>
    </div>
  </section>

  <section class="section steps-section" aria-labelledby="steps-h">
    <div class="wrap">
      <div class="band-head">
        <div>
          <p class="eyebrow">Simple process</p>
          <h2 id="steps-h">How to order</h2>
          <p class="band-intro" style="color:var(--muted)">Four simple steps from enquiry to delivery.</p>
        </div>
        <RouterLink class="button button-red" to="/how-to-order/">Read the ordering guide <Icon name="arrow" :size="16" /></RouterLink>
      </div>
      <div class="step-cards-4">
        <article v-for="s in homeOrderSteps" :key="s.num" class="step-card">
          <div class="step-card-top">
            <span class="step-badge">{{ s.num }}</span>
            <Icon :name="s.icon" :size="22" class="step-card-icon" />
          </div>
          <h3>{{ s.title }}</h3>
          <p>{{ s.text }}</p>
        </article>
      </div>
      <p class="disclaimer-bar">{{ disclaimer }}</p>
    </div>
  </section>

  <CtaBand />
</template>
