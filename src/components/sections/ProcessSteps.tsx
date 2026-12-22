import { ArrowRight } from 'lucide-react';
import { Badge } from '@/src/components/ui/Badge';
import { Container } from '@/src/components/ui/Container';
import { SectionHeading } from '@/src/components/ui/Typography';
import type { ProcessStep } from '@/src/types/site';

export interface ProcessStepsProps {
  kicker?: string;
  title?: string;
  steps: ProcessStep[];
  surface?: boolean;
}

export function ProcessSteps({
  kicker = 'How it works',
  title = 'Three steps from first call to lasting results',
  steps,
  surface = true,
}: ProcessStepsProps) {
  return (
    <section
      className={
        surface
          ? 'border-y border-[var(--color-border)] bg-[var(--color-surface)]'
          : 'bg-[var(--color-white)]'
      }
    >
      <Container className="py-16 lg:py-22">
        <Badge tone="emerald" className="uppercase tracking-[0.08em]">
          {kicker}
        </Badge>
        <SectionHeading className="mt-2.5 max-w-[26ch]">{title}</SectionHeading>

        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          {steps.map((step, index) => (
            <div key={step.stepNumber} className="relative">
              <div className="flex items-center gap-3">
                <div className="h-[2px] flex-1 bg-[var(--color-emerald)]/75" />
                {index < steps.length - 1 ? (
                  <ArrowRight
                    className="hidden h-4 w-4 shrink-0 text-[var(--color-emerald)] md:block"
                    aria-hidden="true"
                  />
                ) : null}
              </div>
              <p className="mt-5 text-[12px] font-semibold tracking-[0.08em] text-[var(--color-emerald)] uppercase">
                {step.stepNumber}
              </p>
              <h3 className="mt-2 text-[22px] font-bold tracking-[-0.02em] text-[var(--color-text)]">
                {step.title}
              </h3>
              <p className="mt-2.5 max-w-[36ch] text-[15px] leading-[1.65] text-[var(--color-text-muted)]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
