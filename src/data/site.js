export const site = {
  name: 'Groomex International',
  shortName: 'Groomex',
  tagline: 'Pet grooming and barber tools & equipment',
  // Your live domain, no trailing slash. Used for canonical URLs, sitemap and structured data.
  url: 'https://www.your-domain.com',
  description:
    'Groomex International supplies pet grooming and barber tools and equipment from Sialkot, Pakistan: scissors, brushes, combs, clippers, nail care, bathing and drying, salon tables, hygiene tools and grooming kits.',
  contact: {
    email: '',                       // add your business email when you have one
    phone: '',
    whatsapp: '923328347560',        // digits only, country code first
    whatsappDisplay: '+92 332 8347560',
    address: 'Muslim Colony, Pasrur, Sialkot, Punjab, Pakistan',
    street: 'Muslim Colony', city: 'Pasrur', region: 'Punjab', country: 'PK'
  },
  catalogue: { file: '/Groomex-International-Catalogue-2027.pdf', label: 'Product Catalogue 2027' },
  formEndpoint: '',
  social: { linkedin: '', facebook: '', instagram: '' },
  analytics: { ga4: '', gtm: '', clarity: '' },
  verification: { google: '', bing: '' }
}
export const isPlaceholderUrl = site.url.includes('your-domain.com')
export const waLink = (text = '') =>
  `https://wa.me/${site.contact.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`
