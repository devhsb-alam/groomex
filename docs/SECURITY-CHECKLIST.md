# Security checklist

Static site, so the attack surface is small. There is no server, database or login.

- [x] No `v-html` or raw HTML rendering; all content is escaped by Vue.
- [x] Form validated on the client; honeypot field for basic bot filtering. A form service must also validate and rate-limit on its side.
- [x] `public/_headers`: HSTS, nosniff, frame denial, referrer and permissions policy, Content-Security-Policy. Works on Netlify and Cloudflare Pages. For other hosts, copy the same headers into the server config.
- [x] External links use `rel="noopener"`.
- [x] No secrets in the code. The form endpoint and analytics IDs are public by nature.
- [ ] Serve over HTTPS only and redirect HTTP to HTTPS and non-www to www (or the reverse) at the host.
- [ ] CSP allows inline scripts because the prerenderer writes one inline state script. Tighten with hashes if your host supports it.
- [ ] Run `npm audit` before each release and keep dependencies updated.
- [ ] Turn on spam protection (reCAPTCHA or Turnstile) in your form service.
- [ ] If you enable analytics for EU/UK visitors, add consent first.
