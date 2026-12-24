import { Info } from 'lucide-react';
import { CTABanner } from '@/src/components/sections/CTABanner';
import { HeroSection } from '@/src/components/sections/HeroSection';
import { PricingTable } from '@/src/components/shared/PricingTable';
import { ServiceCard } from '@/src/components/shared/ServiceCard';
import { TrustBadges } from '@/src/components/shared/TrustBadges';
import { Badge } from '@/src/components/ui/Badge';
import { ButtonLink } from '@/src/components/ui/Button';
import { Container } from '@/src/components/ui/Container';
import { BodyText, SectionHeading } from '@/src/components/ui/Typography';
import { cleaningServices } from '@/src/data/cleaningServices';
import { pestServices } from '@/src/data/pestServices';
import { priceItems } from '@/src/data/pricing';
import { Link } from '@/src/lib/router';

export function ServicesPage() {
  const summaryPricing = priceItems.slice(0, 6);

  return (
    <>
      <HeroSection
        compact
        kicker="All Phase 1 services"
        title="Pest control, fumigation & deep cleaning."
        description="Explore every Phase 1 service we offer across Nairobi and surrounding towns—from targeted bed bug, cockroach, and mosquito control to deep sofa, mattress, and carpet cleaning."
        primaryCta={{ label: 'Get a Free Quote', href: '/contact' }}
        secondaryCta={{ label: 'View Price List', href: '/pricing' }}
      />

      {/* Pest Control & Fumigation */}
      <section className="bg-[var(--color-surface)]">
        <Container className="py-16 lg:py-20">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Badge tone="emerald">Pest control &amp; fumigation</Badge>
              <SectionHeading className="mt-2">
                Inspection-led pest treatments
              </SectionHeading>
            </div>
            <p className="text-[14px] text-[var(--color-text-muted)]">
              4 core services · Phase 1
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {pestServices.map((service) => (
              <ServiceCard
                key={service.slug}
                service={service}
                showPrice
                linkLabel="View details"
              />
            ))}
          </div>
        </Container>
      </section>

      {/* Cleaning Services */}
      <section className="border-y border-[var(--color-border)] bg-[var(--color-white)]">
        <Container className="py-16 lg:py-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Badge tone="emerald">Cleaning services</Badge>
              <SectionHeading className="mt-2">
                Deep upholstery, mattress &amp; carpet care
              </SectionHeading>
            </div>
            <Link
              href="/cleaning/overview"
              className="text-[14px] font-semibold text-[var(--color-emerald)] hover:text-[var(--color-emerald-hover)]"
            >
              Visit Cleaning Overview hub →
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {cleaningServices.map((service) => (
              <ServiceCard
                key={service.slug}
                service={service}
                showPrice
                linkLabel="View details"
              />
            ))}
          </div>
        </Container>
      </section>

      {/* Pricing Summary */}
      <section className="bg-[var(--color-surface)]">
        <Container className="py-16 lg:py-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Badge tone="emerald">Pricing summary</Badge>
              <SectionHeading className="mt-2">
                Editable KES starting guide rates
              </SectionHeading>
              <BodyText className="mt-2 max-w-[58ch]">
                Every quote is confirmed in writing once we review room count, fabric size,
                or compound area.
              </BodyText>
            </div>
            <ButtonLink href="/pricing" variant="forest" size="sm">
              Full Price List &amp; Packages
            </ButtonLink>
          </div>

          <div className="mt-8">
            <PricingTable items={summaryPricing} caption="Summary guide pricing table" />
          </div>
        </Container>
      </section>

      {/* Trust & Phase 2 Roadmap */}
      <section className="bg-[var(--color-white)]">
        <Container className="py-16 lg:py-20">
          <TrustBadges />

          <div className="mt-10 flex items-start gap-3 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
            <Info
              className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-emerald)]"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <h3 className="text-[16px] font-bold text-[var(--color-text)]">
                Planned Phase 2 expansion
              </h3>
              <p className="mt-1.5 text-[14px] leading-[1.65] text-[var(--color-text-muted)]">
                Future expansion services—Termite Control, Rodent Control, Ants/Fleas/Spiders,
                Specialised Removals, Commercial Pest Contracts, Office Cleaning, and
                Post-Construction Cleaning—are already supported by our data-driven architecture.
                Contact us directly if you have an enquiry for any of these services.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <CTABanner />
    </>
  );
}
