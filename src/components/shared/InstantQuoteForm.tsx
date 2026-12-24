import { CheckCircle2, Mail, MessageCircle } from 'lucide-react';
import { useMemo, useState, type FormEvent } from 'react';
import { Badge } from '@/src/components/ui/Badge';
import { Button } from '@/src/components/ui/Button';
import { InputField, SelectField } from '@/src/components/ui/Input';
import { BodyText } from '@/src/components/ui/Typography';
import {
  CLEANING_UNIT_PRICES,
  COMMERCIAL_SIZES,
  RESIDENTIAL_SIZES,
  SERVICES,
  type CleaningCounts,
  type PropertyType,
  type ServiceId,
} from '@/src/data/quotePricing';
import { buildWhatsAppHref, siteConfig } from '@/src/data/siteConfig';
import { calculateQuote } from '@/src/lib/calculateQuote';

export interface InstantQuoteFormProps {
  initialService?: string;
  initialPropertyType?: PropertyType | '';
  initialNotes?: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  area?: string;
  services?: string;
  propertyType?: string;
}

const VALID_SERVICE_IDS = new Set<string>(SERVICES.map((s) => s.id));

function parseInitialServices(raw?: string): ServiceId[] {
  if (!raw) {
    return [];
  }
  if (raw === 'living-room-bundle') {
    return ['sofa-cleaning', 'carpet-cleaning'];
  }
  if (raw === 'move-in-bundle') {
    return ['residential-fumigation', 'mattress-cleaning'];
  }
  return raw
    .split(',')
    .map((item) => item.trim())
    .filter((item): item is ServiceId => VALID_SERVICE_IDS.has(item));
}

function getDefaultSizeId(type: PropertyType | ''): string {
  if (type === 'residential') {
    return RESIDENTIAL_SIZES[2].id;
  }
  if (type === 'commercial') {
    return COMMERCIAL_SIZES[0].id;
  }
  return '';
}

export function InstantQuoteForm({
  initialService,
  initialPropertyType = '',
  initialNotes = '',
}: InstantQuoteFormProps) {
  // 1. General fields (always visible)
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [area, setArea] = useState('');
  const [selectedServices, setSelectedServices] = useState<ServiceId[]>(() =>
    parseInitialServices(initialService)
  );
  const [propertyType, setPropertyType] = useState<PropertyType | ''>(initialPropertyType);

  // 2. Pest-specific state (only rendered when hasPest is true)
  const [pestSigns, setPestSigns] = useState(initialNotes);
  const [hasPetsOrInfants, setHasPetsOrInfants] = useState(false);

  // 3. Cleaning-specific state (only rendered when hasCleaning is true)
  const [cleaningCounts, setCleaningCounts] = useState<CleaningCounts>({
    sofaSeats: 5,
    mattresses: 1,
    carpets: 1,
  });

  // 4 & 5. Residential vs Commercial state
  const [sizeId, setSizeId] = useState(() => getDefaultSizeId(initialPropertyType));
  const [businessName, setBusinessName] = useState('');
  const [needsCertificate, setNeedsCertificate] = useState(false);
  const [preferredWindow, setPreferredWindow] = useState<
    'business-hours' | 'after-hours' | 'weekend'
  >('business-hours');

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const toggleService = (id: ServiceId) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
    if (errors.services) {
      setErrors((prev) => ({ ...prev, services: undefined }));
    }
  };

  const handlePropertyTypeChange = (value: PropertyType | '') => {
    setPropertyType(value);
    setSizeId(getDefaultSizeId(value));
    if (errors.propertyType) {
      setErrors((prev) => ({ ...prev, propertyType: undefined }));
    }
  };

  const quote = useMemo(
    () =>
      calculateQuote({
        propertyType,
        sizeId,
        selectedServices,
        area,
        cleaningCounts,
      }),
    [propertyType, sizeId, selectedServices, area, cleaningCounts]
  );

  // Serialize ONLY the active branch fields so stale inputs never leak
  const composedMessage = useMemo(() => {
    const lines: string[] = [
      `Hello ${siteConfig.brandName},`,
      `Name: ${fullName.trim()}`,
      `Phone: ${phone.trim()}`,
    ];

    if (email.trim()) {
      lines.push(`Email: ${email.trim()}`);
    }

    lines.push(`Estate / Area: ${area.trim()}`);

    const serviceLabels = selectedServices
      .map((id) => SERVICES.find((s) => s.id === id)?.label ?? id)
      .join(', ');
    lines.push(`Selected Services: ${serviceLabels}`);

    if (propertyType === 'residential') {
      const sizeLabel =
        RESIDENTIAL_SIZES.find((s) => s.id === sizeId)?.label ?? RESIDENTIAL_SIZES[0].label;
      lines.push(`Property Type: Residential / Home (${sizeLabel})`);
    } else if (propertyType === 'commercial') {
      const sizeLabel =
        COMMERCIAL_SIZES.find((s) => s.id === sizeId)?.label ?? COMMERCIAL_SIZES[0].label;
      lines.push(`Property Type: Commercial / Business (${sizeLabel})`);
      if (businessName.trim()) {
        lines.push(`Business Name: ${businessName.trim()}`);
      }
      lines.push(`Preferred Window: ${preferredWindow.replace('-', ' ')}`);
      lines.push(`Service Report / Certificate: ${needsCertificate ? 'Required' : 'Not needed'}`);
    }

    if (quote.hasPest) {
      lines.push(`Pets or Infants Present: ${hasPetsOrInfants ? 'Yes' : 'No'}`);
      if (pestSigns.trim()) {
        lines.push(`Pest Details: ${pestSigns.trim()}`);
      }
    }

    if (quote.hasCleaning) {
      const itemParts: string[] = [];
      if (selectedServices.includes('sofa-cleaning')) {
        itemParts.push(`Sofa seats: ${cleaningCounts.sofaSeats}`);
      }
      if (selectedServices.includes('mattress-cleaning')) {
        itemParts.push(`Mattresses: ${cleaningCounts.mattresses}`);
      }
      if (selectedServices.includes('carpet-cleaning')) {
        itemParts.push(`Carpets / Rugs: ${cleaningCounts.carpets}`);
      }
      if (itemParts.length > 0) {
        lines.push(`Cleaning Quantities: ${itemParts.join(', ')}`);
      }
    }

    if (quote.lineItems.length > 0) {
      lines.push('');
      lines.push('--- Instant Estimate Breakdown ---');
      for (const item of quote.lineItems) {
        lines.push(`• ${item.label}: KES ${item.amount.toLocaleString('en-KE')}`);
      }
      if (quote.bundleDiscount > 0) {
        lines.push(
          `• 10% Multi-service discount: -KES ${quote.bundleDiscount.toLocaleString('en-KE')}`
        );
      }
      if (quote.travelFee > 0) {
        lines.push(
          `• Travel (${quote.travelLabel}): KES ${quote.travelFee.toLocaleString('en-KE')}`
        );
      }
      lines.push(`Estimated Total: KES ${quote.total.toLocaleString('en-KE')}`);
    }

    return lines.join('\n');
  }, [
    area,
    businessName,
    cleaningCounts.carpets,
    cleaningCounts.mattresses,
    cleaningCounts.sofaSeats,
    email,
    fullName,
    hasPetsOrInfants,
    needsCertificate,
    pestSigns,
    phone,
    preferredWindow,
    propertyType,
    quote.bundleDiscount,
    quote.hasCleaning,
    quote.hasPest,
    quote.lineItems,
    quote.total,
    quote.travelFee,
    quote.travelLabel,
    selectedServices,
    sizeId,
  ]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!/^[+\d\s()-]{7,}$/.test(phone.trim())) {
      next.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address or leave blank.';
    }
    if (area.trim().length < 2) {
      next.area = 'Please enter your estate, town, or area.';
    }
    if (selectedServices.length === 0) {
      next.services = 'Select at least one service to calculate an estimate.';
    }
    if (!propertyType) {
      next.propertyType = 'Please choose Residential or Commercial.';
    }
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div className="w-full max-w-full min-w-0 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-white)] p-5 shadow-[var(--shadow-card)] sm:p-6 md:p-8">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-emerald-tint)] text-[var(--color-emerald)]">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="mt-4 text-[24px] font-bold text-[var(--color-text)]">
          Your instant quote summary is ready
        </h2>
        <BodyText className="mt-2">
          Only the fields relevant to your selected services and property type are included
          below. Send it directly via WhatsApp or email to confirm availability.
        </BodyText>

        <pre className="mt-5 max-w-full overflow-x-auto whitespace-pre-wrap break-words rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 font-sans text-[14px] leading-[1.6] text-[var(--color-text)]">
          {composedMessage}
        </pre>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={buildWhatsAppHref(composedMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] max-w-full items-center justify-center gap-2 rounded-[var(--radius-sm)] bg-[var(--color-emerald)] px-5 py-2.5 text-center text-[14px] font-semibold text-[var(--color-white)] hover:bg-[var(--color-emerald-hover)]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Send via WhatsApp</span>
          </a>
          <a
            href={`${siteConfig.emailHref}?subject=${encodeURIComponent(
              `Instant Quote Request — ${fullName}`
            )}&body=${encodeURIComponent(composedMessage)}`}
            className="inline-flex min-h-[46px] max-w-full items-center justify-center gap-2 rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] bg-[var(--color-white)] px-5 py-2.5 text-center text-[14px] font-semibold text-[var(--color-forest)] hover:bg-[var(--color-surface)]"
          >
            <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Open in Email App</span>
          </a>
          <Button variant="ghost" onClick={() => setSubmitted(false)}>
            Edit quote details
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="w-full max-w-full min-w-0 space-y-6 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-white)] p-5 shadow-[var(--shadow-card)] sm:p-6 md:p-8"
    >
      <div>
        <Badge tone="emerald">Free instant estimate</Badge>
        <h2 className="mt-1.5 text-[24px] font-bold text-[var(--color-text)]">
          Property &amp; service details
        </h2>
        <p className="mt-1 text-[14px] text-[var(--color-text-muted)]">
          Additional fields appear automatically once you pick services and property type.
        </p>
      </div>

      {/* 1. GENERAL FIELDS (Always visible) */}
      <div className="grid gap-4 md:grid-cols-2">
        <InputField
          id="quote-fullName"
          label="Full name *"
          placeholder="e.g. Jane Kamau"
          value={fullName}
          onChange={(e) => {
            setFullName(e.target.value);
            if (errors.fullName) {
              setErrors((prev) => ({ ...prev, fullName: undefined }));
            }
          }}
          error={errors.fullName}
          required
        />
        <InputField
          id="quote-phone"
          label="Phone / WhatsApp *"
          type="tel"
          placeholder="e.g. 07XX XXX XXX"
          value={phone}
          onChange={(e) => {
            setPhone(e.target.value);
            if (errors.phone) {
              setErrors((prev) => ({ ...prev, phone: undefined }));
            }
          }}
          error={errors.phone}
          required
        />
        <InputField
          id="quote-email"
          label="Email (optional)"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (errors.email) {
              setErrors((prev) => ({ ...prev, email: undefined }));
            }
          }}
          error={errors.email}
        />
        <InputField
          id="quote-area"
          label="Estate / Area *"
          placeholder="e.g. Kilimani, Westlands, Embakasi"
          value={area}
          onChange={(e) => {
            setArea(e.target.value);
            if (errors.area) {
              setErrors((prev) => ({ ...prev, area: undefined }));
            }
          }}
          error={errors.area}
          required
        />
      </div>

      {/* Multi-select services */}
      <div>
        <p className="mb-2 text-[14px] font-semibold text-[var(--color-text)]">
          Select services (one or more) *
        </p>
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Select one or more services"
        >
          {SERVICES.map((svc) => {
            const active = selectedServices.includes(svc.id);
            return (
              <button
                key={svc.id}
                type="button"
                aria-pressed={active}
                onClick={() => toggleService(svc.id)}
                className={`min-h-[40px] max-w-full cursor-pointer rounded-[var(--radius-sm)] border px-3.5 py-2 text-left text-[13px] font-semibold transition-colors ${
                  active
                    ? 'border-[var(--color-forest)] bg-[var(--color-forest)] text-[var(--color-white)]'
                    : 'border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-text)] hover:border-[var(--color-emerald)]'
                }`}
              >
                {svc.label}
              </button>
            );
          })}
        </div>
        <p className="mt-2 text-[12px] text-[var(--color-text-muted)]">
          Select 3 or more services to automatically unlock a 10% bundle discount.
        </p>
        {errors.services ? (
          <p className="mt-1.5 text-[13px] font-medium text-[var(--color-danger)]" role="alert">
            {errors.services}
          </p>
        ) : null}
      </div>

      {/* Property type selector */}
      <SelectField
        id="quote-propertyType"
        label="Property type *"
        value={propertyType}
        onChange={(e) => handlePropertyTypeChange(e.target.value as PropertyType | '')}
        error={errors.propertyType}
        options={[
          { label: 'Select Residential or Business', value: '' },
          { label: 'Residential / Home', value: 'residential' },
          { label: 'Commercial / Business', value: 'commercial' },
        ]}
      />

      {/* 2. PEST-ONLY FIELDS (Rendered only when a pest service is selected) */}
      {quote.hasPest ? (
        <div className="space-y-3 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 sm:p-5">
          <p className="text-[13px] font-bold text-[var(--color-forest)]">
            Pest Control Details
          </p>
          <InputField
            id="quote-pestSigns"
            label="Where are you seeing pests?"
            value={pestSigns}
            onChange={(e) => setPestSigns(e.target.value)}
            placeholder="e.g. master bedroom frame, kitchen cabinets, garden shrubs"
          />
          <label className="flex cursor-pointer items-center gap-2.5 pt-1 text-[14px] text-[var(--color-text)]">
            <input
              type="checkbox"
              checked={hasPetsOrInfants}
              onChange={(e) => setHasPetsOrInfants(e.target.checked)}
              className="h-4 w-4 accent-[var(--color-emerald)]"
            />
            <span>Pets or infants present (include extra re-entry guidance)</span>
          </label>
        </div>
      ) : null}

      {/* 3. CLEANING-ONLY FIELDS (Rendered only when a cleaning service is selected) */}
      {quote.hasCleaning ? (
        <div className="space-y-3 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 sm:p-5">
          <div>
            <p className="text-[13px] font-bold text-[var(--color-forest)]">
              Cleaning Quantities
            </p>
            <p className="mt-0.5 text-[12px] text-[var(--color-text-muted)]">
              Enter item counts to update your estimate immediately.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {selectedServices.includes('sofa-cleaning') ? (
              <label className="flex flex-col gap-1 text-[13px] font-semibold text-[var(--color-text)]">
                <span>
                  Sofa seats (KES {CLEANING_UNIT_PRICES.sofaSeat.toLocaleString('en-KE')}/ea)
                </span>
                <input
                  type="number"
                  min={0}
                  max={40}
                  value={cleaningCounts.sofaSeats}
                  onChange={(e) =>
                    setCleaningCounts((c) => ({
                      ...c,
                      sofaSeats: Math.max(0, Number(e.target.value) || 0),
                    }))
                  }
                  className="min-h-[42px] rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] bg-[var(--color-white)] px-3 py-2 text-[14px] tabular-nums-mono"
                />
              </label>
            ) : null}

            {selectedServices.includes('mattress-cleaning') ? (
              <label className="flex flex-col gap-1 text-[13px] font-semibold text-[var(--color-text)]">
                <span>
                  Mattresses (KES {CLEANING_UNIT_PRICES.mattress.toLocaleString('en-KE')}/ea)
                </span>
                <input
                  type="number"
                  min={0}
                  max={20}
                  value={cleaningCounts.mattresses}
                  onChange={(e) =>
                    setCleaningCounts((c) => ({
                      ...c,
                      mattresses: Math.max(0, Number(e.target.value) || 0),
                    }))
                  }
                  className="min-h-[42px] rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] bg-[var(--color-white)] px-3 py-2 text-[14px] tabular-nums-mono"
                />
              </label>
            ) : null}

            {selectedServices.includes('carpet-cleaning') ? (
              <label className="flex flex-col gap-1 text-[13px] font-semibold text-[var(--color-text)]">
                <span>
                  Carpets / Rugs (KES {CLEANING_UNIT_PRICES.carpet.toLocaleString('en-KE')}/ea)
                </span>
                <input
                  type="number"
                  min={0}
                  max={20}
                  value={cleaningCounts.carpets}
                  onChange={(e) =>
                    setCleaningCounts((c) => ({
                      ...c,
                      carpets: Math.max(0, Number(e.target.value) || 0),
                    }))
                  }
                  className="min-h-[42px] rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] bg-[var(--color-white)] px-3 py-2 text-[14px] tabular-nums-mono"
                />
              </label>
            ) : null}
          </div>
        </div>
      ) : null}

      {/* 4. RESIDENTIAL-ONLY FIELDS */}
      {propertyType === 'residential' ? (
        <SelectField
          id="quote-homeSize"
          label="Home size *"
          value={sizeId}
          onChange={(e) => setSizeId(e.target.value)}
          options={RESIDENTIAL_SIZES.map((s) => ({ label: s.label, value: s.id }))}
        />
      ) : null}

      {/* 5. COMMERCIAL-ONLY FIELDS */}
      {propertyType === 'commercial' ? (
        <div className="space-y-4 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 sm:p-5">
          <p className="text-[13px] font-bold text-[var(--color-forest)]">
            Business / Premises Details
          </p>
          <InputField
            id="quote-businessName"
            label="Business / Organization name"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            placeholder="e.g. Rift Valley Suites / Office Name"
          />
          <SelectField
            id="quote-commercialSize"
            label="Premises size *"
            value={sizeId}
            onChange={(e) => setSizeId(e.target.value)}
            options={COMMERCIAL_SIZES.map((s) => ({ label: s.label, value: s.id }))}
          />
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <label className="flex cursor-pointer items-center gap-2.5 text-[14px] text-[var(--color-text)]">
              <input
                type="checkbox"
                checked={needsCertificate}
                onChange={(e) => setNeedsCertificate(e.target.checked)}
                className="h-4 w-4 accent-[var(--color-emerald)]"
              />
              <span>Service / compliance report required</span>
            </label>
            <select
              aria-label="Preferred scheduling window"
              value={preferredWindow}
              onChange={(e) =>
                setPreferredWindow(
                  e.target.value as 'business-hours' | 'after-hours' | 'weekend'
                )
              }
              className="min-h-[40px] w-full min-w-0 rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] bg-[var(--color-white)] px-3 py-1.5 text-[13px] font-medium text-[var(--color-text)] sm:w-auto"
            >
              <option value="business-hours">Business hours</option>
              <option value="after-hours">After hours</option>
              <option value="weekend">Weekend</option>
            </select>
          </div>
        </div>
      ) : null}

      {/* LIVE QUOTE SUMMARY */}
      {selectedServices.length > 0 ? (
        <div className="min-w-0 space-y-2 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 text-[14px] sm:p-5">
          <p className="text-[12px] font-semibold text-[var(--color-text-muted)]">
            Live estimate breakdown
          </p>

          {quote.lineItems.length === 0 ? (
            <p className="text-[13px] text-[var(--color-text-muted)]">
              {quote.hasPest && !propertyType
                ? 'Choose Residential or Commercial above to calculate pest control sizing.'
                : 'Enter cleaning item quantities above to calculate pricing.'}
            </p>
          ) : (
            <div className="space-y-1.5 pt-1">
              {quote.lineItems.map((item) => (
                <div key={item.label} className="flex items-start justify-between gap-3">
                  <span className="min-w-0 break-words text-[var(--color-text)]">{item.label}</span>
                  <span className="tabular-nums-mono shrink-0 whitespace-nowrap font-semibold text-[var(--color-text)]">
                    KES {item.amount.toLocaleString('en-KE')}
                  </span>
                </div>
              ))}
            </div>
          )}

          {quote.bundleDiscount > 0 ? (
            <div className="flex items-start justify-between gap-3 text-[var(--color-emerald)]">
              <span className="min-w-0 break-words">10% multi-service discount</span>
              <span className="tabular-nums-mono shrink-0 whitespace-nowrap font-semibold">
                − KES {quote.bundleDiscount.toLocaleString('en-KE')}
              </span>
            </div>
          ) : null}

          {area.trim() ? (
            <div className="flex items-start justify-between gap-3 text-[var(--color-text-muted)]">
              <span className="min-w-0 break-words">Travel ({quote.travelLabel})</span>
              <span className="tabular-nums-mono shrink-0 whitespace-nowrap">
                {quote.travelFee > 0
                  ? `KES ${quote.travelFee.toLocaleString('en-KE')}`
                  : 'KES 0'}
              </span>
            </div>
          ) : null}

          <div className="flex items-center justify-between gap-3 border-t border-[var(--color-border-strong)] pt-3 text-[16px] font-bold text-[var(--color-forest)]">
            <span className="min-w-0">Estimated Total</span>
            <span className="tabular-nums-mono shrink-0 whitespace-nowrap">
              KES {quote.total.toLocaleString('en-KE')}
            </span>
          </div>
        </div>
      ) : null}

      <div className="flex flex-wrap items-center gap-4 pt-1">
        <Button type="submit" variant="primary" size="lg">
          Prepare Quote Request
        </Button>
        <p className="text-[13px] text-[var(--color-text-muted)]">
          Guide estimate only. Final quote confirmed in writing before work begins.
        </p>
      </div>
    </form>
  );
}
