<script setup>
import { computed } from 'vue'
import { divisions } from '../data/divisions'
import { site, waLink } from '../data/site'
import logo from '../assets/brand/logo-white.png'

const petRanges = computed(() => divisions.filter(d => (d.group || 'pet') === 'pet'))
const barberRanges = computed(() => divisions.filter(d => d.group === 'barber'))
const socials = Object.entries(site.social).filter(([, v]) => v)
</script>
<template>
  <footer class="footer">
    <div class="wrap footer-grid footer-grid-ref">
      <div class="footer-about">
        <RouterLink class="brand footer-brand" to="/"><img class="brand-logo" :src="logo" width="908" height="212" alt="Groomex International" loading="lazy"></RouterLink>
        <p class="footer-desc">Supplier of pet grooming tools, barber equipment and salon accessories. 122 products in 13 ranges plus 16 sets.</p>
        <p class="footer-contact">
          <span v-if="site.contact.address">{{ site.contact.address }}</span>
          <span v-if="site.contact.email">Email: <a :href="`mailto:${site.contact.email}`">{{ site.contact.email }}</a></span>
          <span v-if="site.contact.whatsapp">WhatsApp: <a :href="waLink()" target="_blank" rel="noopener">{{ site.contact.whatsappDisplay }}</a></span>
        </p>

        <div class="footer-trust">
          <p class="footer-trust-h">We accept</p>
          <ul class="footer-badges" aria-label="Accepted payment methods">
            <li class="trust-badge" title="Payoneer">
              <svg viewBox="0 0 110 26" width="84" height="20" role="img" aria-label="Payoneer">
                <defs>
                  <linearGradient id="pnGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#FF4800" />
                    <stop offset="35%" stop-color="#FFC700" />
                    <stop offset="70%" stop-color="#00B9FF" />
                    <stop offset="100%" stop-color="#A83CFF" />
                  </linearGradient>
                </defs>
                <circle cx="13" cy="13" r="8.5" fill="none" stroke="url(#pnGrad)" stroke-width="3.6" />
                <text x="27" y="18" fill="#1E252D" font-family="system-ui, -apple-system, sans-serif" font-size="14.5" font-weight="700" letter-spacing="-0.2">Payoneer</text>
              </svg>
            </li>
            <li class="trust-badge" title="Western Union">
              <svg viewBox="0 0 118 28" width="90" height="21" role="img" aria-label="Western Union">
                <path d="M5 7h5.5l4.2 14h-5.2L5 7zm8 0h5.2l4.2 14h-5L13 7zm8 0h5l2.6 8.5L31.4 7h4.8l-5.8 14h-4.6L21 7z" fill="#111111" />
                <rect x="4" y="22.5" width="32" height="2.2" rx="1" fill="#F5C400" />
                <text x="41" y="12.5" fill="#111111" font-family="system-ui, -apple-system, sans-serif" font-size="10.2" font-weight="800">Western</text>
                <text x="41" y="22.5" fill="#111111" font-family="system-ui, -apple-system, sans-serif" font-size="10.2" font-weight="800">Union</text>
              </svg>
            </li>
            <li class="trust-badge" title="MoneyGram">
              <svg viewBox="0 0 124 26" width="94" height="20" role="img" aria-label="MoneyGram">
                <circle cx="13" cy="13" r="9.5" fill="none" stroke="#E02020" stroke-width="2.4" />
                <path d="M9.5 16.5l7-7m0 0h-4.5m4.5 0v4.5" fill="none" stroke="#E02020" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" />
                <text x="27" y="17.5" fill="#1A1A1A" font-family="system-ui, -apple-system, sans-serif" font-size="13.5" font-weight="800" letter-spacing="-0.3">MoneyGram<tspan fill="#E02020">.</tspan></text>
              </svg>
            </li>
            <li class="trust-badge badge-ria" title="Ria Money Transfer">
              <svg viewBox="0 0 36 24" width="28" height="19" role="img" aria-label="Ria">
                <text x="18" y="17" text-anchor="middle" fill="#FFFFFF" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="800" letter-spacing="-0.4">ria</text>
              </svg>
            </li>
            <li class="trust-badge" title="Xoom, a PayPal Service">
              <svg viewBox="0 0 68 26" width="52" height="20" role="img" aria-label="Xoom a PayPal service">
                <text x="34" y="14.5" text-anchor="middle" fill="#0079C1" font-family="system-ui, -apple-system, sans-serif" font-size="15.5" font-weight="900" letter-spacing="-0.4">xoom</text>
                <text x="34" y="23" text-anchor="middle" fill="#4A5F6B" font-family="system-ui, -apple-system, sans-serif" font-size="6.4" font-weight="700">a <tspan fill="#003087">Pay</tspan><tspan fill="#0079C1">Pal</tspan> service</text>
              </svg>
            </li>
            <li class="trust-badge" title="Bank or Wire Transfer (TT)">
              <svg viewBox="0 0 132 26" width="102" height="20" role="img" aria-label="Bank or Wire Transfer (TT)">
                <path d="M5 10.5L13 5.5l8 5H5zm2 2h2.2v6H7v-6zm4.9 0h2.2v6h-2.2v-6zm4.9 0H19v6h-2.2v-6zM4.5 19.5h17v1.8h-17z" fill="#12324A" />
                <text x="27" y="17.5" fill="#12324A" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="800" letter-spacing="-0.2">Bank / Wire (TT)</text>
              </svg>
            </li>
          </ul>
        </div>

        <div class="footer-trust">
          <p class="footer-trust-h">We ship with</p>
          <ul class="footer-badges" aria-label="Shipping partners">
            <li class="trust-badge badge-dhl" title="DHL Express">
              <svg viewBox="0 0 88 26" width="66" height="20" role="img" aria-label="DHL">
                <path d="M2 10h12M1 14h11M2 18h10M74 10h12M75 14h12M76 18h10" stroke="#D40511" stroke-width="1.8" />
                <text x="44" y="19" text-anchor="middle" fill="#D40511" font-family="system-ui, -apple-system, sans-serif" font-size="19" font-weight="900" font-style="italic" letter-spacing="1">DHL</text>
              </svg>
            </li>
            <li class="trust-badge" title="UPS">
              <svg viewBox="0 0 32 30" width="24" height="23" role="img" aria-label="UPS">
                <path d="M16 2c5.2 0 9.4 1.2 12 2.4V15c0 6.8-5.4 11.1-12 13-6.6-1.9-12-6.2-12-13V4.4C6.6 3.2 10.8 2 16 2z" fill="#351C15" stroke="#FFB500" stroke-width="1.8" />
                <path d="M6.4 8.2C10.5 6.8 18.8 6 25.6 8.6" fill="none" stroke="#FFB500" stroke-width="1.5" />
                <text x="16" y="20.5" text-anchor="middle" fill="#FFB500" font-family="system-ui, -apple-system, sans-serif" font-size="11.2" font-weight="900" letter-spacing="-0.2">ups</text>
              </svg>
            </li>
            <li class="trust-badge" title="FedEx">
              <svg viewBox="0 0 74 26" width="56" height="20" role="img" aria-label="FedEx">
                <text x="37" y="19" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="18.5" font-weight="900" letter-spacing="-0.6">
                  <tspan fill="#4D148C">Fed</tspan><tspan fill="#FF6600">Ex</tspan>
                </text>
              </svg>
            </li>
            <li class="trust-badge" title="DPD">
              <svg viewBox="0 0 64 26" width="48" height="20" role="img" aria-label="DPD">
                <path d="M12 4.5l8 4.4v8.2l-8 4.4-8-4.4V8.9l8-4.4z" fill="#DC0032" />
                <path d="M12 4.5l8 4.4-8 4.4-8-4.4 8-4.4zm0 8.8v8.2" fill="none" stroke="#FFFFFF" stroke-width="1.5" />
                <text x="25" y="18.5" fill="#1F2429" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="800" letter-spacing="-0.3">dpd</text>
              </svg>
            </li>
            <li class="trust-badge" title="SkyNet Worldwide Express">
              <svg viewBox="0 0 72 26" width="56" height="20" role="img" aria-label="SkyNet">
                <path d="M6 19.5C15 10.5 31 6.5 47 7" fill="none" stroke="#E02020" stroke-width="1.8" stroke-linecap="round" />
                <text x="36" y="18.5" text-anchor="middle" fill="#111111" font-family="system-ui, -apple-system, sans-serif" font-size="14.5" font-weight="900" letter-spacing="-0.3">SkyNet</text>
              </svg>
            </li>
            <li class="trust-badge" title="DPEX Worldwide">
              <svg viewBox="0 0 58 26" width="46" height="20" role="img" aria-label="DPEX">
                <text x="29" y="18" text-anchor="middle" fill="#003366" font-family="system-ui, -apple-system, sans-serif" font-size="14.5" font-weight="900" letter-spacing="0.4">DPEX</text>
                <rect x="8" y="20.5" width="42" height="2" rx="1" fill="#E02020" />
              </svg>
            </li>
            <li class="trust-badge badge-tcs" title="TCS Express">
              <svg viewBox="0 0 58 26" width="46" height="20" role="img" aria-label="TCS Express">
                <text x="29" y="16" text-anchor="middle" fill="#FFFFFF" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="900" letter-spacing="0.8">TCS</text>
                <text x="29" y="23" text-anchor="middle" fill="#FFE8E8" font-family="system-ui, -apple-system, sans-serif" font-size="5.6" font-weight="800" letter-spacing="1.2">EXPRESS</text>
              </svg>
            </li>
          </ul>
        </div>

        <ul v-if="socials.length" class="social">
          <li v-for="[name, url] in socials" :key="name"><a :href="url" target="_blank" rel="noopener me">{{ name }}</a></li>
        </ul>
      </div>

      <div>
        <h2 class="footer-h">Quick Links</h2>
        <ul>
          <li><RouterLink to="/about/">About Us</RouterLink></li>
          <li><RouterLink to="/private-label/">Private Label</RouterLink></li>
          <li><RouterLink to="/wholesale/">Wholesale</RouterLink></li>
          <li><RouterLink to="/how-to-order/">How to Order</RouterLink></li>
          <li><RouterLink to="/faq/">FAQ</RouterLink></li>
          <li><RouterLink to="/blog/">Blog</RouterLink></li>
          <li><RouterLink to="/contact/">Contact Us</RouterLink></li>
          <li v-if="site.catalogue.file"><a :href="site.catalogue.file" download>Catalogue PDF</a></li>
        </ul>
      </div>

      <div>
        <h2 class="footer-h">Pet Grooming</h2>
        <ul>
          <li v-for="d in petRanges" :key="d.slug"><RouterLink :to="`/products/${d.slug}/`">{{ d.name }}</RouterLink></li>
        </ul>
      </div>

      <div>
        <h2 class="footer-h">Personal Grooming</h2>
        <ul>
          <li v-for="d in barberRanges" :key="d.slug"><RouterLink :to="`/products/${d.slug}/`">{{ d.name }}</RouterLink></li>
        </ul>
      </div>
    </div>
    <div class="wrap footer-bottom">
      <span>© {{ new Date().getFullYear() }} {{ site.name }}. All rights reserved.</span>
      <span class="footer-legal">
        <RouterLink to="/privacy-policy/">Privacy Policy</RouterLink>
        <a href="/sitemap.xml">Sitemap</a>
      </span>
    </div>
  </footer>
</template>
