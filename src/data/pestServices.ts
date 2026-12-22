import type { ServiceRecord } from '@/src/types/site';

/**
 * PHASE 1 PEST CONTROL & FUMIGATION SERVICES
 *
 * --------------------------------------------------------------------------
 * HOW TO ADD PHASE 2 SERVICES LATER (Zero layout changes required):
 * 1. Append a new `ServiceRecord` object to `pestServices` below with:
 *    - `category: 'pest-control'`
 *    - `phase: 2`
 *    - unique `slug` (e.g. 'termite-control', 'rodent-control',
 *      'ants-fleas-spiders', 'specialised-removals', 'commercial-contracts')
 *    - `route: '/pest-control/<slug>'`
 * 2. Because `/pest-control/[slug]` renders dynamically from `ServiceDetailLayout`,
 *    and the navigation/hubs read directly from this array, the new page,
 *    service card, breadcrumb, and static path are generated automatically.
 * --------------------------------------------------------------------------
 */
export const pestServices: ServiceRecord[] = [
  {
    slug: 'bed-bug-control',
    route: '/pest-control/bed-bug-control',
    category: 'pest-control',
    phase: 1,
    title: 'Bed Bug Control',
    shortTitle: 'Bed Bug Control',
    kicker: 'Pest control',
    summary:
      'Inspection-led treatment for mattresses, bed frames and furniture, with follow-up checks.',
    heroDescription:
      'Thorough inspection and targeted treatment of sleeping areas, seams, bed frames, skirting boards, and upholstered crevices to eliminate bed bugs at every life stage.',
    illustration: 'bed-bug-control',
    startingPriceKes: 'KES 4,500',
    startingPriceNote: 'Guide price per single room / bedsitter; confirmed after assessment.',
    durationEstimate: '90 – 150 minutes',
    reEntryGuidance: 'Typically 3–4 hours after ventilation (confirmed on-site)',
    followUpWindow: 'Follow-up check advised at 14 days for active infestations',
    signsOrScopeHeading: 'Common signs you may need bed bug treatment',
    signsOrScope: [
      'Small reddish-brown clusters of bites appearing in lines after sleeping.',
      'Tiny dark ink-like spots or shed skins along mattress piping and headboard joints.',
      'Live flat, oval insects tucked inside bed frame screws, curtain pleats, or sofa seams.',
      'A faint sweet, musty odour inside heavily affected bedrooms.',
      'Recurrence after DIY sprays that push bugs deeper into neighbouring furniture.',
    ],
    whatsIncluded: [
      {
        title: 'Room-by-room seam inspection',
        detail:
          'We check mattresses, box springs, wooden joinery, curtain hems, sockets, and nearby seating to map every harborage point.',
      },
      {
        title: 'Targeted residual treatment',
        detail:
          'Precision crack-and-crevice application using label-approved formulations suited to indoor sleeping spaces.',
      },
      {
        title: 'Follow-up guidance and check-in',
        detail:
          'Clear instructions on laundering and monitoring, plus a scheduled second-stage review where egg hatch is a risk.',
      },
    ],
    prepChecklist: [
      'Strip all bed sheets, pillowcases, and duvets and wash on high heat (or seal in bags until washed).',
      'Clear items from under the bed and pull beds slightly away from the wall where possible.',
      'Empty bedside drawers and keep personal clothing sealed in luggage or clean plastic bags.',
      'Vacuum carpets and bed frames lightly before technicians arrive, sealing and disposing of the bag.',
    ],
    safetyGuidance: [
      'Keep children, pets, and pregnant or sensitive occupants out of treated rooms during application and airing out.',
      'Open windows for cross-ventilation once the technician confirms the drying period is complete.',
      'Avoid wiping or mopping treated skirting edges and bed frame joints for at least 7 days.',
      'Only return freshly laundered linens to the bed once surfaces feel completely dry.',
    ],
    pricingBreakdown: [
      { label: 'Single Bedroom / Bedsitter', unit: 'Per visit', priceKes: 'KES 4,500' },
      { label: '1-Bedroom Apartment', unit: 'Full unit', priceKes: 'KES 6,500' },
      { label: '2-Bedroom Apartment', unit: 'Full unit', priceKes: 'KES 8,500' },
      { label: '3-Bedroom House / Maisonette', unit: 'Full unit', priceKes: 'KES 11,500' },
      {
        label: 'Follow-Up Verification Visit',
        unit: 'If scheduled',
        priceKes: 'From KES 2,500',
        note: 'Discounted for properties under an active two-visit plan.',
      },
    ],
    relatedSlugs: ['mattress-cleaning', 'residential-fumigation', 'sofa-cleaning'],
    faqs: [
      {
        id: 'bb-1',
        question: 'Do I need to throw away my mattress or bed frame?',
        answer:
          'Usually no. In most residential cases, targeted inspection and treatment of seams and joints resolves the infestation without discarding furniture. We will advise honestly if a heavily damaged item should be replaced.',
        category: 'pest-control',
      },
      {
        id: 'bb-2',
        question: 'Why is a 14-day follow-up often recommended for bed bugs?',
        answer:
          'Bed bug eggs are harder to penetrate than adults and hatch roughly 7 to 14 days after the first visit. A scheduled check ensures newly hatched nymphs are eliminated before they mature.',
        category: 'pest-control',
      },
      {
        id: 'bb-3',
        question: 'How soon can we sleep in the bedroom again?',
        answer:
          'Plan to stay out of the treated room for 3 to 4 hours while surfaces dry and ventilate. Your technician confirms exact re-entry timing before leaving.',
        category: 'safety',
      },
    ],
  },
  {
    slug: 'cockroach-control',
    route: '/pest-control/cockroach-control',
    category: 'pest-control',
    phase: 1,
    title: 'Cockroach Control',
    shortTitle: 'Cockroach Control',
    kicker: 'Pest control',
    summary:
      'Targeted treatment of kitchens, storage areas and the hidden spots where roaches shelter.',
    heroDescription:
      'Low-disruption gel baiting and crevice treatment designed for kitchens, pantries, drains, and commercial prep areas—targeting nesting sites rather than scattering insects.',
    illustration: 'cockroach-control',
    startingPriceKes: 'KES 3,500',
    startingPriceNote: 'Guide price for bedsitter / studio; final quote depends on kitchen layout.',
    durationEstimate: '45 – 90 minutes',
    reEntryGuidance: 'Minimal downtime for gel baiting; 2–3 hours if spray barrier is applied',
    followUpWindow: 'Routine 30–90 day review optional for high-density apartments or cafes',
    signsOrScopeHeading: 'Where we inspect and treat',
    signsOrScope: [
      'Kitchen cabinet hinges, under-sink plumbing gaps, and behind refrigerators or cookers.',
      'Warm motor housings on microwaves, water dispensers, and coffee machines.',
      'Bathroom floor traps, pipe chases, and damp utility room corners.',
      'Pantry shelving, cardboard storage boxes, and refuse bin enclosures.',
      'Night-time sightings of fast-moving small German roaches or larger drain roaches.',
    ],
    whatsIncluded: [
      {
        title: 'Harborage and moisture survey',
        detail:
          'We locate grease pockets, leaking pipe gaps, and warm appliance voids that sustain cockroach colonies.',
      },
      {
        title: 'Precision gel baiting & residual control',
        detail:
          'Odourless professional gel baits placed safely out of reach inside hinges and crevices, paired with targeted perimeter barrier only where needed.',
      },
      {
        title: 'Sanitation & proofing checklist',
        detail:
          'Straightforward recommendations on food sealing, drain covers, and nightly wipe-downs so re-infestation slows sharply.',
      },
    ],
    prepChecklist: [
      'Empty food items from open countertops and seal dry staples in airtight containers.',
      'Clear out lower kitchen cabinets if a spray barrier has been agreed during quoting.',
      'Wipe away loose grease and crumbs around the cooker and sink area before the visit.',
      'Confirm whether pets use bowls near kitchen corners so baits are placed safely out of reach.',
    ],
    safetyGuidance: [
      'Gel bait placements are odourless and discreet; avoid washing them off cabinet hinges during routine cleaning.',
      'If residual barrier spray is used in drains or skirting edges, keep children and pets away until fully dry.',
      'Do not spray household aerosols over gel bait stations—aerosols contaminate and repel roaches from the bait.',
      'Wash exposed food prep surfaces normally before cooking.',
    ],
    pricingBreakdown: [
      { label: 'Studio / Bedsitter', unit: 'Kitchen + bath', priceKes: 'KES 3,500' },
      { label: '1-Bedroom Apartment', unit: 'Full unit', priceKes: 'KES 4,500' },
      { label: '2-Bedroom Apartment', unit: 'Full unit', priceKes: 'KES 5,800' },
      { label: '3-Bedroom House', unit: 'Full unit', priceKes: 'KES 7,500' },
      {
        label: 'Small Café / Office Pantry',
        unit: 'Per visit',
        priceKes: 'From KES 6,000',
        note: 'After-hours visits arranged around opening times.',
      },
    ],
    relatedSlugs: ['residential-fumigation', 'bed-bug-control', 'sofa-cleaning'],
    faqs: [
      {
        id: 'cr-1',
        question: 'Will I have to empty my entire kitchen?',
        answer:
          'For gel-bait-led treatments, you usually only need to clear open food from countertops and under-sink clutter. If a deep spray barrier is needed for heavy drainage infestations, we will ask you to empty lower shelves beforehand.',
        category: 'pest-control',
      },
      {
        id: 'cr-2',
        question: 'Why might I see a few cockroaches a day or two after treatment?',
        answer:
          'As professional gel bait takes effect across the colony, disoriented insects leave their hiding spots before dying off. This is normal and usually settles within 5 to 10 days.',
        category: 'pest-control',
      },
      {
        id: 'cr-3',
        question: 'Do you handle commercial kitchens and offices?',
        answer:
          'Yes. We schedule visits outside service hours and provide clear treatment records aligned with routine hygiene checklists.',
        category: 'commercial',
      },
    ],
  },
  {
    slug: 'mosquito-control',
    route: '/pest-control/mosquito-control',
    category: 'pest-control',
    phase: 1,
    title: 'Mosquito Control',
    shortTitle: 'Mosquito Control',
    kicker: 'Pest control',
    summary:
      'Breeding-site inspection and treatment to reduce mosquitoes around your home or workplace.',
    heroDescription:
      'Practical outdoor and indoor mosquito reduction combining standing-water inspection, vegetation resting-site treatment, and interior perimeter protection.',
    illustration: 'mosquito-control',
    startingPriceKes: 'KES 5,000',
    startingPriceNote: 'Guide price for apartment/small compound; garden size adjusts final quote.',
    durationEstimate: '60 – 120 minutes',
    reEntryGuidance: '2–3 hours for indoor treatment; allow outdoor mist to settle before garden use',
    followUpWindow: 'Monthly or rainy-season visits recommended for lush compounds',
    signsOrScopeHeading: 'Key areas we inspect around your property',
    signsOrScope: [
      'Shaded shrubs, hedges, and damp garden borders where adult mosquitoes rest during the day.',
      'Gutters, flower-pot saucers, open water tanks, and blocked outdoor drains holding standing water.',
      'Verandas, DSQ corridors, parking bays, and window mesh frames.',
      'Indoor curtains, behind wardrobes, and low-airflow hallway corners.',
      'Peak evening biting activity after rains or near nearby greenbelts.',
    ],
    whatsIncluded: [
      {
        title: 'Breeding-site walkthrough',
        detail:
          'We identify standing water traps and drainage bottlenecks so you can remove sources instead of masking them.',
      },
      {
        title: 'Targeted misting & interior barrier',
        detail:
          'Controlled application on shaded foliage, perimeter walls, and indoor resting points using low-odour approved products.',
      },
      {
        title: 'Seasonal reduction plan',
        detail:
          'Practical tips on netting, timing, and optional follow-up visits during wetter Nairobi months.',
      },
    ],
    prepChecklist: [
      'Empty or cover pet water bowls, fish ponds (notify us before arrival), and children’s outdoor toys.',
      'Clear laundry hanging outdoors and close windows during external misting.',
      'Grant access to balconies, servant quarters, roof terraces, and water tank areas.',
      'Trim overly dense grass prior to the visit for better treatment coverage where feasible.',
    ],
    safetyGuidance: [
      'Keep pets and children indoors during outdoor misting and until treated vegetation has dried completely.',
      'Do not spray directly near open aquariums, beehives, or edible herb patches—flag these during inspection.',
      'Ventilate interior rooms after the recommended re-entry period before resuming normal use.',
      'Continue using window screens and sleeping nets as part of an integrated mosquito prevention habit.',
    ],
    pricingBreakdown: [
      { label: 'Apartment Interior + Balcony', unit: 'Up to 3 BR', priceKes: 'KES 5,000' },
      { label: 'Townhouse / Small Compound', unit: 'Indoor + yard', priceKes: 'KES 7,500' },
      { label: 'Standalone House (Large Garden)', unit: 'Up to 1/4 acre', priceKes: 'KES 10,500' },
      {
        label: 'Event / Garden Prep Treatment',
        unit: 'Single visit',
        priceKes: 'From KES 8,500',
        note: 'Best scheduled 24–48 hours before an outdoor gathering.',
      },
      {
        label: 'Commercial Courtyard / Estate Common Areas',
        unit: 'Custom quote',
        priceKes: 'On inspection',
      },
    ],
    relatedSlugs: ['residential-fumigation', 'cockroach-control', 'bed-bug-control'],
    faqs: [
      {
        id: 'mq-1',
        question: 'Does one visit permanently keep mosquitoes away?',
        answer:
          'No treatment can permanently prevent mosquitoes from flying in from neighbouring areas. Our visit knocks down active adults and addresses on-site breeding spots, significantly reducing activity for several weeks depending on rainfall.',
        category: 'pest-control',
      },
      {
        id: 'mq-2',
        question: 'What if I have fish ponds or pet birds?',
        answer:
          'Please tell us during booking. We will isolate and skip sensitive water features and aviary zones, using safe manual removal or barrier advice instead.',
        category: 'safety',
      },
      {
        id: 'mq-3',
        question: 'When is the best time of day for mosquito treatment?',
        answer:
          'Early morning or late afternoon works well for outdoor foliage resting sites when wind is calmer and heat evaporation is lower.',
        category: 'booking',
      },
    ],
  },
  {
    slug: 'residential-fumigation',
    route: '/pest-control/residential-fumigation',
    category: 'pest-control',
    phase: 1,
    title: 'Residential Fumigation',
    shortTitle: 'Residential Fumigation',
    kicker: 'Pest control & fumigation',
    summary:
      'Whole-home preventive and targeted fumigation for apartments, townhouses and family homes.',
    heroDescription:
      'Structured whole-property inspection and general pest fumigation designed for move-ins, seasonal upkeep, and multi-room treatments—executed cleanly with written re-entry instructions.',
    illustration: 'residential-fumigation',
    startingPriceKes: 'KES 5,500',
    startingPriceNote: 'Guide price for studio/bedsitter; full-home quotes scale by bedroom count.',
    durationEstimate: '90 – 180 minutes',
    reEntryGuidance: '3–4 hours typical airing period before normal occupancy',
    followUpWindow: 'Recommended quarterly or ahead of moving into a new home',
    signsOrScopeHeading: 'Ideal situations for residential fumigation',
    signsOrScope: [
      'Before moving furniture into a newly leased or recently renovated apartment.',
      'Periodic whole-home control covering skirting boards, drains, kitchens, and balconies.',
      'Post-tenancy handover preparation for landlords and property managers.',
      'Addressing mixed general crawling insects alongside targeted follow-up advice.',
      'Coordinating one efficient visit paired with sofa, mattress, or carpet cleaning.',
    ],
    whatsIncluded: [
      {
        title: 'Whole-home inspection & risk notes',
        detail:
          'We walk each room—kitchen, bathrooms, bedrooms, store, and balcony—to prioritise high-risk zones instead of spraying blindly.',
      },
      {
        title: 'Targeted general fumigation',
        detail:
          'Controlled low-odour residual application along entry points, drainage lines, cracks, cupboards, and sleeping perimeters.',
      },
      {
        title: 'Post-visit airing & care sheet',
        detail:
          'Written summary of areas treated, exact re-entry guidance, and practical sealing tips.',
      },
    ],
    prepChecklist: [
      'Store all open food, utensils, and toothbrushes inside sealed cupboards or plastic bags.',
      'Move fragile floor items and pets’ bedding or bowls out of treated rooms.',
      'Ensure electrical appliances near sinks are switched off before damp-zone treatment.',
      'Plan a comfortable 3–4 hour window away from the property for airing out after completion.',
    ],
    safetyGuidance: [
      'All occupants and pets must vacate during application and remain out until the stated re-entry window ends.',
      'Do not turn on fans that circulate mist before drying finishes; open windows once advised.',
      'Wipe food-contact countertops cleanly with warm soapy water before meal preparation.',
      'Report any respiratory sensitivities or infants in the household ahead of your visit so we adjust product choice.',
    ],
    pricingBreakdown: [
      { label: 'Studio / Bedsitter', unit: 'Full unit', priceKes: 'KES 5,500' },
      { label: '1-Bedroom Apartment', unit: 'Full unit', priceKes: 'KES 7,000' },
      { label: '2-Bedroom Apartment', unit: 'Full unit', priceKes: 'KES 9,000' },
      { label: '3-Bedroom House / Apartment', unit: 'Full unit', priceKes: 'KES 12,000' },
      { label: '4-Bedroom+ Maisonette', unit: 'Full unit', priceKes: 'From KES 15,000' },
    ],
    relatedSlugs: ['cockroach-control', 'bed-bug-control', 'carpet-cleaning'],
    faqs: [
      {
        id: 'rf-1',
        question: 'Is move-in fumigation worth doing on an empty house?',
        answer:
          'Yes. Treating an empty property gives clear access to every skirting edge, cupboard joint, and floor drain before furniture arrives—making it faster and more effective.',
        category: 'booking',
      },
      {
        id: 'rf-2',
        question: 'Can we book fumigation and sofa or carpet cleaning together?',
        answer:
          'Yes. In most cases we schedule deep upholstery or carpet cleaning first or on a complementary schedule so drying and treatment do not interfere with each other.',
        category: 'cleaning',
      },
      {
        id: 'rf-3',
        question: 'Does Phase 1 cover termites, rodents, or specialised removals?',
        answer:
          'Phase 1 focuses on bed bugs, cockroaches, mosquitoes, and general residential fumigation. Dedicated Phase 2 services for termites, rodents, ants/fleas/spiders, and commercial contracts are planned for expansion—reach out if you have an urgent inspection inquiry.',
        category: 'pest-control',
      },
    ],
    phaseTwoNote:
      'Phase 2 expansion roadmap: dedicated service pages for Termite Control, Rodent Control, Ants/Fleas/Spiders, Specialised Removals, and Commercial Pest Contracts will plug directly into this exact template without redesigning the site.',
  },
];

export function getPestServiceBySlug(slug: string): ServiceRecord | undefined {
  return pestServices.find((service) => service.slug === slug);
}
