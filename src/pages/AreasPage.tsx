import { MapPin } from 'lucide-react';
import { CTABanner } from '@/src/components/sections/CTABanner';
import { HeroSection } from '@/src/components/sections/HeroSection';
import { Badge } from '@/src/components/ui/Badge';
import { ButtonLink } from '@/src/components/ui/Button';
import { Container } from '@/src/components/ui/Container';
import { BodyText, SectionHeading } from '@/src/components/ui/Typography';
import { serviceAreas } from '@/src/data/home';

export function AreasPage() {
  return (
    <>
      <HeroSection
        compact
        kicker="Service areas"
        title="Serving Nairobi and key neighbouring regions."
        description="Our pest control and deep cleaning technicians cover residential estates, apartment blocks, offices, and shops across greater Nairobi—plus surrounding towns by prior arrangement."
        primaryCta={{ label: 'Check Availability', href: '/contact' }}
        secondaryCta={{ label: 'View Pricing', href: '/pricing' }}
      />

      <section className="bg-[var(--color-surface)]">
        <Container className="py-16 lg:py-20">
          <Badge tone="emerald">Coverage zones</Badge>
          <SectionHeading className="mt-2">Where our teams travel</SectionHeading>
          <BodyText className="mt-3 max-w-[60ch]">
            Not seeing your exact estate listed below? Send us your landmark or area name on
            WhatsApp and we will confirm the next available slot and any travel note upfront.
          </BodyText>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {serviceAreas.map((zone) => (
              <article
                key={zone.region}
                className="flex h-full flex-col rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-white)] p-6 shadow-[var(--shadow-card)]"
              >
                <div className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-emerald)]"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="text-[18px] font-bold text-[var(--color-text)]">
                      {zone.region}
                    </h2>
                    <p className="mt-0.5 text-[13px] font-semibold text-[var(--color-emerald)]">
                      {zone.responseTime}
                    </p>
                  </div>
                </div>

                <ul className="mt-5 grid grid-cols-1 gap-x-3 gap-y-2 text-[14px] text-[var(--color-text-muted)] min-[380px]:grid-cols-2">
                  {zone.estates.map((estate) => (
                    <li key={estate} className="min-w-0 break-words">
                      {estate}
                    </li>
                  ))}
                </ul>

                <p className="mt-auto border-t border-[var(--color-border)] pt-4 text-[13px] leading-[1.55] text-[var(--color-text-muted)]">
                  {zone.schedulingNote}
                </p>
              </article>
            ))}

            {/* Custom Area Inquiry Card */}
            <article className="flex h-full flex-col justify-between rounded-[var(--radius-md)] border border-[var(--color-forest-border)] bg-[var(--color-forest)] p-6 text-[var(--color-white)]">
              <div>
                <Badge tone="inverse">Outside listed zones?</Badge>
                <h2 className="mt-2.5 text-[20px] font-bold">
                  Ask about regional travel
                </h2>
                <p className="mt-3 text-[14px] leading-[1.6] text-[var(--color-forest-text-muted)]">
                  For larger family homes, hospitality properties, or commercial sites outside
                  Nairobi, we schedule dedicated day trips with transparent transport costs
                  quoted in advance.
                </p>
              </div>
              <div className="mt-6">
                <ButtonLink href="/contact" variant="white" size="md">
                  Confirm My Area
                </ButtonLink>
              </div>
            </article>
          </div>
        </Container>
      </section>

      <CTABanner
        title="Ready to book in your neighbourhood?"
        description="Tell us your estate, preferred day, and service needed—we will confirm timing with zero guesswork."
      />
    </>
  );
}
