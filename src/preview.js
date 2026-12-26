// Single-file preview build: same app, in-memory router, so every link works inside one page.
import { createApp } from 'vue'
import { createRouter, createMemoryHistory } from 'vue-router'
import { createHead } from '@unhead/vue/client'
import App from './App.vue'
import { routes } from './router'
import { site } from './data/site'
import './style.css'

site.catalogue.file = '' // the PDF is not part of the preview file
const router = createRouter({ history: createMemoryHistory(), routes, scrollBehavior: () => ({ top: 0 }) })
createApp(App).use(router).use(createHead()).mount('#app')
router.push('/')
