<script setup>
import { divisions } from '../data/divisions'
import { useSeo } from '../lib/useSeo'
useSeo({ title: 'Page not found | Groomex', description: 'This page could not be found. Browse the Groomex product ranges or contact us.', path: '/404/', noindex: true })
</script>
<template>
  <div class="wrap page-top notfound">
    <p class="eyebrow">Error 404</p>
    <h1>We could not find that page</h1>
    <p class="lead-p">The link may be old or mistyped. Try one of these instead.</p>
    <ul class="chips chips-lg">
      <li><RouterLink to="/">Home</RouterLink></li>
      <li><RouterLink to="/products/">All products</RouterLink></li>
      <li v-for="d in divisions" :key="d.slug"><RouterLink :to="`/products/${d.slug}/`">{{ d.name }}</RouterLink></li>
      <li><RouterLink to="/contact/">Contact us</RouterLink></li>
    </ul>
  </div>
</template>
