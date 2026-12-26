<script setup>
import { computed, ref } from 'vue'
import { site, waLink } from '../data/site'
import { faqCategories } from '../data/pageSections'
import { useSeo } from '../lib/useSeo'
import PageHero from '../components/PageHero.vue'
import FaqList from '../components/FaqList.vue'
import CtaBand from '../components/CtaBand.vue'
import Icon from '../components/Icon.vue'

const crumbs = [{ name: 'Home', path: '/' }, { name: 'FAQ', path: '/faq/' }]
useSeo({
  title: 'FAQ | Ordering, Private Label & Shipping | Groomex',
  description: 'Answers to common questions about sourcing from Groomex International: products, product codes, ordering, private label, catalogue and safety.',
  path: '/faq/',
  breadcrumbs: crumbs
})

const q = ref('')
const activeCat = ref('all')

const totalCount = computed(() => faqCategories.reduce((sum, c) => sum + c.items.length, 0))

const filteredCategories = computed(() => {
  const term = q.value.trim().toLowerCase()
  return faqCategories
    .filter(c => activeCat.value === 'all' || c.id === activeCat.value)
    .map(c => ({
      ...c,
      items: term
        ? c.items.filter(item => item.q.toLowerCase().includes(term) || item.a.toLowerCase().includes(term))
        : c.items
    }))
    .filter(c => c.items.length > 0)
})

const visibleCount = computed(() => filteredCategories.value.reduce((sum, c) => sum + c.items.length, 0))
</script>

<template>
  <PageHero
    :crumbs="crumbs"
    eyebrow="Frequently asked questions"
    title-before="Quick answers about "
    title-accent="sourcing with Groomex"
    :lead="`${totalCount} answers for groomers, salons, barbers, pet shops, distributors and private-label brands: products, codes, ordering, branding and safety.`"
  >
    <template #actions>
      <RouterLink class="button button-red" to="/contact/">Request a Quote</RouterLink>
      <a class="button button-wa" :href="waLink('Hello Groomex International, I have a question about your products.')" target="_blank" rel="noopener">Chat on WhatsApp</a>
    </template>
    <template #aside>
      <div class="hero-panel">
        <p class="hero-panel-h">Search Questions</p>
        <div class="search-box" style="max-width:none; color:var(--ink)">
          <Icon name="search" :size="18" />
          <label for="faq-search" class="sr">Search frequently asked questions</label>
          <input id="faq-search" v-model="q" type="search" placeholder="e.g. private label, codes, PDF, WhatsApp..." />
        </div>
        <div class="hero-panel-meta">
          <div><strong>{{ totalCount }} Answers</strong><span>Across {{ faqCategories.length }} topics</span></div>
          <div><strong>Direct Support</strong><span>WhatsApp {{ site.contact.whatsappDisplay }}</span></div>
        </div>
      </div>
    </template>
  </PageHero>

  <nav class="faq-nav-bar" aria-label="FAQ categories">
    <div class="wrap faq-nav-in">
      <span class="faq-nav-label">Jump to:</span>
      <button type="button" class="faq-pill" :class="{ active: activeCat === 'all' }" @click="activeCat = 'all'">All ({{ totalCount }})</button>
      <button
        v-for="cat in faqCategories"
        :key="cat.id"
        type="button"
        class="faq-pill"
        :class="{ active: activeCat === cat.id }"
        @click="activeCat = cat.id"
      >{{ cat.label }} ({{ cat.items.length }})</button>
    </div>
  </nav>

  <section class="section band-paper" aria-label="FAQ answers">
    <div class="wrap sidebar-layout">
      <aside class="sidebar-sticky" aria-label="Topics and direct contact">
        <div class="side-card">
          <p class="side-card-h">Topics</p>
          <ul class="side-toc">
            <li v-for="cat in faqCategories" :key="cat.id">
              <a :href="`#faq-${cat.id}`" @click="activeCat = 'all'">
                <span>{{ cat.label }}</span>
                <small>{{ cat.items.length }}</small>
              </a>
            </li>
          </ul>
        </div>
        <div class="side-card side-card-dark">
          <p class="side-card-h">Still unsure?</p>
          <p>Send us your question or product codes and our team will reply directly.</p>
          <ul class="side-contact-list">
            <li v-if="site.contact.whatsapp"><Icon name="chat" :size="16" /> <span>{{ site.contact.whatsappDisplay }}</span></li>
            <li><Icon name="pin" :size="16" /> <span>{{ site.contact.address }}</span></li>
          </ul>
          <div class="side-buttons">
            <a class="button button-wa" :href="waLink('Hello Groomex International, I have a question that is not listed in the FAQ.')" target="_blank" rel="noopener">Ask on WhatsApp</a>
            <RouterLink class="button button-red" to="/contact/">Request a Quote</RouterLink>
          </div>
        </div>
      </aside>

      <div>
        <p v-if="q.trim()" class="result-count">Showing {{ visibleCount }} matching {{ visibleCount === 1 ? 'answer' : 'answers' }} for “{{ q.trim() }}”.</p>
        <div v-if="filteredCategories.length" class="faq-groups">
          <section v-for="cat in filteredCategories" :key="cat.id" :id="`faq-${cat.id}`">
            <div class="faq-group-head">
              <span class="term-icon"><Icon :name="cat.icon" :size="18" /></span>
              <h2>{{ cat.label }}</h2>
            </div>
            <FaqList :items="cat.items" />
          </section>
        </div>
        <div v-else class="side-card">
          <h3>No matching questions found</h3>
          <p style="color:var(--muted)">Try clearing your search or <RouterLink to="/contact/" style="color:var(--teal); text-decoration:underline">ask us directly</RouterLink>.</p>
          <div>
            <button type="button" class="button button-line" @click="q = ''; activeCat = 'all'">Reset filters</button>
          </div>
        </div>
      </div>
    </div>
  </section>

  <CtaBand title="Have another question?" text="Send us a message with your products, quantities or requirements and our team will get back to you." />
</template>
