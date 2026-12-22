import { CTABanner } from '@/src/components/sections/CTABanner';
import { HeroSection } from '@/src/components/sections/HeroSection';
import { ProcessSteps } from '@/src/components/sections/ProcessSteps';
import { AccordionFAQ } from '@/src/components/shared/AccordionFAQ';
import { ServiceCard } from '@/src/components/shared/ServiceCard';
import { ServiceIllustration } from '@/src/components/shared/ServiceIllustration';
import { Badge } from '@/src/components/ui/Badge';
import { ButtonLink } from '@/src/components/ui/Button';
import { Container } from '@/src/components/ui/Container';
import { BodyText, CardHeading, SectionHeading } from '@/src/components/ui/Typography';
import { homepageFaqs } from '@/src/data/faqs';
import {
  audienceSegments,
  homeHeroContent,
  homepageFeaturedSlugs,
  processSteps,
  testimonialDisclaimer,
  testimonialPlaceholders,
  whyChooseContent,
} from '@/src/data/home';
import { getServicesBySlugs } from '@/src/data/servicesIndex';
import { Link } from '@/src/lib/router';

export function HomePage() {
  const featuredServices = getServicesBySlugs(homepageFeaturedSlugs);

  return (
    <>
      {/* Band 2: Split Forest Hero */}
      <HeroSection
        kicker={homeHeroContent.kicker}
        title={homeHeroContent.title}
        description={homeHeroContent.description}
        primaryCta={homeHeroContent.primaryCta}
        secondaryCta={homeHeroContent.secondaryCta}
        illustration="hero-technician"
      />

      {/* Band 3: 3x2 Services Grid on --color-surface */}
      <section className="border-b border-[var(--color-border)] bg-[var(--color-surface)]">
        <Container className="py-16 lg:py-22">
          <Badge tone="emerald" className="uppercase tracking-[0.08em]">
            Our services
          </Badge>
          <SectionHeading className="mt-2.5">
            Treatment and cleaning for every space
          </SectionHeading>
          <BodyText className="mt-3 max-w-[54ch]">
            Pick one service or a full plan. Every job starts with an inspection, so we treat
            what is actually there.
          </BodyText>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-6 text-[14px]">
            <Link
              href="/pest-control/residential-fumigation"
              className="font-semibold text-[var(--color-emerald)] hover:text-[var(--color-emerald-hover)]"
            >
              Need whole-home residential fumigation? →
            </Link>
            <Link
              href="/services"
              className="font-semibold text-[var(--color-forest)] hover:text-[var(--color-emerald)]"
            >
              View all services &amp; guide prices →
            </Link>
          </div>
        </Container>
      </section>

      {/* Band 4: Why Choose Us Asymmetric Split */}
      <section className="bg-[var(--color-white)]">
        <Container className="py-16 lg:py-22">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Badge tone="emerald" className="uppercase tracking-[0.08em]">
                {whyChooseContent.kicker}
              </Badge>
              <SectionHeading className="mt-2.5">
                {whyChooseContent.title}
              </SectionHeading>
              <BodyText className="mt-4 max-w-[42ch]">
                {whyChooseContent.description}
              </BodyText>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
              {whyChooseContent.items.map((item) => (
                <div
                  key={item.title}
                  className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6"
                >
                  <CardHeading>{item.title}</CardHeading>
                  <p className="mt-2.5 text-[14px] leading-[1.6] text-[var(--color-text-muted)]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Band 5: 3-Step Process */}
      <ProcessSteps steps={processSteps} />

      {/* Band 6: Residential & Commercial Split Cards */}
      <section className="bg-[var(--color-white)]">
        <Container className="py-16 lg:py-22">
          <Badge tone="emerald" className="uppercase tracking-[0.08em]">
            Who we serve
          </Badge>
          <SectionHeading className="mt-2.5">
            Homes and businesses, served with care
          </SectionHeading>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {audienceSegments.map((segment) => {
              const isForest = segment.variant === 'forest';
              return (
                <article
                  key={segment.id}
                  className={`flex h-full flex-col overflow-hidden rounded-[var(--radius-lg)] border ${
                    isForest
                      ? 'border-[var(--color-forest-border)] bg-[var(--color-forest)] text-[var(--color-white)]'
                      : 'border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)]'
                  }`}
                >
                  <div className="p-4 pb-0">
                    <ServiceIllustration
                      variant={segment.illustration}
                      className="aspect-[16/8.5] w-full rounded-[var(--radius-md)]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-7">
                    <Badge
                      tone={isForest ? 'inverse' : 'emerald'}
                      className="uppercase tracking-[0.08em]"
                    >
                      {segment.kicker}
                    </Badge>
                    <h3
                      className={`mt-2.5 text-[clamp(1.4rem,2.2vw,1.8rem)] font-bold leading-[1.2] tracking-[-0.02em] ${
                        isForest ? 'text-[var(--color-white)]' : 'text-[var(--color-text)]'
                      }`}
                    >
                      {segment.title}
                    </h3>

                    <ul
                      className={`mt-4 flex-1 list-disc space-y-2 pl-5 text-[15px] leading-[1.55] ${
                        isForest
                          ? 'text-[var(--color-forest-text-muted)]'
                          : 'text-[var(--color-text-muted)]'
                      }`}
                    >
                      {segment.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>

                    <div className="mt-7">
                      <ButtonLink
                        href={segment.ctaHref}
                        variant={isForest ? 'white' : 'forest'}
                        size="md"
                      >
                        {segment.ctaLabel}
                      </ButtonLink>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Band 7: Testimonials (honest placeholder cards matching mockup) */}
      <section className="border-y border-[var(--color-border)] bg-[var(--color-surface)]">
        <Container className="py-16 lg:py-22">
          <Badge tone="emerald" className="uppercase tracking-[0.08em]">
            Testimonials
          </Badge>
          <SectionHeading className="mt-2.5">What customers say about us</SectionHeading>
          <p className="mt-2.5 max-w-[68ch] text-[13px] italic text-[var(--color-text-muted)]">
            [{testimonialDisclaimer}]
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {testimonialPlaceholders.map((item) => (
              <figure
                key={item.id}
                className="flex h-full flex-col justify-between rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-white)] p-6 shadow-[var(--shadow-card)]"
              >
                <blockquote className="text-[15px] leading-[1.65] text-[var(--color-text-muted)]">
                  {item.quote}
                </blockquote>
                <figcaption className="mt-8">
                  <p className="text-[14px] font-bold text-[var(--color-text)]">
                    {item.author}
                  </p>
                  <p className="mt-0.5 text-[13px] text-[var(--color-text-muted)]">
                    {item.meta}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      {/* Band 8: Split FAQ Accordion */}
      <section className="bg-[var(--color-white)]">
        <Container className="py-16 lg:py-22">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <Badge tone="emerald" className="uppercase tracking-[0.08em]">
                FAQ
              </Badge>
              <SectionHeading className="mt-2.5">
                Frequently asked questions
              </SectionHeading>
              <BodyText className="mt-4 max-w-[34ch]">
                Can&apos;t find your answer here? Contact our team and we&apos;ll be glad to
                help.
              </BodyText>
              <div className="mt-5">
                <Link
                  href="/faqs"
                  className="text-[14px] font-semibold text-[var(--color-emerald)] hover:text-[var(--color-emerald-hover)]"
                >
                  View all FAQs &amp; policies →
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8">
              <AccordionFAQ items={homepageFaqs} defaultOpenIndex={0} />
            </div>
          </div>
        </Container>
      </section>

      {/* Band 9: Bottom Forest CTA Banner */}
      <CTABanner />
    </>
  );
}
