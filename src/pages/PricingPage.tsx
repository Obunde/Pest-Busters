import { useMemo, useState } from 'react';
import { CTABanner } from '@/src/components/sections/CTABanner';
import { HeroSection } from '@/src/components/sections/HeroSection';
import { PricingTable } from '@/src/components/shared/PricingTable';
import { Badge } from '@/src/components/ui/Badge';
import { ButtonLink } from '@/src/components/ui/Button';
import { Container } from '@/src/components/ui/Container';
import { BodyText, SectionHeading } from '@/src/components/ui/Typography';
import { priceItems, pricingNotes } from '@/src/data/pricing';

type FilterKey = 'all' | 'pest-control' | 'cleaning' | 'packages';

const filterTabs: Array<{ key: FilterKey; label: string }> = [
  { key: 'all', label: 'All Services' },
  { key: 'pest-control', label: 'Pest Control' },
  { key: 'cleaning', label: 'Cleaning' },
  { key: 'packages', label: 'Bundles' },
];

export function PricingPage() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const filteredItems = useMemo(() => {
    if (activeFilter === 'all') {
      return priceItems;
    }
    return priceItems.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const toggleItem = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const estimatedTotal = useMemo(() => {
    return priceItems
      .filter((item) => selectedIds.includes(item.id))
      .reduce((sum, item) => sum + item.numericEstimateKes, 0);
  }, [selectedIds]);

  const selectedNames = useMemo(() => {
    return priceItems
      .filter((item) => selectedIds.includes(item.id))
      .map((item) => item.serviceName);
  }, [selectedIds]);

  const estimatorHref =
    selectedNames.length > 0
      ? `/contact?estimate=${encodeURIComponent(selectedNames.join(', '))}`
      : '/contact';

  return (
    <>
      <HeroSection
        compact
        kicker="Price list & packages"
        title="Clear, honest KES guide pricing."
        description="Browse our editable Phase 1 guide rates for pest control, residential fumigation, sofa, mattress, and carpet cleaning. Final quotes are always confirmed in writing before work begins."
        primaryCta={{ label: 'Request Written Quote', href: '/contact' }}
        secondaryCta={{ label: 'Browse All Services', href: '/services' }}
      />

      <section className="bg-[var(--color-surface)]">
        <Container className="py-16 lg:py-20">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <Badge tone="emerald">Rate card</Badge>
              <SectionHeading className="mt-1">Filter by service type</SectionHeading>
            </div>

            <div
              className="flex max-w-full flex-wrap items-center gap-1 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-white)] p-1 sm:inline-flex"
              role="tablist"
              aria-label="Filter pricing categories"
            >
              {filterTabs.map((tab) => {
                const active = activeFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFilter(tab.key)}
                    className={`min-h-[38px] cursor-pointer rounded-[4px] px-3.5 py-1.5 text-[13px] font-semibold whitespace-nowrap ${
                      active
                        ? 'bg-[var(--color-forest)] text-[var(--color-white)]'
                        : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8">
            <PricingTable items={filteredItems} caption="PEST BUSTERS KES guide price list" />
          </div>
        </Container>
      </section>

      {/* Interactive Quick Rough Estimator */}
      <section className="border-y border-[var(--color-border)] bg-[var(--color-white)]">
        <Container className="py-16 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <Badge tone="emerald">Optional estimator</Badge>
              <SectionHeading className="mt-2">
                Build a rough booking estimate
              </SectionHeading>
              <BodyText className="mt-2 max-w-[54ch]">
                Tick one or more Phase 1 guide items to preview a rough total in KES before
                requesting a confirmed written quote.
              </BodyText>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {priceItems
                  .filter((item) => item.numericEstimateKes > 0)
                  .slice(0, 8)
                  .map((item) => {
                    const checked = selectedIds.includes(item.id);
                    return (
                      <label
                        key={item.id}
                        className={`flex cursor-pointer items-start gap-3 rounded-[var(--radius-sm)] border p-3.5 text-[14px] ${
                          checked
                            ? 'border-[var(--color-emerald)] bg-[var(--color-emerald-tint)]'
                            : 'border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-border-strong)]'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleItem(item.id)}
                          className="mt-1 h-4 w-4 shrink-0 accent-[var(--color-emerald)]"
                        />
                        <span className="flex-1">
                          <span className="block font-semibold text-[var(--color-text)]">
                            {item.serviceName}
                          </span>
                          <span className="tabular-nums-mono mt-0.5 block text-[13px] font-medium text-[var(--color-forest)]">
                            KES {item.numericEstimateKes.toLocaleString('en-KE')}
                          </span>
                        </span>
                      </label>
                    );
                  })}
              </div>
            </div>

            <div className="min-w-0 lg:col-span-5">
              <div className="sticky top-24 rounded-[var(--radius-lg)] border border-[var(--color-forest-border)] bg-[var(--color-forest)] p-6 text-[var(--color-white)] sm:p-7">
                <Badge tone="inverse">Estimated guide total</Badge>
                <p className="tabular-nums-mono mt-3 break-words text-[clamp(2rem,3.5vw,2.75rem)] font-bold">
                  KES {estimatedTotal.toLocaleString('en-KE')}
                </p>
                <p className="mt-2 text-[13px] text-[var(--color-forest-text-muted)]">
                  {selectedIds.length === 0
                    ? 'Select items on the left to preview a rough estimate.'
                    : `${selectedIds.length} item${selectedIds.length === 1 ? '' : 's'} selected. Subject to property inspection.`}
                </p>

                {selectedIds.length > 0 ? (
                  <button
                    type="button"
                    onClick={() => setSelectedIds([])}
                    className="mt-3 cursor-pointer text-[13px] font-medium text-[#8ad0b0] underline underline-offset-4 hover:text-[var(--color-white)]"
                  >
                    Clear selection
                  </button>
                ) : null}

                <div className="mt-6">
                  <ButtonLink href={estimatorHref} variant="white" size="lg" className="w-full">
                    Request Quote with Selection
                  </ButtonLink>
                </div>

                <p className="mt-4 text-[12px] leading-[1.55] text-[var(--color-forest-text-muted)]">
                  Placeholder Phase 1 guide figures. Final written quotes reflect property size,
                  severity, and any regional transport arrangement.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Pricing Notes */}
      <section className="bg-[var(--color-surface)]">
        <Container className="py-14">
          <h2 className="text-[18px] font-bold text-[var(--color-text)]">
            How our quoting works
          </h2>
          <ul className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            {pricingNotes.map((note) => (
              <li
                key={note}
                className="rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-white)] p-4 text-[14px] leading-[1.6] text-[var(--color-text-muted)]"
              >
                {note}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CTABanner />
    </>
  );
}
