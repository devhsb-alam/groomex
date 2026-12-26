<script setup>
import { computed } from 'vue'
import { pages } from '../data/pages'
import { useSeo, abs } from '../lib/useSeo'
import Breadcrumbs from '../components/Breadcrumbs.vue'
import CtaBand from '../components/CtaBand.vue'

const props = defineProps({ id: String })
const page = pages[props.id]
const crumbs = [{ name: 'Home', path: '/' }, { name: page.h1, path: page.path }]
useSeo({
  title: page.title, description: page.description, path: page.path, breadcrumbs: crumbs,
  jsonLd: page.service ? [{ '@context': 'https://schema.org', '@type': 'Service', name: page.h1, description: page.description,
    provider: { '@id': abs('/#organization') }, areaServed: 'Worldwide', url: abs(page.path) }] : []
})
</script>
<template>
  <div class="wrap page-top">
    <Breadcrumbs :items="crumbs" />
    <article class="prose">
      <header class="page-head"><h1>{{ page.h1 }}</h1><p class="lead-p">{{ page.lead }}</p></header>
      <template v-for="(b, i) in page.blocks" :key="i">
        <h2 v-if="b.h2">{{ b.h2 }}</h2>
        <p v-else-if="b.p">{{ b.p }}</p>
        <ul v-else-if="b.ul"><li v-for="li in b.ul" :key="li">{{ li }}</li></ul>
      </template>
      <ul v-if="page.links" class="chips chips-lg"><li v-for="l in page.links" :key="l.to"><RouterLink :to="l.to">{{ l.label }}</RouterLink></li></ul>
    </article>
  </div>
  <CtaBand v-if="page.cta" :title="page.cta.title" />
</template>
