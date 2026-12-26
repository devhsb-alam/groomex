import HomePage from './pages/HomePage.vue'

export const routes = [
  { path: '/', component: HomePage },
  { path: '/products/', component: () => import('./pages/ProductsPage.vue') },
  { path: '/products/:division/', component: () => import('./pages/DivisionPage.vue'), props: true },
  { path: '/products/:division/:product/', component: () => import('./pages/ProductPage.vue'), props: true },
  { path: '/about/', component: () => import('./pages/AboutPage.vue') },
  { path: '/how-to-order/', component: () => import('./pages/HowToOrderPage.vue') },
  { path: '/private-label/', component: () => import('./pages/PrivateLabelPage.vue') },
  { path: '/wholesale/', component: () => import('./pages/WholesalePage.vue') },
  { path: '/privacy-policy/', component: () => import('./pages/PrivacyPolicyPage.vue') },
  { path: '/faq/', component: () => import('./pages/FaqPage.vue') },
  { path: '/contact/', component: () => import('./pages/ContactPage.vue') },
  { path: '/blog/', component: () => import('./pages/BlogIndex.vue') },
  { path: '/blog/:slug/', component: () => import('./pages/BlogPost.vue'), props: true },
  { path: '/:pathMatch(.*)*', component: () => import('./pages/NotFound.vue') }
]
