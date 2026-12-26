<script setup>
import { site, waLink } from '../data/site'
defineProps({ title: { type: String, default: 'Ready to discuss your order?' }, text: { type: String, default: 'Send us the product codes and quantities and we will reply with price and availability.' }, product: String, message: String })
</script>
<template>
  <section class="cta-band">
    <div class="wrap cta-in">
      <div>
        <h2>{{ title }}</h2>
        <p>{{ text }}</p>
      </div>
      <div class="cta-side">
        <p v-if="site.contact.whatsapp"><strong>WhatsApp:</strong> {{ site.contact.whatsappDisplay }}</p>
        <p v-if="site.contact.email"><strong>Email:</strong> {{ site.contact.email }}</p>
        <p><strong>Address:</strong> {{ site.contact.address }}</p>
        <div class="cta-buttons">
          <a v-if="site.contact.whatsapp" class="button button-wa" :href="waLink(message || 'Hello Groomex International, I would like a price list.')" target="_blank" rel="noopener">Chat on WhatsApp</a>
          <RouterLink class="button button-red" :to="product ? { path: '/contact/', query: { product } } : '/contact/'">Request a Quote</RouterLink>
        </div>
      </div>
    </div>
  </section>
</template>
