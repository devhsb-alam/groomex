<script setup>
import { reactive, ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { site } from '../data/site'
import { divisions, allProducts } from '../data/divisions'
import { track } from '../lib/analytics'
import Icon from './Icon.vue'

const props = defineProps({ product: { type: String, default: '' } })
const route = useRoute()
const f = reactive({ name: '', company: '', email: '', country: '', product: props.product, quantity: '', message: '', website: '' })
const errors = reactive({ name: '', email: '', country: '', message: '' })
const status = ref('idle') // idle | sending | sent | error | prepared
const prepared = ref(null)
const copied = ref('')

onMounted(() => {
  const slug = route.query.product
  const match = slug && allProducts.find(p => p.slug === slug)
  if (match) f.product = `${match.code} ${match.name}`
})

function validate() {
  errors.name = f.name.trim() ? '' : 'Enter your name.'
  errors.email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim()) ? '' : 'Enter a valid email address.'
  errors.country = f.country.trim() ? '' : 'Enter your country.'
  errors.message = f.message.trim().length >= 10 ? '' : 'Tell us a little about what you need (at least 10 characters).'
  return !Object.values(errors).some(Boolean)
}
function summary() {
  const v = k => (f[k] || '').toString().trim() || '-'
  const subject = `Groomex International enquiry: ${f.product || 'General enquiry'}`
  const body = ['Name', 'Company', 'Email', 'Country', 'Product', 'Quantity', 'Message']
    .map(l => `${l}: ${v(l.toLowerCase())}`).join('\n')
  return { subject, body }
}
async function submit() {
  if (f.website) return // honeypot field, humans leave it empty
  if (!validate()) {
    document.querySelector('[aria-invalid="true"]')?.focus()
    return
  }
  const { subject, body } = summary()
  if (site.formEndpoint) {
    status.value = 'sending'
    try {
      const res = await fetch(site.formEndpoint, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name: f.name, company: f.company, email: f.email, country: f.country, product: f.product, quantity: f.quantity, message: f.message, _subject: subject })
      })
      if (!res.ok) throw new Error('bad status')
      status.value = 'sent'
      track('generate_lead', { form: 'quote', product: f.product })
    } catch {
      status.value = 'error'
    }
    return
  }
  prepared.value = {
    text: `${site.contact.email ? `To: ${site.contact.email}\n` : ''}Subject: ${subject}\n\n${body}`,
    href: site.contact.email ? `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}` : ''
  }
  status.value = 'prepared'
  track('generate_lead', { form: 'quote_prepared', product: f.product })
}
async function copyText() {
  try { await navigator.clipboard.writeText(prepared.value.text); copied.value = 'Copied.' }
  catch { copied.value = 'Select the text above and copy it.' }
}
</script>
<template>
  <form class="quote-form" novalidate @submit.prevent="submit" @input="status === 'prepared' && (status = 'idle')">
    <h2>Send an enquiry</h2>
    <div class="form-row">
      <div class="field"><label for="q-name">Your name</label>
        <input id="q-name" v-model="f.name" name="name" autocomplete="name" :aria-invalid="!!errors.name" aria-describedby="q-name-e">
        <p id="q-name-e" class="err" v-if="errors.name">{{ errors.name }}</p></div>
      <div class="field"><label for="q-company">Company <span class="opt">(optional)</span></label>
        <input id="q-company" v-model="f.company" name="company" autocomplete="organization"></div>
    </div>
    <div class="form-row">
      <div class="field"><label for="q-email">Business email</label>
        <input id="q-email" v-model="f.email" name="email" type="email" autocomplete="email" :aria-invalid="!!errors.email" aria-describedby="q-email-e">
        <p id="q-email-e" class="err" v-if="errors.email">{{ errors.email }}</p></div>
      <div class="field"><label for="q-country">Country</label>
        <input id="q-country" v-model="f.country" name="country" autocomplete="country-name" :aria-invalid="!!errors.country" aria-describedby="q-country-e">
        <p id="q-country-e" class="err" v-if="errors.country">{{ errors.country }}</p></div>
    </div>
    <div class="form-row">
      <div class="field"><label for="q-product">Product of interest</label>
        <select id="q-product" v-model="f.product" name="product">
          <option value="">Select a product</option>
          <optgroup v-for="d in divisions" :key="d.slug" :label="d.name">
            <option v-for="p in d.products" :key="p.slug" :value="`${p.code} ${p.name}`">{{ p.code }} {{ p.name }}</option>
          </optgroup>
          <option value="Multiple products">Multiple products</option>
        </select></div>
      <div class="field"><label for="q-qty">Estimated quantity</label>
        <input id="q-qty" v-model="f.quantity" name="quantity" placeholder="e.g. 500 pieces, or please advise"></div>
    </div>
    <div class="field"><label for="q-msg">Your requirements</label>
      <textarea id="q-msg" v-model="f.message" name="message" rows="5" placeholder="Product codes, quantities, specifications, delivery needs..." :aria-invalid="!!errors.message" aria-describedby="q-msg-e"></textarea>
      <p id="q-msg-e" class="err" v-if="errors.message">{{ errors.message }}</p></div>
    <div class="hp" aria-hidden="true"><label>Leave this empty<input v-model="f.website" tabindex="-1" autocomplete="off"></label></div>
    <button class="button button-lime submit" type="submit" :disabled="status === 'sending'">{{ status === 'sending' ? 'Sending...' : 'Send your enquiry' }} <Icon name="up" :size="16" /></button>

    <p v-if="status === 'sent'" class="ok" role="status">Thank you. Your enquiry has been sent and we will reply by email.</p>
    <p v-if="status === 'error'" class="err-box" role="alert">Your enquiry could not be sent. Check your connection and try again{{ site.contact.email ? `, or email us at ${site.contact.email}` : '' }}.</p>
    <div v-if="status === 'prepared'" class="prepared" role="status">
      <p>Your enquiry is ready but has not been sent. {{ prepared.href ? 'Open it in your email app, or copy it.' : 'Copy it and send it to us.' }}</p>
      <pre>{{ prepared.text }}</pre>
      <div class="prepared-actions">
        <a v-if="prepared.href" class="button button-dark" :href="prepared.href">Open email app</a>
        <button type="button" class="button button-line" @click="copyText">Copy text <Icon name="copy" :size="16" /></button>
        <span>{{ copied }}</span>
      </div>
    </div>
  </form>
</template>
