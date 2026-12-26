<script setup>
import { ref } from 'vue'
import { divisions, divisionPath } from '../data/divisions'
import ImageBox from './ImageBox.vue'
import Icon from './Icon.vue'

const scroller = ref(null)
const move = dir => scroller.value?.scrollBy({ left: dir * (scroller.value.clientWidth * 0.85), behavior: 'smooth' })
</script>
<template>
  <section class="section showcase" aria-labelledby="offer-h">
    <div class="wrap">
      <div class="band-head">
        <div>
          <p class="eyebrow">What we offer</p>
          <h2 id="offer-h">Everything for the grooming table</h2>
          <p class="band-intro" style="color:var(--muted)">Explore all {{ divisions.length }} pet grooming and personal grooming ranges, each with clear product codes.</p>
        </div>
        <RouterLink class="button button-red" to="/products/">View all products <Icon name="arrow" :size="16" /></RouterLink>
      </div>
      <div class="carousel showcase-carousel">
        <button type="button" class="car-btn car-prev" aria-label="Previous ranges" @click="move(-1)"><Icon name="back" :size="20" /></button>
        <div ref="scroller" class="showcase-track">
          <article v-for="d in divisions" :key="d.slug" class="showcase-card">
            <span class="showcase-badge">{{ d.products.length }} {{ d.slug.includes('sets') ? 'sets' : 'products' }}</span>
            <ImageBox :slug="d.slug" :alt="`${d.name} by Groomex International`" :icon="d.icon" ratio="16 / 9" />
            <div class="showcase-body">
              <h3>{{ d.name }}</h3>
              <p>{{ d.summary }}</p>
              <ul class="chips">
                <li v-for="p in d.products.slice(0, 3)" :key="p.slug"><RouterLink :to="`/products/${d.slug}/${p.slug}/`">{{ p.name }}</RouterLink></li>
                <li v-if="d.products.length > 3"><RouterLink :to="divisionPath(d)">+{{ d.products.length - 3 }} more</RouterLink></li>
              </ul>
              <RouterLink class="button button-red" :to="divisionPath(d)">View {{ d.name.toLowerCase() }} <Icon name="arrow" :size="16" /></RouterLink>
            </div>
          </article>
        </div>
        <button type="button" class="car-btn car-next" aria-label="Next ranges" @click="move(1)"><Icon name="arrow" :size="20" /></button>
      </div>
    </div>
  </section>
</template>
