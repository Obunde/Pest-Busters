import { ArrowRight } from 'lucide-react';
import { Link } from '@/src/lib/router';
import type { PriceItem } from '@/src/types/site';

export interface PricingTableProps {
  items: PriceItem[];
  caption?: string;
}

export function PricingTable({ items, caption }: PricingTableProps) {
  return (
    <div className="w-full max-w-full min-w-0 overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-white)] shadow-[var(--shadow-card)]">
      <div className="w-full max-w-full overflow-x-auto">
        <table className="w-full min-w-[600px] border-collapse text-left">
          {caption ? (
            <caption className="sr-only">{caption}</caption>
          ) : null}
          <thead>
            <tr className="border-b border-[var(--color-border)] bg-[var(--color-surface)]">
              <th className="px-5 py-3.5 text-[13px] font-semibold text-[var(--color-text)]">
                Service
              </th>
              <th className="px-5 py-3.5 text-[13px] font-semibold text-[var(--color-text)]">
                Scope
              </th>
              <th className="px-5 py-3.5 text-[13px] font-semibold text-[var(--color-text)]">
                Guide Price (KES)
              </th>
              <th className="px-5 py-3.5 text-right text-[13px] font-semibold text-[var(--color-text)]">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr
                key={item.id}
                className="border-b border-[var(--color-border)] last:border-b-0 hover:bg-[var(--color-surface)]/55"
              >
                <td className="px-5 py-4 align-top">
                  <p className="text-[14px] font-semibold text-[var(--color-text)]">
                    {item.serviceName}
                  </p>
                  <p className="mt-1 text-[13px] text-[var(--color-text-muted)]">
                    {item.notes}
                  </p>
                </td>
                <td className="px-5 py-4 align-top text-[14px] text-[var(--color-text-muted)]">
                  {item.scope}
                </td>
                <td className="px-5 py-4 align-top whitespace-nowrap">
                  <span className="tabular-nums-mono text-[14px] font-semibold text-[var(--color-forest)]">
                    {item.priceLabel}
                  </span>
                </td>
                <td className="px-5 py-4 text-right align-top whitespace-nowrap">
                  <Link
                    href={item.route}
                    className="inline-flex items-center gap-1 text-[13px] font-semibold text-[var(--color-emerald)] hover:text-[var(--color-emerald-hover)]"
                  >
                    <span>View / Quote</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
