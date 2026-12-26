<script setup>
import { computed } from 'vue'
import { findPost, posts } from '../data/blog'
import { site, waLink } from '../data/site'
import { useSeo, abs } from '../lib/useSeo'
import PageHero from '../components/PageHero.vue'
import CtaBand from '../components/CtaBand.vue'
import Icon from '../components/Icon.vue'
import NotFound from './NotFound.vue'

const props = defineProps({ slug: String })
const post = computed(() => findPost(props.slug))
const crumbs = computed(() => post.value ? [{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog/' }, { name: post.value.title, path: `/blog/${post.value.slug}/` }] : [])
const otherPosts = computed(() => posts.filter(p => p.slug !== props.slug))

if (post.value) {
  useSeo({
    title: `${post.value.title} | Groomex`.length > 62 ? `${post.value.title.slice(0, 52).trim()}… | Groomex` : `${post.value.title} | Groomex`,
    description: post.value.description, path: `/blog/${post.value.slug}/`, type: 'article', breadcrumbs: crumbs.value,
    jsonLd: [{ '@context': 'https://schema.org', '@type': 'Article', headline: post.value.title, description: post.value.description,
      datePublished: post.value.date, dateModified: post.value.date, mainEntityOfPage: abs(`/blog/${post.value.slug}/`),
      author: { '@type': 'Organization', name: 'Groomex International' }, publisher: { '@id': abs('/#organization') } }]
  })
}
const fmt = d => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
const labels = {
  '/how-to-order/': 'How ordering works',
  '/wholesale/': 'Wholesale supply',
  '/private-label/': 'Private label',
  '/products/': 'Browse products',
  '/products/cutting-scissors/': 'Cutting scissors',
  '/products/brushes-deshedding/': 'Brushes & deshedding',
  '/products/gift-combo-sets/professional-scissor-set/': 'Professional Scissor Set (GS-01)',
  '/products/gift-combo-sets/deshedding-kit/': 'Deshedding Kit (GS-03)'
}
</script>
<template>
  <NotFound v-if="!post" />
  <template v-else>
    <PageHero
      :crumbs="crumbs"
      eyebrow="Sourcing guide"
      :title-before="post.title"
      :lead="post.description"
    >
      <template #aside>
        <div class="hero-panel">
          <p class="hero-panel-h">Guide Details</p>
          <div class="hero-panel-meta" style="margin-top:0; padding-top:0; border-top:0">
            <div><strong>{{ fmt(post.date) }}</strong><span>Published</span></div>
            <div><strong>{{ post.readMinutes }} min read</strong><span>By Groomex team</span></div>
          </div>
          <div class="side-buttons" style="margin-top:18px">
            <RouterLink class="button button-red" to="/products/">Browse Products</RouterLink>
            <RouterLink class="button button-ghost" to="/blog/">All Guides</RouterLink>
          </div>
        </div>
      </template>
    </PageHero>

    <section class="section band-paper">
      <div class="wrap sidebar-layout">
        <aside class="sidebar-sticky" aria-label="Related links and support">
          <div class="side-card">
            <p class="side-card-h">Related Pages</p>
            <ul class="related-links-list">
              <li v-for="r in post.related" :key="r">
                <RouterLink :to="r"><span>{{ labels[r] || r }}</span><Icon name="arrow" :size="14" /></RouterLink>
              </li>
            </ul>
          </div>
          <div v-if="otherPosts.length" class="side-card">
            <p class="side-card-h">More Guides</p>
            <ul class="related-links-list">
              <li v-for="op in otherPosts" :key="op.slug">
                <RouterLink :to="`/blog/${op.slug}/`"><span>{{ op.title }}</span><Icon name="arrow" :size="14" /></RouterLink>
              </li>
            </ul>
          </div>
          <div class="side-card side-card-dark">
            <p class="side-card-h">Need a Quote?</p>
            <p>Send us product codes and quantities on WhatsApp or via our enquiry form.</p>
            <div class="side-buttons">
              <a class="button button-wa" :href="waLink()" target="_blank" rel="noopener">Chat on WhatsApp</a>
              <RouterLink class="button button-red" to="/contact/">Request a Quote</RouterLink>
            </div>
          </div>
        </aside>

        <article class="article-card">
          <div class="prose">
            <template v-for="(b, i) in post.body" :key="i">
              <h2 v-if="b.h2">{{ b.h2 }}</h2>
              <p v-else-if="b.p">{{ b.p }}</p>
              <ul v-else-if="b.ul"><li v-for="li in b.ul" :key="li">{{ li }}</li></ul>
            </template>
          </div>
        </article>
      </div>
    </section>

    <CtaBand />
  </template>
</template>
