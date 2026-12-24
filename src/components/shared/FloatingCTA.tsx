import { MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppHref, siteConfig } from '@/src/data/siteConfig';

/**
 * Compact floating tap-to-call + WhatsApp action group.
 * Positioned bottom-right with a compact footprint so sticky chrome
 * remains well under 15% of the mobile viewport height.
 */
export function FloatingCTA() {
  const whatsappHref = buildWhatsAppHref(
    'Hello PEST BUSTERS, I would like to request a free quote for pest control or cleaning.'
  );

  return (
    <div
      className="fixed right-4 bottom-4 z-30 flex max-w-[calc(100vw-2rem)] items-center gap-2 sm:right-6 sm:bottom-6"
      aria-label="Quick contact actions"
    >
      <a
        href={siteConfig.phoneHref}
        className="inline-flex h-11 items-center gap-2 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-white)] px-4 text-[13px] font-semibold text-[var(--color-forest)] shadow-[var(--shadow-floating)] hover:bg-[var(--color-surface)]"
        aria-label={`Call ${siteConfig.brandName}`}
      >
        <Phone className="h-4 w-4 text-[var(--color-emerald)]" aria-hidden="true" />
        <span className="hidden sm:inline">Call</span>
      </a>
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--color-emerald)] px-4 text-[13px] font-semibold text-[var(--color-white)] shadow-[var(--shadow-floating)] hover:bg-[var(--color-emerald-hover)]"
        aria-label="Message PEST BUSTERS on WhatsApp"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
