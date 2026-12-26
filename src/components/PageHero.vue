<script setup>
import Breadcrumbs from './Breadcrumbs.vue'
defineProps({
  crumbs: { type: Array, required: true },
  eyebrow: String,
  titleBefore: String,
  titleAccent: String,
  titleAfter: String,
  lead: String,
  slate: Boolean
})
</script>
<template>
  <section class="page-hero">
    <div class="hero-circle" aria-hidden="true"></div>
    <div class="wrap page-hero-in">
      <div class="page-hero-copy">
        <Breadcrumbs :items="crumbs" />
        <p v-if="eyebrow" class="eyebrow light">{{ eyebrow }}</p>
        <h1>
          {{ titleBefore }}<em v-if="titleAccent">{{ titleAccent }}</em>{{ titleAfter }}
        </h1>
        <p v-if="lead" class="hero-lead">{{ lead }}</p>
        <div v-if="$slots.actions" class="hero-actions">
          <slot name="actions" />
        </div>
      </div>
      <div v-if="$slots.aside" class="page-hero-aside">
        <slot name="aside" />
      </div>
    </div>
  </section>
</template>
