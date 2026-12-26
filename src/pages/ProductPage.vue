<script setup>
import { computed } from 'vue'
import { findDivision, findProduct, divisionFaqs, allProducts } from '../data/divisions'
import { site, waLink } from '../data/site'
import { disclaimer } from '../data/content'
import { useSeo, abs } from '../lib/useSeo'
import { imageFor } from '../lib/images'
import Breadcrumbs from '../components/Breadcrumbs.vue'
import ProductCard from '../components/ProductCard.vue'
import FaqList from '../components/FaqList.vue'
import CtaBand from '../components/CtaBand.vue'
import ImageBox from '../components/ImageBox.vue'
import Icon from '../components/Icon.vue'
import NotFound from './NotFound.vue'

const props = defineProps({ division: String, product: String })
const d = computed(() => findDivision(props.division))
const p = computed(() => findProduct(props.division, props.product))
const related = computed(() => d.value ? allProducts.filter(x => x.divisionSlug === props.division && x.slug !== props.product).slice(0, 4) : [])
const crumbs = computed(() => p.value ? [{ name: 'Home', path: '/' }, { name: 'Products', path: '/products/' }, { name: d.value.name, path: `/products/${d.value.slug}/` }, { name: p.value.name, path: p.value.path }] : [])
const faqs = computed(() => d.value ? divisionFaqs(d.value) : [])
const includeLinks = computed(() => p.value ? p.value.includes.map(n => ({ name: n, hit: allProducts.find(x => x.name.toLowerCase() === n.toLowerCase()) })) : [])
const message = computed(() => p.value ? `Hello Groomex International, I would like a price for ${p.value.code} ${p.value.name}.` : '')

function metaDescription(x) {
  const first = x.summary.split(/(?<=[.])\s/)[0]
  const tail = ` Product code ${x.code}. Order on WhatsApp.`
  return (first.length + tail.length <= 158 ? first : first.slice(0, 158 - tail.length - 1).trim() + '…') + tail
}
if (p.value) {
  const img = imageFor(p.value.slug)
  useSeo({
    title: `${p.value.name} (${p.value.code}) | Groomex International`,
    description: metaDescription(p.value), path: p.value.path, image: img, breadcrumbs: crumbs.value,
    jsonLd: [{ '@context': 'https://schema.org', '@type': 'Product', name: p.value.name, sku: p.value.code, description: p.value.summary, category: d.value.name,
      brand: { '@type': 'Brand', name: 'Groomex' }, url: abs(p.value.path), ...(img ? { image: img.startsWith('/') ? abs(img) : img } : {}) }]
  })
}
</script>
<template>
  <NotFound v-if="!p" />
  <template v-else>
    <div class="wrap page-top">
      <Breadcrumbs :items="crumbs" />
      <div class="product-hero">
        <ImageBox :slug="p.slug" :alt="`${p.name} (${p.code}) by Groomex International`" :icon="d.icon" ratio="1 / 1" :tint="p.kind === 'illustration'" eager />
        <div>
          <span class="code">{{ p.code }}</span>
          <h1>{{ p.name }}</h1>
          <p class="lead-p">{{ p.summary }}</p>
          <dl class="facts">
            <template v-if="p.features.length"><dt>Features</dt><dd><ul><li v-for="f in p.features" :key="f"><Icon name="check" :size="16" /> {{ f }}</li></ul></dd></template>
            <template v-if="p.best"><dt>Best for</dt><dd>{{ p.best }}</dd></template>
            <template v-if="p.includes.length"><dt>Includes</dt><dd><ul><li v-for="i in includeLinks" :key="i.name"><Icon name="check" :size="16" /> <RouterLink v-if="i.hit" :to="i.hit.path">{{ i.name }}</RouterLink><span v-else>{{ i.name }}</span></li></ul></dd></template>
            <dt>Range</dt><dd><RouterLink :to="`/products/${d.slug}/`">{{ d.name }}</RouterLink></dd>
          </dl>
          <div class="hero-actions">
            <a v-if="site.contact.whatsapp" class="button button-wa" :href="waLink(message)" target="_blank" rel="noopener">Order on WhatsApp</a>
            <RouterLink class="button button-red" :to="{ path: '/contact/', query: { product: p.slug } }">Request a Quote</RouterLink>
          </div>
          <p class="fineprint">{{ disclaimer }}</p>
        </div>
      </div>
      <section v-if="related.length" aria-labelledby="rel-h">
        <h2 id="rel-h" class="sub-h">More from {{ d.name }}</h2>
        <div class="product-grid"><ProductCard v-for="r in related" :key="r.path" :product="r" /></div>
      </section>
    </div>
    <section class="section band-white" aria-labelledby="prod-faq-h">
      <div class="wrap faq-split">
        <div class="faq-side">
          <p class="eyebrow">Ordering FAQ</p>
          <h2 id="prod-faq-h">Ordering {{ p.name.toLowerCase() }}</h2>
          <p>Quick answers about quoting by code ({{ p.code }}), quantities, branding and product photos.</p>
          <div class="split-actions">
            <RouterLink class="button button-line" to="/how-to-order/">How to order</RouterLink>
            <RouterLink class="button button-red" :to="{ path: '/contact/', query: { product: p.slug } }">Request a Quote</RouterLink>
          </div>
        </div>
        <FaqList :items="faqs" />
      </div>
    </section>
    <CtaBand :title="`Ask about ${p.name.toLowerCase()}`" :product="p.slug" :message="message" />
  </template>
</template>
