<script setup>
defineProps({ items: { type: Array, required: true } })
</script>
<template>
  <nav class="crumbs" aria-label="Breadcrumb">
    <ol>
      <li v-for="(c, i) in items" :key="c.path">
        <RouterLink v-if="i < items.length - 1" :to="c.path">{{ c.name }}</RouterLink>
        <span v-else aria-current="page">{{ c.name }}</span>
      </li>
    </ol>
  </nav>
</template>
