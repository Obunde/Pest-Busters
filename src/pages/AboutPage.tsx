import { CheckCircle2, ClipboardCheck, ShieldAlert, ShieldCheck } from 'lucide-react';
import { CTABanner } from '@/src/components/sections/CTABanner';
import { HeroSection } from '@/src/components/sections/HeroSection';
import { ProcessSteps } from '@/src/components/sections/ProcessSteps';
import { TrustBadges } from '@/src/components/shared/TrustBadges';
import { Badge } from '@/src/components/ui/Badge';
import { Container } from '@/src/components/ui/Container';
import { BodyText, SectionHeading } from '@/src/components/ui/Typography';
import { processSteps } from '@/src/data/home';
import { siteConfig } from '@/src/data/siteConfig';

export function AboutPage() {
  return (
    <>
      <HeroSection
        compact
        kicker="About us & licensing"
        title="Careful work built on honest inspection."
        description="PEST BUSTERS serves households and businesses with plain-language quoting, responsible product selection, and practical prevention advice—never rushed blanket spraying."
        primaryCta={{ label: 'Get a Free Quote', href: '/contact' }}
        secondaryCta={{ label: 'Explore Services', href: '/services' }}
      />

      {/* Story & Approach */}
      <section className="bg-[var(--color-white)]">
        <Container className="py-16 lg:py-20">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Badge tone="emerald">Our philosophy</Badge>
              <SectionHeading className="mt-2">
                Respect for the people, pets and spaces we treat
              </SectionHeading>
              <BodyText className="mt-4">
                Every property is different—a ground-floor apartment with damp drains faces
                different pest risks than a sunlit family home or a busy office kitchen. That
                is why we inspect first, identify the root cause, and recommend only the
                treatment or deep cleaning you genuinely need.
              </BodyText>
              <BodyText className="mt-4">
                We keep communication straightforward before, during, and after every visit:
                what product or method we are using, how long you need to air out or allow
                fabrics to dry, and simple prevention habits that make results last.
              </BodyText>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-6">
              <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
                <ClipboardCheck className="h-5 w-5 text-[var(--color-emerald)]" aria-hidden="true" />
                <h3 className="mt-3 text-[16px] font-bold text-[var(--color-text)]">
                  No rushed guesswork
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[var(--color-text-muted)]">
                  We examine seams, hinges, drains, and upholstery fibre types before choosing
                  any application.
                </p>
              </div>
              <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
                <ShieldCheck className="h-5 w-5 text-[var(--color-emerald)]" aria-hidden="true" />
                <h3 className="mt-3 text-[16px] font-bold text-[var(--color-text)]">
                  Written scope upfront
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[var(--color-text-muted)]">
                  You know the exact KES guide quote, preparation steps, and re-entry window
                  before booking.
                </p>
              </div>
              <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:col-span-2">
                <CheckCircle2 className="h-5 w-5 text-[var(--color-emerald)]" aria-hidden="true" />
                <h3 className="mt-3 text-[16px] font-bold text-[var(--color-text)]">
                  Clean handovers for homes &amp; commercial sites
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[var(--color-text-muted)]">
                  Technicians wear appropriate PPE, protect adjacent surfaces, and leave clear
                  post-visit guidance for your household or staff.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* PCPB-Style Compliance Callout (No fabricated cert numbers) */}
      <section className="border-y border-[var(--color-border)] bg-[var(--color-surface)]">
        <Container className="py-16 lg:py-20">
          <div className="rounded-[var(--radius-lg)] border border-[var(--color-border-strong)] bg-[var(--color-white)] p-7 lg:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div className="min-w-0 max-w-[68ch]">
                <div className="inline-flex items-center gap-2 text-[13px] font-semibold text-[var(--color-emerald)]">
                  <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Licensing &amp; safety compliance</span>
                </div>
                <SectionHeading className="mt-2">
                  Committed to PCPB-aligned standards
                </SectionHeading>
                <BodyText className="mt-3">{siteConfig.complianceNotice}</BodyText>
              </div>

              <div className="w-full min-w-0 shrink-0 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 lg:w-[320px]">
                <p className="text-[12px] font-semibold text-[var(--color-text-muted)]">
                  Compliance placeholders (update before launch)
                </p>
                <dl className="mt-3 space-y-2.5 text-[14px]">
                  <div>
                    <dt className="text-[var(--color-text-muted)]">Business Registration</dt>
                    <dd className="font-semibold text-[var(--color-text)]">
                      [To be inserted]
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[var(--color-text-muted)]">
                      PCPB Registration / License
                    </dt>
                    <dd className="font-semibold text-[var(--color-text)]">
                      [To be inserted — no fabricated number]
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[var(--color-text-muted)]">Public Liability / Insurance</dt>
                    <dd className="font-semibold text-[var(--color-text)]">
                      [Optional — add if held]
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>

          <div className="mt-10">
            <TrustBadges />
          </div>
        </Container>
      </section>

      <ProcessSteps steps={processSteps} surface={false} />

      <CTABanner />
    </>
  );
}
