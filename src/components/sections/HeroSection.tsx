import { ServiceIllustration } from '@/src/components/shared/ServiceIllustration';
import { Badge } from '@/src/components/ui/Badge';
import { ButtonLink } from '@/src/components/ui/Button';
import { Container } from '@/src/components/ui/Container';
import { BodyText, DisplayHeading } from '@/src/components/ui/Typography';
import type { IllustrationKey } from '@/src/types/site';

export interface HeroSectionProps {
  kicker: string;
  title: string;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  illustration?: IllustrationKey;
  compact?: boolean;
}

export function HeroSection({
  kicker,
  title,
  description,
  primaryCta,
  secondaryCta,
  illustration,
  compact = false,
}: HeroSectionProps) {
  return (
    <section className="bg-[var(--color-forest)] text-[var(--color-white)]">
      <Container className={compact ? 'py-14 lg:py-20' : 'py-16 lg:py-24'}>
        {illustration ? (
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="min-w-0 lg:col-span-6">
              <Badge tone="inverse" className="uppercase tracking-[0.09em]">
                {kicker}
              </Badge>
              <DisplayHeading inverse className="mt-4 max-w-[14ch]">
                {title}
              </DisplayHeading>
              <BodyText inverse className="mt-6 max-w-[48ch] text-[16px]">
                {description}
              </BodyText>
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <ButtonLink href={primaryCta.href} variant="primary" size="lg">
                  {primaryCta.label}
                </ButtonLink>
                {secondaryCta ? (
                  <ButtonLink href={secondaryCta.href} variant="white" size="lg">
                    {secondaryCta.label}
                  </ButtonLink>
                ) : null}
              </div>
            </div>

            <div className="min-w-0 lg:col-span-6">
              <ServiceIllustration
                variant={illustration}
                className="aspect-[4/3] w-full shadow-[0_18px_40px_rgba(16,50,39,0.28)] lg:aspect-[13/10]"
              />
            </div>
          </div>
        ) : (
          <div className="max-w-[760px]">
            <Badge tone="inverse">{kicker}</Badge>
            <DisplayHeading inverse className="mt-3">
              {title}
            </DisplayHeading>
            <BodyText inverse className="mt-5 max-w-[60ch] text-[16px]">
              {description}
            </BodyText>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <ButtonLink href={primaryCta.href} variant="primary" size="md">
                {primaryCta.label}
              </ButtonLink>
              {secondaryCta ? (
                <ButtonLink href={secondaryCta.href} variant="white" size="md">
                  {secondaryCta.label}
                </ButtonLink>
              ) : null}
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
