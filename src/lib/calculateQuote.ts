import {
  CLEANING_UNIT_PRICES,
  COMMERCIAL_SIZES,
  RESIDENTIAL_SIZES,
  SERVICES,
  calculateZoneFee,
  type CleaningCounts,
  type PropertyType,
  type ServiceId,
} from '@/src/data/quotePricing';

export interface QuoteLineItem {
  label: string;
  amount: number;
}

export interface QuoteCalculationResult {
  hasPest: boolean;
  hasCleaning: boolean;
  lineItems: QuoteLineItem[];
  subtotal: number;
  bundleDiscount: number;
  travelFee: number;
  travelLabel: string;
  total: number;
}

export function calculateQuote(input: {
  propertyType: PropertyType | '';
  sizeId: string;
  selectedServices: ServiceId[];
  area: string;
  cleaningCounts: CleaningCounts;
}): QuoteCalculationResult {
  const hasPest = input.selectedServices.some(
    (id) => SERVICES.find((s) => s.id === id)?.category === 'pest'
  );
  const hasCleaning = input.selectedServices.some(
    (id) => SERVICES.find((s) => s.id === id)?.category === 'cleaning'
  );

  const sizeList =
    input.propertyType === 'commercial' ? COMMERCIAL_SIZES : RESIDENTIAL_SIZES;
  const selectedSize = sizeList.find((s) => s.id === input.sizeId) ?? sizeList[0];

  const lineItems: QuoteLineItem[] = [];

  // 1. Pest services (scale with property size)
  if (hasPest && input.propertyType) {
    for (const id of input.selectedServices) {
      const svc = SERVICES.find((s) => s.id === id);
      if (svc?.category === 'pest') {
        const amount = Math.round((svc.basePrice * selectedSize.multiplier) / 100) * 100;
        lineItems.push({ label: svc.label, amount });
      }
    }
  }

  // 2. Cleaning services (scale with item counts when provided)
  if (hasCleaning) {
    if (input.selectedServices.includes('sofa-cleaning') && input.cleaningCounts.sofaSeats > 0) {
      lineItems.push({
        label: `Sofa Cleaning (${input.cleaningCounts.sofaSeats} ${
          input.cleaningCounts.sofaSeats === 1 ? 'seat' : 'seats'
        })`,
        amount: input.cleaningCounts.sofaSeats * CLEANING_UNIT_PRICES.sofaSeat,
      });
    }
    if (
      input.selectedServices.includes('mattress-cleaning') &&
      input.cleaningCounts.mattresses > 0
    ) {
      lineItems.push({
        label: `Mattress Cleaning (${input.cleaningCounts.mattresses})`,
        amount: input.cleaningCounts.mattresses * CLEANING_UNIT_PRICES.mattress,
      });
    }
    if (input.selectedServices.includes('carpet-cleaning') && input.cleaningCounts.carpets > 0) {
      lineItems.push({
        label: `Carpet Cleaning (${input.cleaningCounts.carpets})`,
        amount: input.cleaningCounts.carpets * CLEANING_UNIT_PRICES.carpet,
      });
    }
  }

  const subtotal = lineItems.reduce((sum, item) => sum + item.amount, 0);
  const bundleDiscount =
    input.selectedServices.length >= 3 ? Math.round((subtotal * 0.1) / 100) * 100 : 0;
  const { label: travelLabel, fee: travelFee } = calculateZoneFee(input.area);
  const total = Math.max(0, subtotal - bundleDiscount + travelFee);

  return {
    hasPest,
    hasCleaning,
    lineItems,
    subtotal,
    bundleDiscount,
    travelFee,
    travelLabel,
    total,
  };
}
