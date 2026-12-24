import { Check, FileText, ShieldCheck } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CTABanner } from '@/src/components/sections/CTABanner';
import { HeroSection } from '@/src/components/sections/HeroSection';
import { AccordionFAQ } from '@/src/components/shared/AccordionFAQ';
import { Badge } from '@/src/components/ui/Badge';
import { Container } from '@/src/components/ui/Container';
import { SectionHeading } from '@/src/components/ui/Typography';
import { allFaqs, policies } from '@/src/data/faqs';

type FaqFilter = 'all' | 'booking' | 'safety' | 'pest-control' | 'cleaning' | 'commercial';

const tabs: Array<{ key: FaqFilter; label: string }> = [
  { key: 'all', label: 'All' },
  { key: 'booking', label: 'Booking & Pricing' },
  { key: 'safety', label: 'Safety & Re-entry' },
  { key: 'pest-control', label: 'Pest Control' },
  { key: 'cleaning', label: 'Cleaning' },
  { key: 'commercial', label: 'Commercial' },
];

export function FaqsPage() {
  const [filter, setFilter] = useState<FaqFilter>('all');

  const visibleFaqs = useMemo(() => {
    if (filter === 'all') {
      return allFaqs;
    }
    return allFaqs.filter((item) => item.category === filter);
  }, [filter]);

  return (
    <>
      <HeroSection
        compact
        kicker="FAQs & policies"
        title="Clear answers before we visit."
        description="Find plain-language guidance on booking, preparation, pet and child safety, re-entry windows, drying times, privacy, and our service guarantee."
        primaryCta={{ label: 'Ask Our Team', href: '/contact' }}
        secondaryCta={{ label: 'View Pricing', href: '/pricing' }}
      />

      {/* Filterable FAQ Accordion */}
      <section className="bg-[var(--color-white)]">
        <Container className="py-16 lg:py-20">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <Badge tone="emerald">Frequently asked questions</Badge>
              <SectionHeading className="mt-2">Browse by topic</SectionHeading>
            </div>

            <div
              className="flex max-w-full flex-wrap items-center gap-1 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] p-1"
              role="tablist"
              aria-label="Filter FAQ categories"
            >
              {tabs.map((tab) => {
                const active = filter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab.key)}
                    className={`min-h-[38px] cursor-pointer rounded-[4px] px-3 py-1.5 text-[13px] font-semibold whitespace-nowrap ${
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

          <div className="mt-10 max-w-[900px]">
            <AccordionFAQ items={visibleFaqs} defaultOpenIndex={0} />
          </div>
        </Container>
      </section>

      {/* Safety, Prep & Re-Entry Policy */}
      <section className="border-t border-[var(--color-border)] bg-[var(--color-surface)]">
        <Container className="py-16 lg:py-20">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <article className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-white)] p-7">
              <ShieldCheck className="h-5 w-5 text-[var(--color-emerald)]" aria-hidden="true" />
              <h2 className="mt-3 text-[20px] font-bold text-[var(--color-text)]">
                Safety, prep &amp; re-entry
              </h2>
              <ul className="mt-4 space-y-3 text-[14px] leading-[1.6] text-[var(--color-text-muted)]">
                {policies.safetyAndPrep.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[var(--color-emerald)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article
              id="service-guarantee"
              className="scroll-mt-24 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-white)] p-7"
            >
              <Check className="h-5 w-5 text-[var(--color-emerald)]" aria-hidden="true" />
              <h2 className="mt-3 text-[20px] font-bold text-[var(--color-text)]">
                Service guarantee &amp; terms
              </h2>
              <ul className="mt-4 space-y-3 text-[14px] leading-[1.6] text-[var(--color-text-muted)]">
                {policies.serviceGuarantee.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[var(--color-emerald)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article
              id="privacy-policy"
              className="scroll-mt-24 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-white)] p-7"
            >
              <FileText className="h-5 w-5 text-[var(--color-emerald)]" aria-hidden="true" />
              <h2 className="mt-3 text-[20px] font-bold text-[var(--color-text)]">
                Privacy policy
              </h2>
              <ul className="mt-4 space-y-3 text-[14px] leading-[1.6] text-[var(--color-text-muted)]">
                {policies.privacyPolicy.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[var(--color-emerald)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </Container>
      </section>

      <CTABanner />
    </>
  );
}
