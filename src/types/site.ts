export type ServiceCategory = 'pest-control' | 'cleaning';

export type IllustrationKey =
  | 'hero-technician'
  | 'bed-bug-control'
  | 'cockroach-control'
  | 'mosquito-control'
  | 'residential-fumigation'
  | 'sofa-cleaning'
  | 'mattress-cleaning'
  | 'carpet-cleaning'
  | 'cleaning-overview'
  | 'residential-home'
  | 'commercial-office';

export interface NavItem {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: NavItem[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'booking' | 'safety' | 'pest-control' | 'cleaning' | 'commercial';
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
}

export interface ServiceDetailStep {
  title: string;
  detail: string;
}

export interface ServicePricingRow {
  label: string;
  unit: string;
  priceKes: string;
  note?: string;
}

export interface ServiceRecord {
  slug: string;
  route: string;
  category: ServiceCategory;
  phase: 1 | 2;
  title: string;
  shortTitle: string;
  kicker: string;
  summary: string;
  heroDescription: string;
  illustration: IllustrationKey;
  startingPriceKes: string;
  startingPriceNote: string;
  durationEstimate: string;
  reEntryGuidance: string;
  followUpWindow: string;
  signsOrScopeHeading: string;
  signsOrScope: string[];
  whatsIncluded: ServiceDetailStep[];
  prepChecklist: string[];
  safetyGuidance: string[];
  pricingBreakdown: ServicePricingRow[];
  relatedSlugs: string[];
  faqs: FAQItem[];
  phaseTwoNote?: string;
}

export interface PriceItem {
  id: string;
  category: 'pest-control' | 'cleaning' | 'packages';
  serviceName: string;
  scope: string;
  priceLabel: string;
  numericEstimateKes: number;
  notes: string;
  route: string;
}

export interface ServiceArea {
  region: string;
  estates: string[];
  responseTime: string;
  schedulingNote: string;
}

export interface TestimonialPlaceholder {
  id: string;
  quote: string;
  author: string;
  meta: string;
}

export interface WhyChooseItem {
  title: string;
  description: string;
}

export interface AudienceSegment {
  id: 'residential' | 'commercial';
  kicker: string;
  title: string;
  bullets: string[];
  ctaLabel: string;
  ctaHref: string;
  variant: 'light' | 'forest';
  illustration: IllustrationKey;
}
