<script setup>
import { ref } from 'vue'
import { divisions, divisionPath } from '../data/divisions'
import ImageBox from './ImageBox.vue'
import Icon from './Icon.vue'
const scroller = ref(null)
const move = dir => scroller.value?.scrollBy({ left: dir * (scroller.value.clientWidth * 0.8), behavior: 'smooth' })
</script>
<template>
  <section class="section carousel-section" aria-labelledby="ranges-h">
    <div class="wrap">
      <div class="band-head">
        <div>
          <p class="eyebrow">122 products, 13 ranges</p>
          <h2 id="ranges-h">Product ranges by category</h2>
          <p class="band-intro" style="color:var(--muted)">Pick a range to see every product with its code, features and what it is best for.</p>
        </div>
        <RouterLink class="button button-line" to="/products/">See all products <Icon name="arrow" :size="16" /></RouterLink>
      </div>
      <div class="carousel">
        <button type="button" class="car-btn car-prev" aria-label="Previous ranges" @click="move(-1)"><Icon name="back" :size="20" /></button>
        <ul ref="scroller" class="car-track">
          <li v-for="d in divisions" :key="d.slug" class="car-card">
            <ImageBox :slug="d.slug" :alt="`${d.name} range by Groomex International`" :icon="d.icon" ratio="1 / 1" />
            <div class="car-info">
              <h3><RouterLink class="stretch" :to="divisionPath(d)">{{ d.name }}</RouterLink></h3>
              <span class="car-more">View range <Icon name="arrow" :size="14" /></span>
            </div>
          </li>
        </ul>
        <button type="button" class="car-btn car-next" aria-label="Next ranges" @click="move(1)"><Icon name="arrow" :size="20" /></button>
      </div>
    </div>
  </section>
</template>
