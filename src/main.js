import { ViteSSG } from 'vite-ssg'
import App from './App.vue'
import { routes } from './router'
import { initAnalytics } from './lib/analytics'
import './style.css'

export const createApp = ViteSSG(
  App,
  {
    routes,
    scrollBehavior(to, from, saved) {
      if (saved) return saved
      if (to.hash) return { el: to.hash, behavior: 'smooth' }
      return { top: 0 }
    }
  },
  ({ isClient }) => { if (isClient) initAnalytics() }
)
