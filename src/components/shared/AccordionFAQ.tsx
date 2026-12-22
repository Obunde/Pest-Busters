import { Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import type { FAQItem } from '@/src/types/site';

export interface AccordionFAQProps {
  items: FAQItem[];
  defaultOpenIndex?: number | null;
}

export function AccordionFAQ({ items, defaultOpenIndex = 0 }: AccordionFAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);

  return (
    <div className="divide-y divide-[var(--color-border)] border-t border-b border-[var(--color-border)]">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `faq-panel-${item.id}`;
        const buttonId = `faq-trigger-${item.id}`;

        return (
          <div key={item.id}>
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left hover:text-[var(--color-forest)]"
            >
              <span className="text-[16px] font-semibold leading-[1.4] text-[var(--color-text)]">
                {item.question}
              </span>
              <span
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[var(--color-emerald)]"
                aria-hidden="true"
              >
                {isOpen ? (
                  <Minus className="h-4 w-4" />
                ) : (
                  <Plus className="h-4 w-4" />
                )}
              </span>
            </button>
            {isOpen ? (
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="pb-5 pr-10 text-[15px] leading-[1.65] text-[var(--color-text-muted)]"
              >
                {item.answer}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
