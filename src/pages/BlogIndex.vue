<script setup>
import { posts } from '../data/blog'
import { useSeo, abs } from '../lib/useSeo'
import Breadcrumbs from '../components/Breadcrumbs.vue'
import CtaBand from '../components/CtaBand.vue'
const crumbs = [{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog/' }]
useSeo({ title: 'Sourcing Guides & Blog | Groomex', description: 'Practical guides for buyers sourcing from Pakistan: wholesale quotes, private label, leather jackets and more.', path: '/blog/', breadcrumbs: crumbs,
  jsonLd: [{ '@context': 'https://schema.org', '@type': 'Blog', name: 'Groomex sourcing guides', url: abs('/blog/') }] })
const fmt = d => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
</script>
<template>
  <div class="wrap page-top"><Breadcrumbs :items="crumbs" />
    <header class="page-head"><p class="eyebrow">Guides for buyers</p><h1>Sourcing guides</h1><p class="lead-p">Short, practical articles on wholesale and private label sourcing.</p></header>
    <ul class="post-grid">
      <li v-for="p in posts" :key="p.slug" class="post-card">
        <time :datetime="p.date">{{ fmt(p.date) }} · {{ p.readMinutes }} min read</time>
        <h2><RouterLink class="stretch" :to="`/blog/${p.slug}/`">{{ p.title }}</RouterLink></h2>
        <p>{{ p.description }}</p>
      </li>
    </ul>
  </div>
  <CtaBand />
</template>
