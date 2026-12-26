export const posts = [
  {
    slug: 'how-to-request-a-wholesale-quote',
    title: 'How to request a wholesale quote for grooming tools',
    description: 'What to send a supplier so your wholesale quotation for pet grooming tools is accurate, quick and easy to compare.',
    date: '2026-12-24', readMinutes: 3, related: ['/how-to-order/', '/wholesale/'],
    body: [
      { p: 'A vague enquiry gets a vague price. When you quote exact product codes and quantities, a supplier can answer quickly and you can compare offers fairly.' },
      { h2: 'What to include' },
      { ul: ['The product codes, for example GX-001 for straight scissors or GS-08 for a salon starter kit.', 'The quantity of each product.', 'Any colour, size or packaging preferences.', 'Your destination country or city.', 'The date you need the goods.'] },
      { h2: 'Ask about specifications' },
      { p: 'Product images and set packaging are representative, and actual design, colour, size, material and packaging may vary. Ask for the details that matter to you, and confirm them before you order.' },
      { h2: 'Compare like with like' },
      { p: 'When you receive several quotations, check that each covers the same products, specifications and delivery terms. A lower price can hide a different specification.' }
    ]
  },
  {
    slug: 'choosing-grooming-scissors',
    title: 'Choosing grooming scissors: straight, curved, thinning and more',
    description: 'A plain guide to pet grooming scissors: what straight, curved, thinning, chunker, blending, round tip and bent shears are each best for.',
    date: '2026-12-24', readMinutes: 4, related: ['/products/cutting-scissors/', '/products/gift-combo-sets/professional-scissor-set/'],
    body: [
      { p: 'Most salons use several kinds of scissors, because each one does a different job. Here is what each type is best for.' },
      { h2: 'Cutting shears' },
      { ul: ['Straight scissors: general trimming, outlines and feet.', 'Curved scissors: rounded shapes on the face, legs and rear.', 'Bent scissors: underbody, feet and level toplines, because the angled shank keeps your hand above the coat.', 'Left-handed scissors: a true left-handed build, so the cutting line stays visible.'] },
      { h2: 'Texturing shears' },
      { ul: ['Thinning scissors: lower bulk in thick coats and soften cut lines.', 'Chunker scissors: wide teeth for fast texturing on fluffy and curly coats.', 'Blending scissors: closely spaced teeth that merge clipper lines.'] },
      { h2: 'Safety scissors' },
      { p: 'Round tip scissors have blunt points that lower the risk of poking the skin when a pet moves. They suit work around eyes, ears, paws and sanitary areas.' },
      { h2: 'Starting out?' },
      { p: 'A scissor set brings the main shears together in one case. The Professional Scissor Set (GS-01) pairs straight, curved, thinning and chunker scissors.' }
    ]
  },
  {
    slug: 'choosing-a-brush-for-your-pets-coat',
    title: 'Choosing the right brush for your pet’s coat',
    description: 'Slicker, pin, bristle, undercoat rake or deshedding tool? Match each grooming brush to the coat it works best on.',
    date: '2026-12-24', readMinutes: 3, related: ['/products/brushes-deshedding/', '/products/gift-combo-sets/deshedding-kit/'],
    body: [
      { p: 'The right brush makes grooming faster and more comfortable for the pet. Match the tool to the coat.' },
      { h2: 'By coat type' },
      { ul: ['Curly, medium and long coats: a slicker brush lifts loose hair and works out light tangles.', 'Long, silky coats: a pin brush for daily care with little pulling.', 'Short, smooth coats: a bristle brush for dust and shine.', 'Double-coated breeds: an undercoat rake reaches the soft underfur.', 'Heavy seasonal shedders: a deshedding tool.', 'Matted or tangled fur: a dematting brush, holding the base of the mat to protect the skin.', 'Short coats and bath time: a rubber curry brush.'] },
      { h2: 'Brush gently' },
      { p: 'Use short, light strokes and avoid repeated passes on one spot. If you find skin problems, refer them to a veterinarian.' },
      { h2: 'Buy them together' },
      { p: 'The Deshedding Kit (GS-03) and the Brush & Bath Gift Set (GS-07) bundle several brushes in one order.' }
    ]
  }
]
export const findPost = slug => posts.find(p => p.slug === slug)
