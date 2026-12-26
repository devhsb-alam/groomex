# 03 — Keyword-to-Page Mapping

Each live URL targets one distinct primary search intent to prevent keyword cannibalization.

## Core Pages & Landing Pages
| URL | Page Title Focus | Primary Keyword | Secondary Keywords | Search Intent |
|---|---|---|---|---|
| `/` | Home | `pet grooming tools & barber supplies` | `grooming tools supplier sialkot`, `grooming equipment catalogue 2027` | Commercial / Brand |
| `/products/` | Products Directory | `pet grooming and barber products` | `grooming tools catalogue by code`, `bulk grooming supplies` | Commercial |
| `/about/` | About | `Groomex International Sialkot` | `pet grooming tools supplier pakistan`, `barber equipment supplier sialkot` | Navigational / Trust |
| `/how-to-order/` | How to Order | `how to order grooming tools wholesale` | `order grooming supplies by code`, `request grooming quotation` | Transactional / Support |
| `/private-label/` | Private Label | `private label grooming products` | `custom branded pet grooming tools`, `custom logo barber scissors` | Transactional / B2B |
| `/wholesale/` | Wholesale | `wholesale pet grooming & barber supplies` | `bulk grooming tools exporter`, `grooming tools distributor supply` | Transactional / B2B |
| `/faq/` | FAQ | `grooming tools sourcing FAQ` | `ordering grooming tools questions`, `private label grooming FAQ` | Informational |
| `/contact/` | Contact | `request a quote Groomex International` | `grooming tools WhatsApp inquiry`, `wholesale quote sialkot` | Transactional |
| `/privacy-policy/` | Privacy Policy | `Groomex International privacy policy` | — | Legal |
| `/blog/` | Blog Index | `grooming tools sourcing guides` | `wholesale buying guides pakistan` | Informational |

## Live Division Pages (15 URLs)
| URL | Primary Keyword | Group |
|---|---|---|
| `/products/cutting-scissors/` | `pet grooming scissors` | Pet Grooming |
| `/products/brushes-deshedding/` | `pet grooming brushes and deshedding tools` | Pet Grooming |
| `/products/grooming-combs/` | `pet grooming combs wholesale` | Pet Grooming |
| `/products/nail-care/` | `pet nail clippers and grinders` | Pet Grooming |
| `/products/clippers-trimmers/` | `pet clippers and trimmers` | Pet Grooming |
| `/products/bathing-drying/` | `pet bathing and drying equipment` | Pet Grooming |
| `/products/tables-salon-equipment/` | `pet grooming tables and salon equipment` | Pet Grooming |
| `/products/hygiene-accessories/` | `pet hygiene tools and accessories` | Pet Grooming |
| `/products/gift-combo-sets/` | `pet grooming kits and combo sets` | Pet Grooming |
| `/products/barber-scissors-razors-clippers/` | `barber scissors razors and clippers` | Personal Grooming |
| `/products/barber-brushes-combs-styling/` | `barber brushes combs and styling tools` | Personal Grooming |
| `/products/shaving-beard-care/` | `shaving and beard care tools wholesale` | Personal Grooming |
| `/products/capes-aprons-accessories/` | `barber capes aprons and salon accessories` | Personal Grooming |
| `/products/dryers-salon-equipment/` | `barber dryers and salon equipment` | Personal Grooming |
| `/products/barber-sets/` | `barber and salon starter sets` | Personal Grooming |

## Product & Set Detail Pages (138 URLs)
- Pattern: `/products/{division-slug}/{product-slug}/`
- Primary keyword: `{product name}` (with exact catalogue code `GX-xxx`, `GS-xx`, `BX-xxx`, `BS-xx` included in title, description, H1/badge, and `Product` schema `sku`).
- Secondary modifiers: `{product name} wholesale`, `{product name} supplier`.

## Blog / Informational Guides (6 Live URLs)
| URL | Primary Keyword | Links Down To |
|---|---|---|
| `/blog/how-to-request-a-wholesale-quote/` | `how to request a wholesale quote grooming tools` | `/how-to-order/`, `/wholesale/` |
| `/blog/choosing-grooming-scissors/` | `choosing pet grooming scissors` | `/products/cutting-scissors/`, `GS-01` |
| `/blog/choosing-a-brush-for-your-pets-coat/` | `choosing the right pet grooming brush` | `/products/brushes-deshedding/`, `GS-03` |
| `/blog/different-types-of-hair-cutting-scissors/` | `types of professional hair cutting scissors` | `/products/barber-scissors-razors-clippers/`, `/products/barber-sets/`, `/private-label/` |
| `/blog/how-to-prepare-a-private-label-brief/` | `private label grooming tools brief` | `/private-label/`, `/how-to-order/`, `/products/gift-combo-sets/` |
| `/blog/pet-grooming-salon-equipment-checklist/` | `pet grooming salon equipment checklist` | `/products/tables-salon-equipment/`, `/products/bathing-drying/`, `/products/clippers-trimmers/`, `/wholesale/` |

## Future Unmapped Categories (Do Not Create Until Verified)
`Beauty Instruments`, `Sports Gloves`, `Leather Products`, `Leather Apparel`, `Surgical Instruments` — reserve clean top-level slugs (e.g., `/products/beauty-instruments/`, `/products/sports-gloves/`, `/products/leather-products/`, `/products/leather-apparel/`, `/products/surgical-instruments/`) only once verified product data and imagery exist.
