<script setup>
import { computed, ref } from 'vue'
import { imageFor } from '../lib/images'
import Icon from './Icon.vue'

const props = defineProps({
  slug: String, alt: { type: String, default: '' }, icon: { type: String, default: 'sparkles' },
  ratio: { type: String, default: '4 / 3' }, eager: Boolean, tint: Boolean
})
const failed = ref(false)
const src = computed(() => imageFor(props.slug))
const dims = computed(() => {
  const [w, h] = props.ratio.split('/').map(Number)
  return { width: 900, height: Math.round(900 * h / w) }
})
</script>
<template>
  <div class="imgbox" :class="{ tint }" :style="{ aspectRatio: ratio }">
    <div class="art" aria-hidden="true"><Icon :name="icon" :size="56" :stroke="1" /></div>
    <img v-if="src && !failed" :src="src" :alt="alt" :width="dims.width" :height="dims.height"
         :loading="eager ? 'eager' : 'lazy'" :fetchpriority="eager ? 'high' : undefined" decoding="async" @error="failed = true">
  </div>
</template>
