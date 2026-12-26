# SEO strategy and keyword map (pet grooming)

Keywords are working hypotheses built from the catalogue's own product names. No search-volume tool was available, so validate them in Google Search Console after launch and in Google Keyword Planner before writing more pages. Nothing here guarantees rankings.

## Structure
One page per range, one page per product (78), plus info pages and three guides. Each page targets one primary phrase, so pages do not compete with each other.

## Keyword map
| Page | Primary keyword | Secondary / long-tail |
|---|---|---|
| / | pet grooming tools supplier | professional pet grooming equipment, pet grooming supplies pakistan |
| /products/ | pet grooming products | pet grooming tools wholesale |
| /products/cutting-scissors/ | pet grooming scissors | thinning scissors for dogs, curved grooming scissors, left-handed grooming scissors |
| /products/brushes-deshedding/ | pet grooming brushes | slicker brush for dogs, deshedding tool, undercoat rake |
| /products/grooming-combs/ | pet grooming combs | flea comb, greyhound comb, dematting comb |
| /products/nail-care/ | pet nail clippers | dog nail grinder, styptic powder |
| /products/clippers-trimmers/ | pet clippers | cordless dog clippers, pet paw trimmer, clipper blades |
| /products/bathing-drying/ | pet bathing equipment | high velocity dryer for dogs, pet bathing tub |
| /products/tables-salon-equipment/ | grooming table | hydraulic grooming table, electric grooming table, grooming arm |
| /products/hygiene-accessories/ | pet hygiene tools | ear cleaning for dogs, tick removal tool, grooming apron |
| /products/gift-combo-sets/ | pet grooming kit | puppy starter kit, salon starter kit, cat grooming kit |
| Product pages | "[product name]" + code | "[product] wholesale", "buy [product]" |
| /wholesale/, /private-label/ | wholesale pet grooming supplies | bulk pet grooming tools, custom branded grooming kit |
| Guides (3) | how to request a wholesale quote; choosing grooming scissors; choosing a brush for your pet's coat | informational, linking down to ranges |

## On-page standards (checked by `npm run audit`)
Unique title and description, one H1, canonical, Open Graph, valid JSON-LD, image alt text and dimensions, no broken internal links, sitemap, robots and 404. All 100 pages pass.

## Structured data
Organization (with the Pasrur, Sialkot address), WebSite, BreadcrumbList, CollectionPage, ItemList, Product with SKU (no price, no reviews), Service, Article, Blog, ContactPage. Not used on purpose: FAQPage (Google limits the rich result to government and health sites), AggregateRating and Review (no real reviews yet), LocalBusiness (add only if you serve customers at the address and can publish opening hours).

## Content plan
Write only what answers a buyer's question and links down to a range: grooming scissors for beginners; how to start a pet grooming salon (equipment checklist); cat grooming essentials; what to put in a mobile groomer's kit; how to care for and oil clipper blades. Add real photos of your own products and workshop when you have them: original photos help search and trust.

## Off-page plan
- Create a LinkedIn company page and a Google Business Profile only if customers can visit or call at the address.
- List the business in genuine trade directories for Pakistan exporters and in pet-industry supplier directories in your target countries.
- Offer your guides to relevant pet-care and grooming publications and communities. Pitch useful content, not paid links.
- Collect real, permitted customer feedback and add it to `src/data/testimonials.js`.
- Never buy links, use link networks or write fake reviews.

## Measurement
Add verification codes in `src/data/site.js`, submit `sitemap.xml` in Search Console and Bing Webmaster Tools, then add GA4 or GTM. The site already fires `generate_lead` (form) and `whatsapp_click` events. Add a consent banner before enabling analytics for EU or UK visitors. None of these services is connected until you add IDs and verify them.
