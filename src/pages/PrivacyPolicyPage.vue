<script setup>
import { site, waLink } from '../data/site'
import { privacySections, privacySummaryRows } from '../data/pageSections'
import { useSeo } from '../lib/useSeo'
import PageHero from '../components/PageHero.vue'
import CtaBand from '../components/CtaBand.vue'
import Icon from '../components/Icon.vue'

const crumbs = [{ name: 'Home', path: '/' }, { name: 'Privacy Policy', path: '/privacy-policy/' }]
useSeo({
  title: 'Privacy Policy | Groomex International',
  description: 'Learn how Groomex International collects, uses, protects and manages customer information submitted through our website, quote forms and WhatsApp.',
  path: '/privacy-policy/',
  breadcrumbs: crumbs
})
</script>

<template>
  <PageHero
    :crumbs="crumbs"
    eyebrow="Legal & data protection"
    title-before="Privacy "
    title-accent="Policy"
    lead="Your privacy matters to us. This policy explains how Groomex International collects, uses, stores and protects your information when you visit our website or contact our team."
  >
    <template #aside>
      <div class="hero-panel">
        <p class="hero-panel-h">Privacy At A Glance</p>
        <ul class="hero-panel-list">
          <li><Icon name="shield" :size="18" /><div><strong>We do not sell personal data</strong><span>Information is used only for enquiries, orders and legitimate operations.</span></div></li>
          <li><Icon name="chat" :size="18" /><div><strong>WhatsApp third-party notice</strong><span>Messages sent via WhatsApp are also subject to WhatsApp's own policy.</span></div></li>
          <li><Icon name="clipboard" :size="18" /><div><strong>Your privacy rights</strong><span>Request access, correction or deletion of your information at any time.</span></div></li>
        </ul>
        <div class="hero-panel-meta">
          <div><strong>Data Controller</strong><span>Groomex International</span></div>
          <div><strong>Location</strong><span>Pasrur, Sialkot, Pakistan</span></div>
        </div>
      </div>
    </template>
  </PageHero>

  <section class="section band-paper" aria-label="Privacy policy sections">
    <div class="wrap sidebar-layout">
      <aside class="sidebar-sticky" aria-label="Policy navigation">
        <div class="side-card">
          <p class="side-card-h">On this page</p>
          <ul class="side-toc">
            <li v-for="sec in privacySections" :key="sec.id">
              <a :href="`#${sec.id}`">
                <span>{{ sec.num }}. {{ sec.title }}</span>
              </a>
            </li>
          </ul>
        </div>
        <div class="side-card side-card-dark">
          <p class="side-card-h">Privacy Questions?</p>
          <p>Contact Groomex International directly regarding your personal information or this policy.</p>
          <ul class="side-contact-list">
            <li v-if="site.contact.whatsapp"><Icon name="chat" :size="16" /> <span>{{ site.contact.whatsappDisplay }}</span></li>
            <li><Icon name="pin" :size="16" /> <span>{{ site.contact.address }}</span></li>
          </ul>
          <div class="side-buttons">
            <a class="button button-wa" :href="waLink('Hello Groomex International, I have a privacy-related question.')" target="_blank" rel="noopener">Chat on WhatsApp</a>
            <RouterLink class="button button-red" to="/contact/">Contact Us</RouterLink>
          </div>
        </div>
      </aside>

      <div class="policy-sections">
        <article v-for="sec in privacySections" :key="sec.id" :id="sec.id" class="policy-card">
          <div class="policy-card-head">
            <span class="policy-num">{{ sec.num }}</span>
            <h2>{{ sec.title }}</h2>
          </div>
          <p v-if="sec.intro">{{ sec.intro }}</p>
          <p v-for="p in sec.paragraphs" :key="p">{{ p }}</p>
          <ul v-if="sec.items" class="checks">
            <li v-for="item in sec.items" :key="item"><Icon name="check" :size="16" /> <span>{{ item }}</span></li>
          </ul>
          <div v-if="sec.table" class="table-wrap">
            <table class="policy-table">
              <thead>
                <tr>
                  <th scope="col">Business Purpose</th>
                  <th scope="col">Typical Information Involved</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="row in privacySummaryRows" :key="row.purpose">
                  <td><strong>{{ row.purpose }}</strong></td>
                  <td>{{ row.data }}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p v-if="sec.after">{{ sec.after }}</p>
        </article>
      </div>
    </div>
  </section>

  <CtaBand title="Have a privacy-related question?" />
</template>
