// Photos placed in src/assets/images are picked up by file name (see README.txt in that folder).
const files = import.meta.glob('../assets/images/**/*.{webp,jpg,jpeg,png,avif}', { eager: true, query: '?url', import: 'default' })
const byName = {}
for (const [path, url] of Object.entries(files)) byName[path.split('/').pop().replace(/\.[^.]+$/, '')] = url
export const imageFor = slug => byName[slug] || null
