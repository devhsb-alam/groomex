<script setup>
import { site, waLink } from '../data/site'
import { productByCode } from '../data/divisions'
import { companyStats, aboutFaqs } from '../data/pageSections'
import { useSeo } from '../lib/useSeo'
import PageHero from '../components/PageHero.vue'
import StatsBar from '../components/StatsBar.vue'
import ImageBox from '../components/ImageBox.vue'
import FaqList from '../components/FaqList.vue'
import CtaBand from '../components/CtaBand.vue'
import Icon from '../components/Icon.vue'

const crumbs = [{ name: 'Home', path: '/' }, { name: 'About', path: '/about/' }]
useSeo({
  title: 'About Groomex International | Pet Grooming & Barber Tools',
  description: 'Discover Groomex International in Sialkot, Pakistan: 122 pet grooming and barber tools across 13 ranges plus 16 sets for salons and wholesale buyers.',
  path: '/about/',
  breadcrumbs: crumbs
})

const heroTiles = ['GX-001', 'GX-010', 'BX-001', 'GX-020', 'BS-01', 'GS-08'].map(productByCode)
const rangePillars = [
  { icon: 'scissors', title: 'Pet Cutting Scissors', text: 'Straight, curved, thinning, chunker, blending, round tip, bent and left-handed shears.' },
  { icon: 'brush', title: 'Brushes, Combs & Deshedding', text: 'Slicker brushes, pin brushes, bristle brushes, undercoat rakes and stainless steel combs.' },
  { icon: 'sparkles', title: 'Nail Care & Accessories', text: 'Nail clippers, grinders, files, ear care tools and everyday salon hygiene items.' },
  { icon: 'zap', title: 'Barber Scissors & Clippers', text: 'Hair-cutting scissors, thinning shears, straight razors, clippers and trimmers.' },
  { icon: 'shield', title: 'Shaving & Beard Care', text: 'Shaving brushes, beard combs, shaping tools and personal grooming essentials.' },
  { icon: 'gift', title: 'Salon Equipment & Sets', text: 'Grooming tables, dryers and 16 ready-made pet and barber starter sets.' }
]
const whoWeServe = [
  'Professional pet groomers and grooming salons',
  'Barbershops and professional hairdressers',
  'Pet shops and beauty supply retailers',
  'Importers, distributors and wholesale buyers',
  'Online stores and private-label brands'
]
const processSteps = [
  { num: 'Step 01', title: 'Choose by product code', text: 'Every tool carries a GX or BX code and every set carries a GS or BS code for clear, exact quotations.' },
  { num: 'Step 02', title: 'Confirm specs & branding', text: 'Review product details, quantities and any private-label logo or packaging requirements before confirming.' },
  { num: 'Step 03', title: 'Prepare & pack for dispatch', text: 'Orders are prepared according to agreed specifications and checked before packing and shipment.' }
]
</script>

<template>
  <PageHero
    :crumbs="crumbs"
    eyebrow="Sialkot, Pakistan"
    title-before="About Groomex "
    title-accent="International"
    lead="Professional pet grooming tools, barber equipment and personal grooming products supplied from Sialkot for salons, retailers, distributors and private-label brands."
  >
    <template #actions>
      <RouterLink class="button button-red" to="/contact/">Request a Quote</RouterLink>
      <a class="button button-wa" :href="waLink('Hello Groomex International, I would like to learn more about your product range.')" target="_blank" rel="noopener">Chat on WhatsApp</a>
    </template>
    <template #aside>
      <ul class="hero-tiles" aria-label="Selected Groomex International products">
        <li v-for="p in heroTiles" :key="p.code">
          <RouterLink :to="p.path" :title="p.name" :aria-label="`${p.name}, ${p.code}`">
            <ImageBox :slug="p.slug" :alt="`${p.name} by Groomex International`" :icon="p.icon" ratio="4 / 3" eager />
          </RouterLink>
        </li>
      </ul>
    </template>
  </PageHero>

  <StatsBar :items="companyStats" label="Groomex International overview" />

  <section class="section band-white" aria-labelledby="who-h">
    <div class="wrap split-in">
      <div class="split-media">
        <div class="split-media-frame">
          <ImageBox slug="salon-starter-kit" alt="Groomex International salon starter kit" icon="gift" ratio="4 / 3" />
        </div>
      </div>
      <div class="split-copy">
        <p class="eyebrow">Who we are</p>
        <h2 id="who-h">One catalogue for the grooming table &amp; barber chair</h2>
        <p class="split-lead">Groomex International is based in Muslim Colony, Pasrur, Sialkot, Punjab, Pakistan — serving buyers looking for dependable grooming products across retail, salon and wholesale orders.</p>
        <p>Our catalogue brings together 122 products across 13 ranges, plus 16 ready-made sets designed for professional use, retail display and salon requirements.</p>
        <ul class="checks">
          <li v-for="item in whoWeServe" :key="item"><Icon name="check" :size="16" /> <span>{{ item }}</span></li>
        </ul>
        <div class="split-actions">
          <RouterLink class="button button-red" to="/products/">Explore our products</RouterLink>
          <RouterLink class="button button-line" to="/wholesale/">Wholesale enquiries</RouterLink>
        </div>
      </div>
    </div>
  </section>

  <section class="feature-band" aria-labelledby="range-h">
    <div class="wrap">
      <div class="band-head">
        <div>
          <p class="eyebrow">Our product range</p>
          <h2 id="range-h">Pet grooming tools &amp; barber equipment</h2>
          <p class="band-intro">122 products in 13 ranges plus 16 complete sets, organized by clear product codes.</p>
        </div>
        <RouterLink class="button button-red" to="/products/">Browse all products</RouterLink>
      </div>
      <ul class="feature-grid">
        <li v-for="p in rangePillars" :key="p.title">
          <span class="feat-icon"><Icon :name="p.icon" :size="22" /></span>
          <h3>{{ p.title }}</h3>
          <p>{{ p.text }}</p>
        </li>
      </ul>
      <div class="process-strip">
        <article v-for="st in processSteps" :key="st.num" class="process-card">
          <span class="process-num">{{ st.num }}</span>
          <h3>{{ st.title }}</h3>
          <p>{{ st.text }}</p>
        </article>
      </div>
    </div>
  </section>

  <section class="section band-paper" aria-labelledby="pl-about-h">
    <div class="wrap split-in rev">
      <div class="split-media">
        <div class="split-media-frame">
          <ImageBox slug="professional-scissor-set" alt="Professional grooming scissor set for private label enquiries" icon="scissors" ratio="4 / 3" />
        </div>
      </div>
      <div class="split-copy">
        <p class="eyebrow">Private label &amp; custom branding</p>
        <h2 id="pl-about-h">Build your own grooming brand with us</h2>
        <p class="split-lead">Looking to launch a new grooming brand or expand an existing line? We welcome private-label enquiries for custom branding, product combinations and packaging requirements.</p>
        <ul class="checks">
          <li><Icon name="check" :size="16" /> <span>Logo and brand identification on selected products</span></li>
          <li><Icon name="check" :size="16" /> <span>Branded packaging and presentation boxes</span></li>
          <li><Icon name="check" :size="16" /> <span>Custom product combinations and starter kits</span></li>
          <li><Icon name="check" :size="16" /> <span>Pet grooming and barber tools from one supplier</span></li>
        </ul>
        <div class="split-actions">
          <RouterLink class="button button-red" to="/private-label/">Private label services</RouterLink>
          <a v-if="site.catalogue.file" class="button button-line" :href="site.catalogue.file" download><Icon name="download" :size="16" /> Catalogue PDF</a>
        </div>
      </div>
    </div>
  </section>

  <section class="section band-tint" aria-labelledby="supply-h">
    <div class="wrap">
      <header class="left-head">
        <p class="eyebrow">Explore Groomex</p>
        <h2 id="supply-h">What we supply &amp; helpful links</h2>
        <p>Jump straight to the product categories or sourcing guides relevant to your business.</p>
      </header>
      <div class="link-hub">
        <article class="hub-card">
          <h3>Pet Grooming Tools</h3>
          <p>Everyday tools and equipment for grooming salons, pet shops and mobile groomers.</p>
          <ul class="chips">
            <li><RouterLink to="/products/cutting-scissors/">Scissors</RouterLink></li>
            <li><RouterLink to="/products/brushes-deshedding/">Brushes</RouterLink></li>
            <li><RouterLink to="/products/grooming-combs/">Combs</RouterLink></li>
            <li><RouterLink to="/products/nail-care/">Nail Care</RouterLink></li>
            <li><RouterLink to="/products/clippers-trimmers/">Clippers</RouterLink></li>
            <li><RouterLink to="/products/gift-combo-sets/">Combo Sets</RouterLink></li>
          </ul>
        </article>
        <article class="hub-card">
          <h3>Barber &amp; Personal Care</h3>
          <p>Professional hair-cutting tools, razors, clippers, beard care and barber kits.</p>
          <ul class="chips">
            <li><RouterLink to="/products/barber-scissors-razors-clippers/">Scissors &amp; Razors</RouterLink></li>
            <li><RouterLink to="/products/barber-brushes-combs-styling/">Styling Tools</RouterLink></li>
            <li><RouterLink to="/products/shaving-beard-care/">Beard Care</RouterLink></li>
            <li><RouterLink to="/products/dryers-salon-equipment/">Equipment</RouterLink></li>
            <li><RouterLink to="/products/barber-sets/">Barber Sets</RouterLink></li>
          </ul>
        </article>
        <article class="hub-card">
          <h3>Ordering &amp; Business</h3>
          <p>Clear guidance for retail, salon, wholesale and private-label enquiries.</p>
          <ul class="chips">
            <li><RouterLink to="/how-to-order/">How to Order</RouterLink></li>
            <li><RouterLink to="/wholesale/">Wholesale</RouterLink></li>
            <li><RouterLink to="/private-label/">Private Label</RouterLink></li>
            <li><RouterLink to="/faq/">FAQ</RouterLink></li>
            <li><RouterLink to="/contact/">Request a Quote</RouterLink></li>
          </ul>
        </article>
      </div>
    </div>
  </section>

  <section class="section band-white" aria-labelledby="about-faq-h">
    <div class="wrap faq-split">
      <div class="faq-side">
        <p class="eyebrow">Common questions</p>
        <h2 id="about-faq-h">Questions about our company</h2>
        <p>Quick answers about Groomex International, our Sialkot base, product range and how we work with buyers.</p>
        <div class="split-actions">
          <RouterLink class="button button-line" to="/faq/">View all FAQs</RouterLink>
        </div>
      </div>
      <FaqList :items="aboutFaqs" />
    </div>
  </section>

  <CtaBand title="Looking for professional grooming products?" />
</template>
