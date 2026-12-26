<script setup>
defineProps({ items: { type: Array, required: true } })
</script>
<template>
  <div class="faq">
    <details v-for="f in items" :key="f.q">
      <summary>{{ f.q }}</summary>
      <p>{{ f.a }}</p>
    </details>
  </div>
</template>
