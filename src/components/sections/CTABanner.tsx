import { ButtonLink } from '@/src/components/ui/Button';
import { Container } from '@/src/components/ui/Container';
import { bottomCtaContent } from '@/src/data/home';
import { siteConfig } from '@/src/data/siteConfig';

export interface CTABannerProps {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
}

export function CTABanner({
  title = bottomCtaContent.title,
  description = bottomCtaContent.description,
  primaryLabel = bottomCtaContent.primaryLabel,
  primaryHref = bottomCtaContent.primaryHref,
}: CTABannerProps) {
  return (
    <section className="bg-[var(--color-forest)] text-[var(--color-white)]">
      <Container className="py-16 text-center lg:py-20">
        <h2 className="mx-auto max-w-[22ch] text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.025em]">
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-[54ch] text-[16px] leading-[1.6] text-[var(--color-forest-text-muted)]">
          {description}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <ButtonLink href={primaryHref} variant="white" size="lg">
            {primaryLabel}
          </ButtonLink>
          <ButtonLink href={siteConfig.phoneHref} variant="outline-light" size="lg">
            Call {siteConfig.phoneDisplay}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
