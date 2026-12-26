<script setup>
import ImageBox from './ImageBox.vue'
defineProps({ product: { type: Object, required: true } })
</script>
<template>
  <article class="product-card">
    <ImageBox :slug="product.slug" :alt="`${product.name} (${product.code}) by Groomex International`" :icon="product.icon" ratio="1 / 1" :tint="product.kind === 'illustration'" />
    <div class="product-body">
      <span class="code">{{ product.code }}</span>
      <h3><RouterLink class="stretch" :to="product.path">{{ product.name }}</RouterLink></h3>
      <small>{{ product.division }}</small>
    </div>
  </article>
</template>
