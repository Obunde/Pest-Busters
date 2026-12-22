import type {
  AudienceSegment,
  ProcessStep,
  ServiceArea,
  TestimonialPlaceholder,
  WhyChooseItem,
} from '@/src/types/site';

export const homeHeroContent = {
  kicker: 'Pest control, fumigation and cleaning',
  title: 'A Cleaner, Safer Space Starts Here.',
  description:
    'Reliable pest control, fumigation and professional cleaning for homes and businesses. Careful inspection, clear communication and results you can see.',
  primaryCta: { label: 'Get a Free Quote', href: '/contact' },
  secondaryCta: { label: 'Explore Services', href: '/services' },
};

export const homepageFeaturedSlugs: string[] = [
  'bed-bug-control',
  'cockroach-control',
  'mosquito-control',
  'sofa-cleaning',
  'mattress-cleaning',
  'carpet-cleaning',
];

export const whyChooseContent = {
  kicker: 'Why choose us',
  title: 'Careful work, clear communication and safer products',
  description:
    'We would rather explain a treatment properly than rush it. Our approach is built on inspection, transparency and care for the people, pets and environment around the work.',
  items: [
    {
      title: 'Inspection first',
      description:
        'We identify the pest or cleaning need before recommending any treatment.',
    },
    {
      title: 'Safety for people and pets',
      description:
        'We choose products and methods with occupants in mind, and explain what to avoid after a visit.',
    },
    {
      title: 'Environmentally conscious',
      description:
        'We treat where it is needed, rather than blanket spraying the whole property.',
    },
    {
      title: 'Clear, honest quoting',
      description:
        'You receive a written quote before any work begins, with the scope explained in plain language.',
    },
  ] satisfies WhyChooseItem[],
};

export const processSteps: ProcessStep[] = [
  {
    stepNumber: 'Step 1',
    title: 'Inspect',
    description:
      'We visit the property, identify the pest or cleaning need and note the areas that matter most.',
  },
  {
    stepNumber: 'Step 2',
    title: 'Treat & Clean',
    description:
      'We apply the right treatment or deep clean, and explain each step and any precautions as we work.',
  },
  {
    stepNumber: 'Step 3',
    title: 'Help Prevent',
    description:
      'We share practical advice on hygiene, storage and sealing, so problems are less likely to return.',
  },
];

export const audienceSegments: AudienceSegment[] = [
  {
    id: 'residential',
    kicker: 'For homes',
    title: 'Residential care for every room',
    bullets: [
      'Bed bug, cockroach and mosquito control',
      'Sofa, mattress and carpet cleaning',
      'Visits scheduled around your household',
    ],
    ctaLabel: 'Request a home quote',
    ctaHref: '/contact?segment=residential',
    variant: 'light',
    illustration: 'residential-home',
  },
  {
    id: 'commercial',
    kicker: 'For businesses',
    title: 'Clean, pest-free premises for your business',
    bullets: [
      'Offices, shops, restaurants and warehouses',
      'Scheduled treatment plans',
      'Visits arranged around your opening hours',
    ],
    ctaLabel: 'Request a business quote',
    ctaHref: '/contact?segment=commercial',
    variant: 'forest',
    illustration: 'commercial-office',
  },
];

export const testimonialDisclaimer =
  'Placeholder testimonials. Replace with verified customer feedback before publishing. No endorsements have been written for real customers.';

export const testimonialPlaceholders: TestimonialPlaceholder[] = [
  {
    id: 't1',
    quote: '[Customer quote 1: the treatment and communication, to be added]',
    author: '[Customer name]',
    meta: '[Location, property type]',
  },
  {
    id: 't2',
    quote: '[Customer quote 2: the treatment and communication, to be added]',
    author: '[Customer name]',
    meta: '[Location, property type]',
  },
  {
    id: 't3',
    quote: '[Customer quote 3: the treatment and communication, to be added]',
    author: '[Customer name]',
    meta: '[Location, property type]',
  },
];

export const bottomCtaContent = {
  title: 'Ready for a cleaner, safer space?',
  description:
    "Request a free quote today. Tell us about your property and the problem, and we'll reply with clear next steps.",
  primaryLabel: 'Get a Free Quote',
  primaryHref: '/contact',
};

export const serviceAreas: ServiceArea[] = [
  {
    region: 'Nairobi Central & Westlands',
    estates: [
      'Westlands',
      'Parklands',
      'Kilimani',
      'Kileleshwa',
      'Lavington',
      'Riverside',
      'CBD & Upper Hill',
    ],
    responseTime: 'Same-day / Next-day inspection',
    schedulingNote: 'Morning, afternoon, and after-hours slots for offices.',
  },
  {
    region: 'South & Langata Corridor',
    estates: [
      'Karen',
      'Langata',
      'South B',
      'South C',
      'Nairobi West',
      'Madaraka',
      'Imara Daima',
    ],
    responseTime: 'Next-day standard booking',
    schedulingNote: 'Full residential fumigation and upholstery teams available.',
  },
  {
    region: 'Thika Road & Kiambu Environs',
    estates: [
      'Roysambu',
      'Garden Estate',
      'Thome',
      'Kasarani',
      'Kahawa West',
      'Ruaka',
      'Kiambu Town',
    ],
    responseTime: 'Next-day standard booking',
    schedulingNote: 'Apartment blocks, townhouses, and campus units supported.',
  },
  {
    region: 'Eastlands & Embakasi',
    estates: [
      'Syokimau',
      'Utawala',
      'Donholm',
      'Buruburu',
      'Embakasi',
      'Fedha',
      'Tassia',
    ],
    responseTime: '24–48 hour confirmation',
    schedulingNote: 'Combined pest and carpet cleaning slots available on weekends.',
  },
  {
    region: 'Regional Towns (By Arrangement)',
    estates: ['Thika', 'Ruiru', 'Juja', 'Ngong', 'Rongai', 'Kitengela', 'Machakos'],
    responseTime: 'Scheduled 2–3 days ahead',
    schedulingNote: 'Transport fee confirmed clearly in writing prior to booking.',
  },
];

export const trustValues = [
  {
    title: 'Inspection-Led Treatment',
    detail: 'Every visit begins with targeted identification rather than guesswork spraying.',
  },
  {
    title: 'Clear Re-Entry Guidance',
    detail: 'Plain-language prep and airing-out windows explained before and after every job.',
  },
  {
    title: 'Transparent KES Quoting',
    detail: 'Written scope and itemised pricing confirmed before our technicians arrive.',
  },
  {
    title: 'PCPB-Aligned Standards',
    detail: 'Products applied according to manufacturer label directions and local guidance.',
  },
];
