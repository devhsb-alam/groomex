<script setup>
import Icon from './Icon.vue'
defineProps({ eyebrow: String, title: String, intro: String, items: Array, cta: Object })
</script>
<template>
  <section class="feature-band">
    <div class="wrap">
      <div class="band-head">
        <div>
          <p class="eyebrow">{{ eyebrow }}</p>
          <h2>{{ title }}</h2>
          <p class="band-intro">{{ intro }}</p>
        </div>
        <RouterLink v-if="cta" class="button button-red" :to="cta.to">{{ cta.label }}</RouterLink>
      </div>
      <ul class="feature-grid">
        <li v-for="f in items" :key="f.title">
          <span class="feat-icon"><Icon :name="f.icon" :size="22" /></span>
          <h3>{{ f.title }}</h3>
          <p>{{ f.text }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>
