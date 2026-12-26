<script setup>
import { computed } from 'vue'
import { divisions, findDivision, divisionFaqs } from '../data/divisions'
import { site, waLink } from '../data/site'
import { useSeo, abs } from '../lib/useSeo'
import Breadcrumbs from '../components/Breadcrumbs.vue'
import ProductCard from '../components/ProductCard.vue'
import FeatureBand from '../components/FeatureBand.vue'
import FaqList from '../components/FaqList.vue'
import CtaBand from '../components/CtaBand.vue'
import ImageBox from '../components/ImageBox.vue'
import Icon from '../components/Icon.vue'
import NotFound from './NotFound.vue'

const props = defineProps({ division: String })
const d = computed(() => findDivision(props.division))
const products = computed(() => d.value ? d.value.products.map(p => ({ ...p, division: d.value.name, icon: d.value.icon, path: `/products/${d.value.slug}/${p.slug}/` })) : [])
const faqs = computed(() => d.value ? divisionFaqs(d.value) : [])
const features = computed(() => d.value ? [d.value.lead,
  { icon: 'tag', title: 'Order by product code', text: 'Every listing has a code. Send the codes and quantities on WhatsApp.' },
  { icon: 'clipboard', title: 'Features and best use', text: 'See what each tool is for and which coat or task it suits.' },
  { icon: 'package', title: 'Retail to wholesale', text: 'Single items, salon orders and wholesale quantities are welcome.' }] : [])
const crumbs = computed(() => d.value ? [{ name: 'Home', path: '/' }, { name: 'Products', path: '/products/' }, { name: d.value.name, path: `/products/${d.value.slug}/` }] : [])
const othersPet = computed(() => divisions.filter(x => x.slug !== props.division && (x.group || 'pet') === 'pet'))
const othersBarber = computed(() => divisions.filter(x => x.slug !== props.division && x.group === 'barber'))

if (d.value) {
  useSeo({
    title: d.value.seoTitle, description: d.value.seoDescription, path: `/products/${d.value.slug}/`, breadcrumbs: crumbs.value,
    jsonLd: [
      { '@context': 'https://schema.org', '@type': 'CollectionPage', name: d.value.name, description: d.value.seoDescription, url: abs(`/products/${d.value.slug}/`),
        isPartOf: { '@id': abs('/#website') }, publisher: { '@id': abs('/#organization') } },
      { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: products.value.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: abs(p.path) })) }
    ]
  })
}
</script>
<template>
  <NotFound v-if="!d" />
  <template v-else>
    <div class="wrap page-top">
      <Breadcrumbs :items="crumbs" />
      <header class="division-hero">
        <div>
          <p class="eyebrow">{{ d.eyebrow }}</p>
          <h1>{{ d.h1 }}</h1>
          <p v-for="t in d.intro" :key="t" class="lead-p">{{ t }}</p>
          <div class="hero-actions"><a v-if="site.contact.whatsapp" class="button button-wa" :href="waLink(`Hello Groomex International, I am interested in your ${d.name.toLowerCase()}.`)" target="_blank" rel="noopener">Ask on WhatsApp</a><RouterLink class="button button-red" to="/contact/">Request a Quote</RouterLink></div>
        </div>
        <ImageBox :slug="d.slug" :alt="`${d.name} by Groomex International`" :icon="d.icon" ratio="4 / 3" eager />
      </header>
      <h2 class="sub-h">{{ d.name }} ({{ d.products.length }})</h2>
      <div class="product-grid"><ProductCard v-for="p in products" :key="p.path" :product="p" /></div>
    </div>
    <FeatureBand eyebrow="In this range" :title="`Ordering ${d.name.toLowerCase()}`" intro="What to expect from every listing in this range." :items="features" />
    <section class="section band-white" aria-labelledby="div-faq-h">
      <div class="wrap faq-split">
        <div class="faq-side">
          <p class="eyebrow">Common questions</p>
          <h2 id="div-faq-h">{{ d.name }}: common questions</h2>
          <p>Quick answers about ordering, quantities and product images for {{ d.name.toLowerCase() }}.</p>
          <div class="split-actions">
            <RouterLink class="button button-line" to="/faq/">Full FAQ</RouterLink>
            <RouterLink class="button button-red" to="/contact/">Request a Quote</RouterLink>
          </div>
        </div>
        <FaqList :items="faqs" />
      </div>
    </section>
    <section class="section band-paper" aria-labelledby="other-ranges-h">
      <div class="wrap">
        <header class="left-head">
          <p class="eyebrow">Full catalogue</p>
          <h2 id="other-ranges-h">Explore other ranges</h2>
          <p>Browse our remaining pet grooming and personal grooming tool ranges.</p>
        </header>
        <div class="range-dir">
          <article class="hub-card">
            <h3>Pet Grooming</h3>
            <p>Tools, care essentials, salon tables and combo sets for groomers and pet shops.</p>
            <ul class="range-dir-links">
              <li v-for="o in othersPet" :key="o.slug">
                <RouterLink :to="`/products/${o.slug}/`"><span>{{ o.name }}</span><Icon name="arrow" :size="14" /></RouterLink>
              </li>
            </ul>
          </article>
          <article class="hub-card">
            <h3>Personal Grooming</h3>
            <p>Barber scissors, clippers, shaving, beard care, capes and salon equipment.</p>
            <ul class="range-dir-links">
              <li v-for="o in othersBarber" :key="o.slug">
                <RouterLink :to="`/products/${o.slug}/`"><span>{{ o.name }}</span><Icon name="arrow" :size="14" /></RouterLink>
              </li>
            </ul>
          </article>
        </div>
      </div>
    </section>
    <CtaBand :title="`Need ${d.name.toLowerCase()}?`" />
  </template>
</template>
