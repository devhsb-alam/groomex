<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { divisions } from '../data/divisions'
import Icon from './Icon.vue'
import logo from '../assets/brand/logo-white.png'

const route = useRoute()
const mobileOpen = ref(false)
const openMenu = ref(null)
const menuGroups = [
  { key: 'pet', label: 'Pet Grooming', allLabel: 'All Pet Grooming', to: '/products/?group=pet' },
  { key: 'barber', label: 'Personal Grooming', allLabel: 'All Personal Grooming', to: '/products/?group=barber' }
]
const toggleMenu = key => { openMenu.value = openMenu.value === key ? null : key }
watch(() => route.fullPath, () => { mobileOpen.value = false; openMenu.value = null })
</script>
<template>
  <header class="site-header">
    <div class="wrap header-in">
      <RouterLink class="brand" to="/" aria-label="Groomex International home">
        <img class="brand-logo" :src="logo" width="908" height="212" alt="Groomex International">
      </RouterLink>
      <div class="header-actions">
        <RouterLink class="icon-btn" to="/products/" aria-label="Search products"><Icon name="search" /></RouterLink>
        <RouterLink class="button button-red" to="/contact/">Request a Quote</RouterLink>
        <button class="icon-btn menu-btn" type="button" :aria-expanded="mobileOpen" aria-controls="primary-nav"
                :aria-label="mobileOpen ? 'Close menu' : 'Open menu'" @click="mobileOpen = !mobileOpen">
          <Icon :name="mobileOpen ? 'x' : 'menu'" />
        </button>
      </div>
    </div>
    <nav id="primary-nav" class="primary-nav" :class="{ open: mobileOpen }" aria-label="Primary" @keydown.esc="openMenu = null">
      <div class="wrap nav-in">
        <div v-for="g in menuGroups" :key="g.key" class="dd" :class="{ open: openMenu === g.key }">
          <button
            type="button"
            class="dd-btn"
            :aria-expanded="openMenu === g.key"
            :aria-controls="`dd-menu-${g.key}`"
            @click="toggleMenu(g.key)"
          >
            {{ g.label }} <Icon name="chevron" :size="16" />
          </button>
          <ul :id="`dd-menu-${g.key}`" class="dd-menu">
            <li v-for="d in divisions.filter(x => (x.group || 'pet') === g.key)" :key="d.slug">
              <RouterLink :to="`/products/${d.slug}/`"><Icon :name="d.icon" :size="18" /> {{ d.name }}</RouterLink>
            </li>
            <li class="dd-all"><RouterLink :to="g.to">{{ g.allLabel }}</RouterLink></li>
          </ul>
        </div>
        <RouterLink to="/private-label/">Private Label</RouterLink>
        <RouterLink to="/wholesale/">Wholesale</RouterLink>
        <RouterLink to="/about/">About</RouterLink>
        <RouterLink to="/blog/">Blog</RouterLink>
        <RouterLink class="nav-cta" to="/contact/">Request a Quote</RouterLink>
      </div>
    </nav>
  </header>
</template>
