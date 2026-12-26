<script setup>
import { site, waLink } from '../data/site'
import { track } from '../lib/analytics'
import Icon from './Icon.vue'
</script>
<template>
  <a v-if="site.contact.whatsapp" class="wa-float" :href="waLink('Hello Groomex International, I would like a price list.')" target="_blank" rel="noopener"
     @click="track('whatsapp_click')"><Icon name="chat" :size="22" /> <span>Chat on WhatsApp</span></a>
</template>
