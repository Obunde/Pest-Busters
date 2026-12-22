export type ServiceCategory = 'pest' | 'cleaning';

export type PropertyType = 'residential' | 'commercial';

export type ServiceId =
  | 'bed-bug-control'
  | 'cockroach-control'
  | 'mosquito-control'
  | 'residential-fumigation'
  | 'sofa-cleaning'
  | 'mattress-cleaning'
  | 'carpet-cleaning';

export interface QuoteServiceOption {
  id: ServiceId;
  label: string;
  category: ServiceCategory;
  basePrice: number; // Used for pest services (scaled by property size multiplier)
}

export interface SizeOption {
  id: string;
  label: string;
  multiplier: number;
}

export interface CleaningCounts {
  sofaSeats: number;
  mattresses: number;
  carpets: number;
}

export interface CommercialDetails {
  businessName: string;
  needsCertificate: boolean;
  preferredWindow: 'business-hours' | 'after-hours' | 'weekend';
}

export interface ResidentialDetails {
  hasPetsOrInfants: boolean;
  pestSigns: string;
}

/**
 * Editable unit rates for cleaning services (KES per item/seat).
 */
export const CLEANING_UNIT_PRICES = {
  sofaSeat: 600, // KES per seat
  mattress: 1800, // KES per mattress
  carpet: 1500, // KES per standard rug
} as const;

export const SERVICES: QuoteServiceOption[] = [
  {
    id: 'bed-bug-control',
    label: 'Bed Bug Control',
    category: 'pest',
    basePrice: 4500,
  },
  {
    id: 'cockroach-control',
    label: 'Cockroach Control',
    category: 'pest',
    basePrice: 3500,
  },
  {
    id: 'mosquito-control',
    label: 'Mosquito Control',
    category: 'pest',
    basePrice: 5000,
  },
  {
    id: 'residential-fumigation',
    label: 'Residential Fumigation',
    category: 'pest',
    basePrice: 5500,
  },
  {
    id: 'sofa-cleaning',
    label: 'Sofa Cleaning',
    category: 'cleaning',
    basePrice: 3000,
  },
  {
    id: 'mattress-cleaning',
    label: 'Mattress Cleaning',
    category: 'cleaning',
    basePrice: 1800,
  },
  {
    id: 'carpet-cleaning',
    label: 'Carpet Cleaning',
    category: 'cleaning',
    basePrice: 1500,
  },
];

export const RESIDENTIAL_SIZES: SizeOption[] = [
  { id: 'single-room', label: 'Single Room / Bedsitter', multiplier: 1.0 },
  { id: '1-br', label: '1-Bedroom Apartment', multiplier: 1.3 },
  { id: '2-br', label: '2-Bedroom Apartment', multiplier: 1.65 },
  { id: '3-br', label: '3-Bedroom House / Apartment', multiplier: 2.0 },
  { id: '4-br', label: '4-Bedroom Maisonette / House', multiplier: 2.4 },
  { id: '5-br', label: '5-Bedroom House / Townhouse', multiplier: 2.85 },
  { id: '6-plus-br', label: '6+ Bedrooms / Large Villa', multiplier: 3.3 },
];

export const COMMERCIAL_SIZES: SizeOption[] = [
  { id: 'under-1000', label: 'Small Office / Shop (Under 1,000 sq ft)', multiplier: 1.6 },
  { id: '1000-2500', label: 'Medium Premises (1,000 – 2,500 sq ft)', multiplier: 2.2 },
  { id: '2500-5000', label: 'Large Office / Restaurant (2,500 – 5,000 sq ft)', multiplier: 3.0 },
  { id: '5000-plus', label: 'Warehouse / Facility (5,000+ sq ft)', multiplier: 4.0 },
];

interface TravelZoneRule {
  label: string;
  fee: number;
  keywords: string[];
}

const TRAVEL_ZONES: TravelZoneRule[] = [
  {
    label: 'Zone A — Central & Westlands',
    fee: 0,
    keywords: [
      'westlands',
      'parklands',
      'kilimani',
      'kileleshwa',
      'lavington',
      'riverside',
      'cbd',
      'upper hill',
      'upperhill',
      'ngara',
      'muthaiga',
    ],
  },
  {
    label: 'Zone B — Greater Nairobi',
    fee: 500,
    keywords: [
      'karen',
      'langata',
      'south b',
      'south c',
      'nairobi west',
      'madaraka',
      'imara daima',
      'roysambu',
      'garden estate',
      'thome',
      'kasarani',
      'kahawa',
      'ruaka',
      'embakasi',
      'donholm',
      'buruburu',
      'utawala',
      'fedha',
      'tassia',
      'syokimau',
      'mlolongo',
    ],
  },
  {
    label: 'Zone C — Regional Environs',
    fee: 1000,
    keywords: [
      'kiambu',
      'thika',
      'ruiru',
      'juja',
      'ngong',
      'rongai',
      'kitengela',
      'machakos',
      'athi river',
      'kikuyu',
      'limuru',
    ],
  },
];

export function calculateZoneFee(area: string): { label: string; fee: number } {
  const normalized = area.trim().toLowerCase();
  if (!normalized) {
    return { label: 'Confirmed with location', fee: 0 };
  }

  for (const zone of TRAVEL_ZONES) {
    if (zone.keywords.some((kw) => normalized.includes(kw))) {
      return { label: zone.label, fee: zone.fee };
    }
  }

  return { label: 'Standard Nairobi / Regional check', fee: 0 };
}
