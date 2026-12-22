import { Info } from 'lucide-react';
import { CTABanner } from '@/src/components/sections/CTABanner';
import { HeroSection } from '@/src/components/sections/HeroSection';
import { PricingTable } from '@/src/components/shared/PricingTable';
import { ServiceCard } from '@/src/components/shared/ServiceCard';
import { Badge } from '@/src/components/ui/Badge';
import { Container } from '@/src/components/ui/Container';
import { CardHeading, SectionHeading } from '@/src/components/ui/Typography';
import { cleaningOverviewContent, cleaningServices } from '@/src/data/cleaningServices';
import { priceItems } from '@/src/data/pricing';

export function CleaningOverviewPage() {
  const cleaningPrices = priceItems.filter((item) => item.category === 'cleaning');

  return (
    <>
      <HeroSection
        kicker={cleaningOverviewContent.kicker}
        title={cleaningOverviewContent.title}
        description={cleaningOverviewContent.description}
        primaryCta={{ label: 'Get a Cleaning Quote', href: '/contact?service=sofa-cleaning' }}
        secondaryCta={{ label: 'See Full Price List', href: '/pricing' }}
        illustration="cleaning-overview"
      />

      {/* Highlights */}
      <section className="border-b border-[var(--color-border)] bg-[var(--color-white)]">
        <Container className="py-14">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {cleaningOverviewContent.highlights.map((item) => (
              <div
                key={item.title}
                className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6"
              >
                <CardHeading>{item.title}</CardHeading>
                <p className="mt-2 text-[14px] leading-[1.6] text-[var(--color-text-muted)]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 3 Core Phase 1 Cleaning Services */}
      <section className="bg-[var(--color-surface)]">
        <Container className="py-16 lg:py-20">
          <Badge tone="emerald">Phase 1 cleaning lineup</Badge>
          <SectionHeading className="mt-2">
            Sofa, mattress &amp; carpet deep cleaning
          </SectionHeading>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {cleaningServices.map((service) => (
              <ServiceCard
                key={service.slug}
                service={service}
                showPrice
                linkLabel="View cleaning details"
              />
            ))}
          </div>
        </Container>
      </section>

      {/* Cleaning Pricing Summary */}
      <section className="border-t border-[var(--color-border)] bg-[var(--color-white)]">
        <Container className="py-16 lg:py-20">
          <Badge tone="emerald">Cleaning rates</Badge>
          <SectionHeading className="mt-2">Guide prices (KES)</SectionHeading>
          <div className="mt-8">
            <PricingTable items={cleaningPrices} caption="Cleaning services guide pricing" />
          </div>

          <div className="mt-8 flex items-start gap-3 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
            <Info
              className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-emerald)]"
              aria-hidden="true"
            />
            <p className="text-[14px] leading-[1.6] text-[var(--color-text-muted)]">
              {cleaningOverviewContent.phaseTwoExpansion}
            </p>
          </div>
        </Container>
      </section>

      <CTABanner
        title="Refresh your sofas, mattresses & carpets"
        description="Book a single item or bundle living room services together for transparent pricing and honest drying guidance."
      />
    </>
  );
}
