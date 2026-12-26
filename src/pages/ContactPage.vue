<script setup>
import { site, waLink } from '../data/site'
import { useSeo } from '../lib/useSeo'
import Breadcrumbs from '../components/Breadcrumbs.vue'
import QuoteForm from '../components/QuoteForm.vue'
import Icon from '../components/Icon.vue'
const crumbs = [{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact/' }]
useSeo({ title: 'Request a Quote | Contact Groomex International', description: 'Request a quotation from Groomex International. Send product codes, quantities and destination, or message us on WhatsApp. Based in Sialkot, Pakistan.', path: '/contact/', breadcrumbs: crumbs,
  jsonLd: [{ '@context': 'https://schema.org', '@type': 'ContactPage', name: 'Contact Groomex International', url: `${site.url}/contact/` }] })
</script>
<template>
  <div class="wrap page-top"><Breadcrumbs :items="crumbs" />
    <div class="contact-grid">
      <div class="contact-copy">
        <p class="eyebrow">Let's start a conversation</p>
        <h1>Request a quote</h1>
        <p class="lead-p">Tell us what you are looking for. We will reply to discuss your requirements and the next steps.</p>
        <ul class="contact-list">
          <li v-if="site.contact.whatsapp"><Icon name="chat" :size="18" /> <a :href="waLink()" target="_blank" rel="noopener">WhatsApp {{ site.contact.whatsappDisplay }}</a></li>
          <li v-if="site.contact.email"><Icon name="mail" :size="18" /> {{ site.contact.email }}</li>
          <li v-if="site.contact.phone"><Icon name="phone" :size="18" /> {{ site.contact.phone }}</li>
          <li><Icon name="pin" :size="18" /> {{ site.contact.address }}</li>
        </ul>
        <p class="hint">Useful to include: product codes (GX-, GS-, BX- or BS-), quantities, destination country and the date you need the goods.</p>
      </div>
      <QuoteForm />
    </div>
  </div>
</template>
