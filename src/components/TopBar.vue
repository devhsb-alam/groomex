<script setup>
import { site, waLink } from '../data/site'
</script>
<template>
  <div class="topbar">
    <div class="wrap topbar-in">
      <span class="topbar-lead">Pet grooming &amp; barber tools · Sialkot, Pakistan</span>
      <a v-if="site.contact.email" class="pill" :href="`mailto:${site.contact.email}`">{{ site.contact.email }}</a>
      <a v-if="site.contact.whatsapp" class="pill pill-wa" :href="waLink()" target="_blank" rel="noopener">WhatsApp {{ site.contact.whatsappDisplay }}</a>
      <nav class="toplinks" aria-label="Secondary">
        <RouterLink to="/about/">About</RouterLink>
        <RouterLink to="/contact/">Contact</RouterLink>
        <RouterLink to="/how-to-order/">How to order</RouterLink>
        <RouterLink to="/faq/">FAQ</RouterLink>
      </nav>
    </div>
  </div>
</template>
