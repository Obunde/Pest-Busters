import { CheckCircle2, ClipboardCheck, FileText, Shield } from 'lucide-react';
import { trustValues } from '@/src/data/home';

const icons = [ClipboardCheck, Shield, FileText, CheckCircle2];

export function TrustBadges() {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {trustValues.map((item, idx) => {
        const Icon = icons[idx % icons.length];
        return (
          <div
            key={item.title}
            className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
          >
            <Icon className="h-5 w-5 text-[var(--color-emerald)]" aria-hidden="true" />
            <h3 className="mt-3 text-[15px] font-bold text-[var(--color-text)]">
              {item.title}
            </h3>
            <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[var(--color-text-muted)]">
              {item.detail}
            </p>
          </div>
        );
      })}
    </div>
  );
}
