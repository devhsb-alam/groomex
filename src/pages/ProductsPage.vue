<script setup>
import { computed, ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { divisions, allProducts } from '../data/divisions'
import { useSeo } from '../lib/useSeo'
import Breadcrumbs from '../components/Breadcrumbs.vue'
import ProductCard from '../components/ProductCard.vue'
import CtaBand from '../components/CtaBand.vue'
import Icon from '../components/Icon.vue'
import { site } from '../data/site'

const crumbs = [{ name: 'Home', path: '/' }, { name: 'Products', path: '/products/' }]
useSeo({
  title: 'Pet Grooming & Barber Products | Groomex International',
  description: 'Browse 122 pet grooming and barber products plus 16 sets: scissors, brushes, combs, clippers, shaving tools and salon equipment.',
  path: '/products/', breadcrumbs: crumbs
})
const route = useRoute()
const category = ref('All')
const term = ref('')
const group = ref('all')
const groups = [['all', 'All products'], ['pet', 'Pet grooming'], ['barber', 'Barber & personal care']]
const shown = computed(() => divisions.filter(d => group.value === 'all' || (d.group || 'pet') === group.value))
const pick = g => { group.value = g; category.value = 'All' }
const syncFromQuery = () => {
  if (route.query.q) term.value = String(route.query.q)
  const g = String(route.query.group || '')
  if (g === 'pet' || g === 'barber' || g === 'all') { group.value = g; category.value = 'All' }
}
onMounted(syncFromQuery)
watch(() => route.query, syncFromQuery)
const visible = computed(() => allProducts.filter(p =>
  (group.value === 'all' || p.group === group.value) &&
  (category.value === 'All' || p.division === category.value) &&
  `${p.name} ${p.code} ${p.division} ${p.summary}`.toLowerCase().includes(term.value.trim().toLowerCase())))
</script>
<template>
  <div class="wrap page-top"><Breadcrumbs :items="crumbs" />
    <header class="page-head"><p class="eyebrow">Product directory</p><h1>Pet grooming and barber products</h1>
      <p>122 products in 13 ranges plus 16 sets. Search by name or product code.</p>
      <p v-if="site.catalogue.file" class="dl"><a class="button button-line" :href="site.catalogue.file" download><Icon name="download" :size="18" /> Download the {{ site.catalogue.label }} (PDF)</a></p></header>
    <div class="finder">
      <label class="search-box" for="p-search"><Icon name="search" :size="18" /><span class="sr">Search products</span>
        <input id="p-search" v-model="term" type="search" placeholder="Search name or code, e.g. GX-001 or BX-001"></label>
      <div class="filter-row" role="group" aria-label="Product type">
        <button v-for="[g, label] in groups" :key="g" type="button" :class="{ active: group === g }" :aria-pressed="group === g" @click="pick(g)">{{ label }}</button>
      </div>
      <div class="filter-row" role="group" aria-label="Filter by range">
        <button type="button" :class="{ active: category === 'All' }" :aria-pressed="category === 'All'" @click="category = 'All'">All</button>
        <button v-for="d in shown" :key="d.slug" type="button" :class="{ active: category === d.name }" :aria-pressed="category === d.name" @click="category = d.name">{{ d.name }}</button>
      </div>
    </div>
    <p class="result-count" aria-live="polite">{{ visible.length }} {{ visible.length === 1 ? 'product' : 'products' }}</p>
    <div class="product-grid">
      <ProductCard v-for="p in visible" :key="p.path" :product="p" />
      <p v-if="!visible.length" class="empty">No products match your search. Try another word, or <RouterLink to="/contact/">tell us what you need</RouterLink>.</p>
    </div>
    <h2 class="sub-h">Browse by range</h2>
    <ul class="chips chips-lg"><li v-for="d in divisions" :key="d.slug"><RouterLink :to="`/products/${d.slug}/`">{{ d.name }}</RouterLink></li></ul>
  </div>
  <CtaBand />
</template>
