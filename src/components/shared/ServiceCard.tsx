import { ArrowRight } from 'lucide-react';
import { ServiceIllustration } from '@/src/components/shared/ServiceIllustration';
import { CardHeading } from '@/src/components/ui/Typography';
import { Link } from '@/src/lib/router';
import type { ServiceRecord } from '@/src/types/site';

export interface ServiceCardProps {
  service: ServiceRecord;
  showPrice?: boolean;
  linkLabel?: string;
}

export function ServiceCard({
  service,
  showPrice = false,
  linkLabel = 'Request a quote',
}: ServiceCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-white)] shadow-[var(--shadow-card)] transition-shadow hover:shadow-[var(--shadow-card-hover)]">
      <Link href={service.route} className="block overflow-hidden">
        <ServiceIllustration
          variant={service.illustration}
          className="aspect-[16/10] w-full transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <Link href={service.route} className="hover:text-[var(--color-emerald)]">
          <CardHeading>{service.title}</CardHeading>
        </Link>

        <p className="mt-2.5 flex-1 text-[14px] leading-[1.6] text-[var(--color-text-muted)]">
          {service.summary}
        </p>

        {showPrice ? (
          <p className="mt-4 text-[13px] text-[var(--color-text-muted)]">
            Guide price{' '}
            <span className="tabular-nums-mono font-semibold text-[var(--color-forest)]">
              {service.startingPriceKes}
            </span>
          </p>
        ) : null}

        <div className="mt-4 pt-1">
          <Link
            href={service.route}
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--color-emerald)] hover:text-[var(--color-emerald-hover)]"
          >
            <span>{linkLabel}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
