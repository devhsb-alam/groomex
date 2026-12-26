<script setup>
import { site, waLink } from '../data/site'
import { orderSteps, orderTerms, orderFaqs, companyStats } from '../data/pageSections'
import { useSeo } from '../lib/useSeo'
import PageHero from '../components/PageHero.vue'
import StatsBar from '../components/StatsBar.vue'
import FaqList from '../components/FaqList.vue'
import CtaBand from '../components/CtaBand.vue'
import Icon from '../components/Icon.vue'

const crumbs = [{ name: 'Home', path: '/' }, { name: 'How to Order', path: '/how-to-order/' }]
useSeo({
  title: 'How to Order | Groomex International',
  description: 'Learn how to order pet grooming and barber tools from Groomex International. Share product codes and quantities, get a quote and confirm delivery.',
  path: '/how-to-order/',
  breadcrumbs: crumbs
})

const checklist = [
  'Product codes from our catalogue (GX-, GS-, BX- or BS-)',
  'Quantity required for each product or ready-made set',
  'Your destination country and delivery city',
  'Any custom logo, packaging or kit combination requirements',
  'Preferred delivery timeline (if working toward a launch date)',
  'Your company or salon name and contact details'
]

const sampleMessage = `Hello Groomex International,
I would like a quotation for:
- GX-001 (Straight Scissors) — 10 pcs
- GS-08 (Salon Starter Kit) — 4 sets
- BX-001 (Hair Cutting Scissors) — 10 pcs
Destination: United Kingdom
Custom branding: Please share logo options
Please confirm pricing, availability & specs.`
</script>

<template>
  <PageHero
    :crumbs="crumbs"
    eyebrow="Ordering guide"
    title-before="How to order from "
    title-accent="Groomex International"
    lead="Our website works on quotations, not online checkout. Choose your products, share your codes and quantities, and our team replies with pricing and details."
  >
    <template #actions>
      <RouterLink class="button button-red" to="/contact/">Request a Quote</RouterLink>
      <a class="button button-wa" :href="waLink('Hello Groomex International, I would like to place an enquiry.')" target="_blank" rel="noopener">Chat on WhatsApp</a>
    </template>
    <template #aside>
      <div class="hero-panel">
        <p class="hero-panel-h">Quick Start Checklist</p>
        <ul class="hero-panel-list">
          <li><Icon name="tag" :size="18" /><div><strong>Use product codes</strong><span>GX, GS, BX and BS codes keep quotes exact.</span></div></li>
          <li><Icon name="package" :size="18" /><div><strong>Retail to wholesale</strong><span>Single items, salon orders and bulk enquiries welcome.</span></div></li>
          <li><Icon name="palette" :size="18" /><div><strong>Branding &amp; packaging</strong><span>Mention private-label needs before confirming.</span></div></li>
          <li><Icon name="globe" :size="18" /><div><strong>Include destination</strong><span>Share your country for shipping arrangements.</span></div></li>
        </ul>
      </div>
    </template>
  </PageHero>

  <StatsBar :items="companyStats" label="Ordering overview" />

  <section class="section band-white" aria-labelledby="steps-page-h">
    <div class="wrap">
      <header class="left-head">
        <p class="eyebrow">Step-by-step process</p>
        <h2 id="steps-page-h">From first message to dispatch</h2>
        <p>Six clear steps take you from browsing our catalogue to confirming your grooming order.</p>
      </header>
      <div class="step-cards-3">
        <article v-for="s in orderSteps" :key="s.num" class="step-card">
          <div class="step-card-top">
            <span class="step-badge">{{ s.num }}</span>
            <Icon :name="s.icon" :size="24" class="step-card-icon" />
          </div>
          <h3>{{ s.title }}</h3>
          <p>{{ s.text }}</p>
        </article>
      </div>
    </div>
  </section>

  <section class="section band-paper" aria-labelledby="include-h">
    <div class="wrap dual-cards">
      <article class="info-card">
        <div class="info-card-head">
          <span class="feat-icon"><Icon name="clipboard" :size="22" /></span>
          <div>
            <p class="eyebrow" style="margin-bottom:4px">Before you message</p>
            <h2 id="include-h" style="font-size:1.45rem">What should I include in my enquiry?</h2>
          </div>
        </div>
        <p>Clear details help our team respond faster with accurate pricing, availability and specification options.</p>
        <ul class="checks">
          <li v-for="item in checklist" :key="item"><Icon name="check" :size="16" /> <span>{{ item }}</span></li>
        </ul>
        <div class="split-actions">
          <RouterLink class="button button-red" to="/contact/">Open Enquiry Form</RouterLink>
          <RouterLink class="button button-line" to="/products/">Find Product Codes</RouterLink>
        </div>
      </article>

      <article class="sample-msg">
        <div class="sample-msg-head">
          <span class="sample-msg-tag">Example enquiry message</span>
          <Icon name="chat" :size="20" style="color:var(--lime)" />
        </div>
        <pre>{{ sampleMessage }}</pre>
        <p>Copy this format when messaging us on WhatsApp or filling out the website quote form.</p>
        <div class="split-actions">
          <a class="button button-wa" :href="waLink(sampleMessage)" target="_blank" rel="noopener">Start WhatsApp Enquiry</a>
          <a v-if="site.catalogue.file" class="button button-ghost" :href="site.catalogue.file" download><Icon name="download" :size="16" /> Catalogue PDF</a>
        </div>
      </article>
    </div>
  </section>

  <section class="section band-tint" aria-labelledby="terms-h">
    <div class="wrap">
      <header class="left-head">
        <p class="eyebrow">Good to know</p>
        <h2 id="terms-h">Important ordering information</h2>
        <p>Key points to review before confirming your quotation with our team.</p>
      </header>
      <div class="terms-grid">
        <article v-for="t in orderTerms" :key="t.title" class="term-card">
          <span class="term-icon"><Icon :name="t.icon" :size="20" /></span>
          <div>
            <h3>{{ t.title }}</h3>
            <p>{{ t.text }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>

  <section class="section band-white" aria-labelledby="order-faq-h">
    <div class="wrap faq-split">
      <div class="faq-side">
        <p class="eyebrow">Ordering FAQ</p>
        <h2 id="order-faq-h">Ordering questions</h2>
        <p>Common questions about quotations, quantities, product images and getting started.</p>
        <ul class="chips chips-lg">
          <li><RouterLink to="/products/">Browse products</RouterLink></li>
          <li><RouterLink to="/wholesale/">Wholesale</RouterLink></li>
          <li><RouterLink to="/private-label/">Private label</RouterLink></li>
          <li><RouterLink to="/faq/">Full FAQ</RouterLink></li>
        </ul>
      </div>
      <FaqList :items="orderFaqs" />
    </div>
  </section>

  <CtaBand title="Ready to place an order?" />
</template>
