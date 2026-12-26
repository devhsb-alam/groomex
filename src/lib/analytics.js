import { site } from '../data/site'

export function track(event, params = {}) {
  if (typeof window === 'undefined') return
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event, ...params })
  if (typeof window.gtag === 'function') window.gtag('event', event, params)
}

function addScript(src, attrs = {}) {
  const s = document.createElement('script')
  s.async = true
  s.src = src
  Object.entries(attrs).forEach(([k, v]) => s.setAttribute(k, v))
  document.head.appendChild(s)
}

// Loads only the tools whose IDs are set in src/data/site.js. If you serve visitors in the EU or UK,
// add a consent banner and call this after consent.
export function initAnalytics() {
  const { ga4, gtm, clarity } = site.analytics
  window.dataLayer = window.dataLayer || []
  if (gtm) {
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' })
    addScript(`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtm)}`)
  }
  if (ga4) {
    window.gtag = function () { window.dataLayer.push(arguments) }
    window.gtag('js', new Date())
    window.gtag('config', ga4)
    addScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4)}`)
  }
  if (clarity) {
    window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments) }
    addScript(`https://www.clarity.ms/tag/${encodeURIComponent(clarity)}`)
  }
}
