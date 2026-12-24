import {
  ArrowLeft,
  CalendarClock,
  Check,
  Clock,
  Info,
  ShieldCheck,
} from 'lucide-react';
import { CTABanner } from '@/src/components/sections/CTABanner';
import { AccordionFAQ } from '@/src/components/shared/AccordionFAQ';
import { ServiceCard } from '@/src/components/shared/ServiceCard';
import { ServiceIllustration } from '@/src/components/shared/ServiceIllustration';
import { Badge } from '@/src/components/ui/Badge';
import { ButtonLink } from '@/src/components/ui/Button';
import { Container } from '@/src/components/ui/Container';
import { BodyText, DisplayHeading, SectionHeading } from '@/src/components/ui/Typography';
import { getServicesBySlugs } from '@/src/data/servicesIndex';
import { buildWhatsAppHref, siteConfig } from '@/src/data/siteConfig';
import { Link } from '@/src/lib/router';
import type { ServiceRecord } from '@/src/types/site';

export interface ServiceDetailLayoutProps {
  service: ServiceRecord;
}

/**
 * Shared Tier 3 template reused by ALL Phase 1 pest control and cleaning
 * service detail pages. Adding a Phase 2 service only requires appending a
 * data entry in `pestServices.ts` or `cleaningServices.ts`.
 */
export function ServiceDetailLayout({ service }: ServiceDetailLayoutProps) {
  const relatedServices = getServicesBySlugs(service.relatedSlugs);
  const backHref =
    service.category === 'cleaning' ? '/cleaning/overview' : '/services';
  const backLabel =
    service.category === 'cleaning' ? 'Back to Cleaning Services' : 'Back to All Services';
  const whatsappHref = buildWhatsAppHref(
    `Hello PEST BUSTERS, I would like a quote for ${service.title}.`
  );

  return (
    <>
      {/* Split Forest Hero */}
      <section className="bg-[var(--color-forest)] text-[var(--color-white)]">
        <Container className="py-12 lg:py-18">
          <Link
            href={backHref}
            className="inline-flex items-center gap-2 text-[13px] font-medium text-[var(--color-forest-text-muted)] hover:text-[var(--color-white)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{backLabel}</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:col-span-6">
              <Badge tone="inverse">{service.kicker}</Badge>
              <DisplayHeading inverse className="mt-3">
                {service.title}
              </DisplayHeading>
              <BodyText inverse className="mt-5 max-w-[52ch] text-[16px]">
                {service.heroDescription}
              </BodyText>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <ButtonLink
                  href={`/contact?service=${service.slug}`}
                  variant="primary"
                  size="lg"
                >
                  Request a Free Quote
                </ButtonLink>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-[var(--radius-sm)] border border-[var(--color-forest-border)] px-5 py-3 text-[15px] font-semibold text-[var(--color-white)] hover:bg-[var(--color-forest-dark)]"
                >
                  Ask on WhatsApp
                </a>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-6">
              <ServiceIllustration
                variant={service.illustration}
                className="aspect-[16/10] w-full rounded-[var(--radius-lg)] shadow-[0_18px_40px_rgba(16,50,39,0.28)]"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* At-a-glance facts strip */}
      <section className="border-b border-[var(--color-border)] bg-[var(--color-surface)]">
        <Container className="py-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="text-[12px] font-semibold text-[var(--color-text-muted)]">
                Guide starting price
              </p>
              <p className="tabular-nums-mono mt-1 text-[20px] font-bold text-[var(--color-forest)]">
                {service.startingPriceKes}
              </p>
              <p className="mt-1 text-[12px] text-[var(--color-text-muted)]">
                {service.startingPriceNote}
              </p>
            </div>
            <div>
              <p className="flex items-center gap-1.5 text-[12px] font-semibold text-[var(--color-text-muted)]">
                <Clock className="h-3.5 w-3.5 text-[var(--color-emerald)]" aria-hidden="true" />
                <span>Typical visit duration</span>
              </p>
              <p className="mt-1 text-[15px] font-bold text-[var(--color-text)]">
                {service.durationEstimate}
              </p>
            </div>
            <div>
              <p className="flex items-center gap-1.5 text-[12px] font-semibold text-[var(--color-text-muted)]">
                <ShieldCheck
                  className="h-3.5 w-3.5 text-[var(--color-emerald)]"
                  aria-hidden="true"
                />
                <span>Re-entry / drying</span>
              </p>
              <p className="mt-1 text-[14px] font-semibold text-[var(--color-text)]">
                {service.reEntryGuidance}
              </p>
            </div>
            <div>
              <p className="flex items-center gap-1.5 text-[12px] font-semibold text-[var(--color-text-muted)]">
                <CalendarClock
                  className="h-3.5 w-3.5 text-[var(--color-emerald)]"
                  aria-hidden="true"
                />
                <span>Follow-up rhythm</span>
              </p>
              <p className="mt-1 text-[14px] font-semibold text-[var(--color-text)]">
                {service.followUpWindow}
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Signs / Scope + What's Included */}
      <section className="bg-[var(--color-white)]">
        <Container className="py-16 lg:py-20">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Badge tone="emerald">Inspection scope</Badge>
              <SectionHeading className="mt-2">{service.signsOrScopeHeading}</SectionHeading>
              <ul className="mt-6 space-y-3.5">
                {service.signsOrScope.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-[15px] text-[var(--color-text)]">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[var(--color-emerald)]"
                      aria-hidden="true"
                    />
                    <span className="leading-[1.6]">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <Badge tone="emerald">What is included</Badge>
              <SectionHeading className="mt-2">
                How we carry out {service.shortTitle.toLowerCase()}
              </SectionHeading>
              <div className="mt-6 space-y-4">
                {service.whatsIncluded.map((step, index) => (
                  <div
                    key={step.title}
                    className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6"
                  >
                    <p className="text-[12px] font-semibold text-[var(--color-emerald)]">
                      0{index + 1}.
                    </p>
                    <h3 className="mt-1 text-[18px] font-bold text-[var(--color-text)]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-[1.65] text-[var(--color-text-muted)]">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Preparation & Safety / Re-entry Guidance */}
      <section className="border-y border-[var(--color-border)] bg-[var(--color-surface)]">
        <Container className="py-16 lg:py-20">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-white)] p-7">
              <Badge tone="emerald">Before we arrive</Badge>
              <h2 className="mt-2 text-[22px] font-bold text-[var(--color-text)]">
                Preparation checklist
              </h2>
              <ul className="mt-5 space-y-3 text-[15px] text-[var(--color-text-muted)]">
                {service.prepChecklist.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[var(--color-emerald)]"
                      aria-hidden="true"
                    />
                    <span className="leading-[1.6]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[var(--radius-md)] border border-[var(--color-forest-border)] bg-[var(--color-forest)] p-7 text-[var(--color-white)]">
              <Badge tone="inverse">After treatment</Badge>
              <h2 className="mt-2 text-[22px] font-bold text-[var(--color-white)]">
                Safety &amp; re-entry guidance
              </h2>
              <ul className="mt-5 space-y-3 text-[15px] text-[var(--color-forest-text-muted)]">
                {service.safetyGuidance.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <ShieldCheck
                      className="mt-1 h-4 w-4 shrink-0 text-[#6bbf9a]"
                      aria-hidden="true"
                    />
                    <span className="leading-[1.6]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Editable KES Guide Pricing Table */}
      <section className="bg-[var(--color-white)]">
        <Container className="py-16 lg:py-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Badge tone="emerald">Transparent guide rates</Badge>
              <SectionHeading className="mt-2">
                {service.shortTitle} pricing guide
              </SectionHeading>
            </div>
            <ButtonLink href="/pricing" variant="outline-dark" size="sm">
              View Full Price List
            </ButtonLink>
          </div>

          <div className="mt-8 w-full max-w-full min-w-0 overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-white)]">
            <div className="w-full max-w-full overflow-x-auto">
              <table className="w-full min-w-[480px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[var(--color-border)] bg-[var(--color-surface)]">
                    <th className="px-5 py-3.5 text-[13px] font-semibold text-[var(--color-text)]">
                      Property / Item Size
                    </th>
                    <th className="px-5 py-3.5 text-[13px] font-semibold text-[var(--color-text)]">
                      Basis
                    </th>
                    <th className="px-5 py-3.5 text-right text-[13px] font-semibold text-[var(--color-text)]">
                      Guide Price
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {service.pricingBreakdown.map((row) => (
                    <tr
                      key={row.label}
                      className="border-b border-[var(--color-border)] last:border-b-0"
                    >
                      <td className="px-5 py-4">
                        <p className="text-[14px] font-semibold text-[var(--color-text)]">
                          {row.label}
                        </p>
                        {row.note ? (
                          <p className="mt-1 text-[13px] text-[var(--color-text-muted)]">
                            {row.note}
                          </p>
                        ) : null}
                      </td>
                      <td className="px-5 py-4 text-[14px] text-[var(--color-text-muted)]">
                        {row.unit}
                      </td>
                      <td className="px-5 py-4 text-right whitespace-nowrap">
                        <span className="tabular-nums-mono text-[14px] font-semibold text-[var(--color-forest)]">
                          {row.priceKes}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="mt-4 text-[13px] text-[var(--color-text-muted)]">
            {siteConfig.pricingDisclaimer}
          </p>

          {service.phaseTwoNote ? (
            <div className="mt-6 flex items-start gap-3 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
              <Info
                className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-emerald)]"
                aria-hidden="true"
              />
              <p className="text-[14px] leading-[1.6] text-[var(--color-text-muted)]">
                {service.phaseTwoNote}
              </p>
            </div>
          ) : null}
        </Container>
      </section>

      {/* Service-specific FAQs */}
      <section className="border-t border-[var(--color-border)] bg-[var(--color-surface)]">
        <Container className="py-16 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Badge tone="emerald">Common questions</Badge>
              <SectionHeading className="mt-2">
                {service.shortTitle} FAQs
              </SectionHeading>
              <BodyText className="mt-3">
                Need clarification before scheduling? Message us or check the full FAQ &amp;
                policy hub.
              </BodyText>
              <div className="mt-5">
                <Link
                  href="/faqs"
                  className="text-[14px] font-semibold text-[var(--color-emerald)] hover:text-[var(--color-emerald-hover)]"
                >
                  Browse all FAQs &amp; policies →
                </Link>
              </div>
            </div>
            <div className="lg:col-span-8">
              <AccordionFAQ items={service.faqs} defaultOpenIndex={0} />
            </div>
          </div>
        </Container>
      </section>

      {/* Related Services */}
      {relatedServices.length > 0 ? (
        <section className="bg-[var(--color-white)]">
          <Container className="py-16 lg:py-20">
            <Badge tone="emerald">Related services</Badge>
            <SectionHeading className="mt-2">Often booked alongside</SectionHeading>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {relatedServices.map((related) => (
                <ServiceCard
                  key={related.slug}
                  service={related}
                  showPrice
                  linkLabel="Explore service"
                />
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      <CTABanner
        title={`Need ${service.shortTitle.toLowerCase()}?`}
        description="Share your property size and location for a plain-language written quote and earliest inspection slot."
        primaryLabel={`Quote for ${service.shortTitle}`}
        primaryHref={`/contact?service=${service.slug}`}
      />
    </>
  );
}
