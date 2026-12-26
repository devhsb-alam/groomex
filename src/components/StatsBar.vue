<script setup>
defineProps({
  items: { type: Array, required: true },
  label: { type: String, default: 'At a glance' }
})
</script>
<template>
  <section class="stats-bar" :aria-label="label">
    <ul class="wrap stats-bar-in">
      <li v-for="item in items" :key="item.title">
        <strong>{{ item.title }}</strong>
        <span>{{ item.text }}</span>
      </li>
    </ul>
  </section>
</template>
