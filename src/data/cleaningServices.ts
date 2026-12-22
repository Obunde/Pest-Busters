import type { ServiceRecord } from '@/src/types/site';

/**
 * PHASE 1 CLEANING SERVICES
 *
 * --------------------------------------------------------------------------
 * HOW TO ADD PHASE 2 CLEANING SERVICES LATER (Zero layout changes required):
 * 1. Append a new `ServiceRecord` object to `cleaningServices` below with:
 *    - `category: 'cleaning'`
 *    - `phase: 2`
 *    - unique `slug` (e.g. 'office-cleaning', 'post-construction-cleaning')
 *    - `route: '/cleaning/<slug>'`
 * 2. Both `/cleaning/overview` and `/cleaning/[slug]` render directly from
 *    this array using the shared `ServiceDetailLayout` template.
 * --------------------------------------------------------------------------
 */
export const cleaningServices: ServiceRecord[] = [
  {
    slug: 'sofa-cleaning',
    route: '/cleaning/sofa-cleaning',
    category: 'cleaning',
    phase: 1,
    title: 'Sofa Cleaning',
    shortTitle: 'Sofa Cleaning',
    kicker: 'Cleaning services',
    summary:
      'Deep upholstery cleaning that lifts dust, allergens and everyday stains from every cushion.',
    heroDescription:
      'Fabric-safe upholstery extraction that lifts embedded dust, body oils, food spills, and pet dander from sofas, armchairs, and dining seats—with realistic drying times explained upfront.',
    illustration: 'sofa-cleaning',
    startingPriceKes: 'KES 700 / seater',
    startingPriceNote: 'Minimum call-out applies (typically KES 3,500 for Nairobi bookings).',
    durationEstimate: '60 – 120 minutes',
    reEntryGuidance: 'Ready to sit on once dry — typically 3–6 hours depending on fabric & airflow',
    followUpWindow: 'Recommended every 6–12 months for family living rooms',
    signsOrScopeHeading: 'What our sofa cleaning helps address',
    signsOrScope: [
      'Dull, greying armrests, headrests, and seat cushions from daily dust and skin oils.',
      'Everyday tea, coffee, juice, or food marks on fabric and microfiber upholstery.',
      'Trapped pet hair, allergens, and lingering odours inside cushion foam.',
      'Dining chairs, ottomans, and accent armchairs alongside living room suites.',
      'Pre-event freshening or post-move-in deep upholstery restoration.',
    ],
    whatsIncluded: [
      {
        title: 'Fabric inspection & spot testing',
        detail:
          'We check weave, colourfastness, and backing materials so cleaning solutions match your upholstery safely.',
      },
      {
        title: 'Pre-treatment, agitation & extraction',
        detail:
          'Gentle soil breakdown followed by hot-water or low-moisture extraction to rinse out dirt and detergent residue.',
      },
      {
        title: 'Drying setup & honest stain notes',
        detail:
          'Cushions are positioned for faster airflow, and we explain upfront which older permanent dyes may lighten rather than vanish.',
      },
    ],
    prepChecklist: [
      'Clear throw pillows, blankets, and loose items from cushions prior to arrival.',
      'Provide access to a standard power socket and clean running water.',
      'Point out specific spill histories (ink, bleach, pet stains, wine) so we apply targeted spotting.',
      'Plan good ventilation (open windows or fan) during the drying hours afterward.',
    ],
    safetyGuidance: [
      'We use upholstery-grade, low-residue cleaning agents selected for homes with children and pets.',
      'Avoid placing paper, books, or coloured throws on damp cushions to prevent dye transfer.',
      'Wait until cushions feel dry to the touch before full everyday seating.',
      'Leather sofas are assessed individually with conditioner care rather than wet extraction.',
    ],
    pricingBreakdown: [
      { label: 'Single Armchair / Seat', unit: 'Per seater', priceKes: 'KES 700' },
      { label: '3-Seater Sofa', unit: 'Standard fabric', priceKes: 'KES 2,500' },
      { label: '5-Seater Sofa Set', unit: 'Full suite', priceKes: 'KES 3,500' },
      { label: '7-Seater / L-Shape Sectional', unit: 'Full suite', priceKes: 'KES 4,900' },
      {
        label: 'Dining Chairs (Fabric)',
        unit: 'Per chair',
        priceKes: 'KES 400',
        note: 'Discounted when booked with a sofa or carpet clean.',
      },
    ],
    relatedSlugs: ['mattress-cleaning', 'carpet-cleaning', 'bed-bug-control'],
    faqs: [
      {
        id: 'sf-1',
        question: 'How long will my sofa take to dry?',
        answer:
          'Most standard fabric sofas dry within 3 to 6 hours with open windows or a standing fan. Heavier velvet or dense cushions in cooler weather can take slightly longer.',
        category: 'cleaning',
      },
      {
        id: 'sf-2',
        question: 'Can you guarantee removal of every old stain?',
        answer:
          'We lift the majority of everyday food, dirt, and drink marks. Some permanent dyes, ink, rust, or bleach marks alter the fabric fibre itself and can only be reduced—we tell you honestly during inspection.',
        category: 'cleaning',
      },
      {
        id: 'sf-3',
        question: 'Do you clean sofas inside offices and waiting areas?',
        answer:
          'Yes. Commercial upholstery cleaning is scheduled after hours or on weekends so seating is dry before staff and visitors arrive.',
        category: 'commercial',
      },
    ],
  },
  {
    slug: 'mattress-cleaning',
    route: '/cleaning/mattress-cleaning',
    category: 'cleaning',
    phase: 1,
    title: 'Mattress Cleaning',
    shortTitle: 'Mattress Cleaning',
    kicker: 'Cleaning services',
    summary:
      'Deep cleaning that refreshes mattresses and removes everyday dust, odours and stains.',
    heroDescription:
      'Hygienic deep extraction for single, queen, and king mattresses—removing dust mites, sweat build-up, light odours, and everyday spills without over-wetting the core.',
    illustration: 'mattress-cleaning',
    startingPriceKes: 'KES 2,000',
    startingPriceNote: 'Guide price per single mattress; double-sided cleaning priced transparently.',
    durationEstimate: '45 – 75 minutes per mattress',
    reEntryGuidance: 'Ready for bed linen once fully dry — typically 4–6 hours with ventilation',
    followUpWindow: 'Recommended every 6 months (or after bed bug treatment recovery)',
    signsOrScopeHeading: 'Why households book mattress cleaning',
    signsOrScope: [
      'Yellowing sweat patches, spilled drinks, or child bed-wetting odours.',
      'Morning sneezing or dust sensitivity triggered by accumulated allergens.',
      'Refreshing a guest-room mattress or newly leased furnished apartment.',
      'Deep hygienic clean scheduled after completing a bed bug treatment plan.',
      'Removing stale odours without harsh perfume masking.',
    ],
    whatsIncluded: [
      {
        title: 'Surface inspection & vacuuming',
        detail:
          'High-suction dry extraction removes loose hair, dead skin flakes, and surface dust from seams and tufting.',
      },
      {
        title: 'Stain treatment & low-moisture extraction',
        detail:
          'Targeted enzyme/cleaning rinse lifts organic marks and odours while protecting inner foam and springs.',
      },
      {
        title: 'Fresh finish & airing guidance',
        detail:
          'We extract maximum moisture and advise on cross-ventilation so you can dress the bed safely that evening.',
      },
    ],
    prepChecklist: [
      'Remove all sheets, mattress protectors, duvets, and pillows before our arrival.',
      'Ensure windows in the bedroom can open freely for drying airflow.',
      'Let us know if the mattress is memory foam, pillow-top, or double-sided.',
      'Keep pets off the bare mattress until it is completely dry.',
    ],
    safetyGuidance: [
      'Cleaning solutions are chosen to leave minimal residue suitable for sleeping surfaces.',
      'Never cover a damp mattress with a waterproof protector or sheets—wait until 100% dry to avoid mildew.',
      'For best morning-to-evening drying, book mattress cleaning in the first half of the day.',
      'Note that deep cleaning refreshes hygiene; active bed bug infestations require pest control first.',
    ],
    pricingBreakdown: [
      { label: 'Single / 3x6 Mattress', unit: 'Top & sides', priceKes: 'KES 2,000' },
      { label: 'Double / 4x6 Mattress', unit: 'Top & sides', priceKes: 'KES 2,500' },
      { label: 'Queen / 5x6 Mattress', unit: 'Top & sides', priceKes: 'KES 3,000' },
      { label: 'King / 6x6 Mattress', unit: 'Top & sides', priceKes: 'KES 3,500' },
      {
        label: 'Reverse Side Add-On',
        unit: 'Per mattress',
        priceKes: 'KES 1,000',
        note: 'Applies to flippable mattresses cleaned on both faces.',
      },
    ],
    relatedSlugs: ['bed-bug-control', 'sofa-cleaning', 'carpet-cleaning'],
    faqs: [
      {
        id: 'mt-1',
        question: 'Can we sleep on the mattress the same night?',
        answer:
          'Yes—when booked in the morning with good airflow, mattresses generally dry within 4 to 6 hours so sheets can go back on before bedtime.',
        category: 'cleaning',
      },
      {
        id: 'mt-2',
        question: 'Does mattress cleaning remove bed bugs?',
        answer:
          'Deep cleaning removes dust, stains, and debris, and is a helpful step alongside bed bug care, but it does not replace targeted insecticidal treatment for live bed bugs hidden inside frames and seams.',
        category: 'pest-control',
      },
      {
        id: 'mt-3',
        question: 'Will yellowing urine or sweat stains disappear completely?',
        answer:
          'Fresh stains and odours improve dramatically. Older set-in yellowing often fades substantially after enzyme treatment, though some pigment changes may remain faintly visible even when fully sanitised.',
        category: 'cleaning',
      },
    ],
  },
  {
    slug: 'carpet-cleaning',
    route: '/cleaning/carpet-cleaning',
    category: 'cleaning',
    phase: 1,
    title: 'Carpet Cleaning',
    shortTitle: 'Carpet Cleaning',
    kicker: 'Cleaning services',
    summary:
      'Professional carpet cleaning for homes and offices, with drying times explained upfront.',
    heroDescription:
      'Deep extraction cleaning for area rugs, wool and synthetic carpets, stairs, and office carpeting—restoring pile freshness, lifting tracked-in soil, and keeping disruption low.',
    illustration: 'carpet-cleaning',
    startingPriceKes: 'KES 1,500',
    startingPriceNote: 'Guide price per small area rug; fitted carpets quoted per room or sq. metre.',
    durationEstimate: '45 – 120 minutes',
    reEntryGuidance: 'Light foot traffic in socks once damp; full dry in 4–8 hours',
    followUpWindow: 'Every 6–12 months for homes; quarterly for high-traffic offices',
    signsOrScopeHeading: 'Carpets and rugs we care for',
    signsOrScope: [
      'Living room area rugs (synthetic, shag, woven, and selected wool blends).',
      'Wall-to-wall bedroom, hallway, and staircase carpeting.',
      'High-traffic office walkways and reception floor mats.',
      'Tracked-in Nairobi red dust, muddy footprints, and food or drink marks.',
      'Stale smells from damp weather or household pets.',
    ],
    whatsIncluded: [
      {
        title: 'Pile assessment & dry soil lifting',
        detail:
          'We inspect fibre type and backing, then remove loose grit that wears down fibres during wet cleaning.',
      },
      {
        title: 'Pre-spray, agitation & rinse extraction',
        detail:
          'Even shampooing and controlled extraction rinse out dirt while leaving fibres soft rather than sticky.',
      },
      {
        title: 'Edge detailing & drying tips',
        detail:
          'High-traffic lanes get extra attention, and we advise on airflow so rugs dry evenly without curling.',
      },
    ],
    prepChecklist: [
      'Pick up shoes, cables, floor lamps, and small lightweight items from the carpet surface.',
      'Let us know if heavier furniture should stay in place so we clean neatly around legs.',
      'Ensure access to electrical power and clean water.',
      'Arrange a light-traffic window for the room while drying finishes.',
    ],
    safetyGuidance: [
      'Use clean indoor footwear or avoid walking across damp carpets directly from dusty hallways.',
      'Keep furniture legs with untreated wood or metal off damp fibres (or use protective pads we provide).',
      'Allow full drying before rolling or storing any cleaned area rug.',
      'Products used are low-residue and suited to family rooms once dry.',
    ],
    pricingBreakdown: [
      { label: 'Small Area Rug (up to 4×6 ft)', unit: 'Per rug', priceKes: 'KES 1,500' },
      { label: 'Medium Area Rug (5×8 ft)', unit: 'Per rug', priceKes: 'KES 2,200' },
      { label: 'Large Area Rug (6×9 ft / 8×10 ft)', unit: 'Per rug', priceKes: 'KES 3,000' },
      { label: 'Wall-to-Wall Room Carpet', unit: 'Per room', priceKes: 'From KES 3,500' },
      {
        label: 'Office Fitted Carpet',
        unit: 'Per sq. metre',
        priceKes: 'From KES 120 / sqm',
        note: 'Volume pricing quoted after floor measurement.',
      },
    ],
    relatedSlugs: ['sofa-cleaning', 'mattress-cleaning', 'residential-fumigation'],
    faqs: [
      {
        id: 'cp-1',
        question: 'Do you clean carpets on-site or take them away?',
        answer:
          'Most Phase 1 carpet and rug cleaning is done conveniently on-site at your home or office, avoiding transport delays. Let us know if you have a delicate rug needing special drying advice.',
        category: 'cleaning',
      },
      {
        id: 'cp-2',
        question: 'How do you handle heavy furniture on fitted carpets?',
        answer:
          'We clean thoroughly around heavy beds and wardrobes, and carefully lift light side tables or chairs when safe to do so. Tell us during booking if a room will be empty.',
        category: 'booking',
      },
      {
        id: 'cp-3',
        question: 'How long until we can walk on the carpet again?',
        answer:
          'Typical drying takes 4 to 8 hours depending on pile thickness and ventilation. High-pile shag rugs take longer than short-pile office carpets.',
        category: 'cleaning',
      },
    ],
    phaseTwoNote:
      'Phase 2 expansion roadmap: dedicated Commercial Office Cleaning and Post-Construction Cleaning packages can be appended directly to this data file and rendered using the exact same layout.',
  },
];

export function getCleaningServiceBySlug(slug: string): ServiceRecord | undefined {
  return cleaningServices.find((service) => service.slug === slug);
}

export const cleaningOverviewContent = {
  kicker: 'Cleaning services',
  title: 'Deep cleaning for healthier, fresher living spaces',
  description:
    'Our Phase 1 cleaning line focuses on the soft surfaces that collect the most dust, stains, and allergens: sofas, mattresses, and carpets. Every booking includes honest drying-time guidance upfront.',
  highlights: [
    {
      title: 'Fabric-safe extraction',
      detail: 'Solutions matched to upholstery, foam cores, and rug pile rather than one harsh chemical.',
    },
    {
      title: 'Low-residue rinsing',
      detail: 'Clean water extraction removes soap build-up so fabrics do not attract dirt rapidly afterward.',
    },
    {
      title: 'Clear drying windows',
      detail: 'We explain realistic airing times for Nairobi weather so you can plan your day easily.',
    },
  ],
  phaseTwoExpansion:
    'Coming in Phase 2: Dedicated Office Cleaning and Post-Construction Cleaning services will join this hub without changing the page layout.',
};
