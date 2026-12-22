import type { ReactNode } from 'react';

export type BadgeTone = 'emerald' | 'inverse' | 'muted';

const toneClasses: Record<BadgeTone, string> = {
  emerald: 'text-[var(--color-emerald)]',
  inverse: 'text-[var(--color-forest-text-muted)]',
  muted: 'text-[var(--color-text-muted)]',
};

export interface BadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}

/**
 * Unboxed editorial kicker label (follows zero-pill discipline — clean typography
 * with subtle tracking rather than rounded capsule badges).
 */
export function Badge({ children, tone = 'emerald', className = '' }: BadgeProps) {
  return (
    <p
      className={`text-[13px] font-semibold tracking-[0.03em] leading-snug ${toneClasses[tone]} ${className}`}
    >
      {children}
    </p>
  );
}
