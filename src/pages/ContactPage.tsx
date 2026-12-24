import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useMemo } from 'react';
import { HeroSection } from '@/src/components/sections/HeroSection';
import { InstantQuoteForm } from '@/src/components/shared/InstantQuoteForm';
import { Badge } from '@/src/components/ui/Badge';
import { Container } from '@/src/components/ui/Container';
import type { PropertyType } from '@/src/data/quotePricing';
import { buildWhatsAppHref, siteConfig } from '@/src/data/siteConfig';
import { useRouter } from '@/src/lib/router';

export function ContactPage() {
  const { search } = useRouter();

  const initialParams = useMemo(() => {
    const params = new URLSearchParams(search);
    const segmentRaw = params.get('segment');
    const propertyType: PropertyType | '' =
      segmentRaw === 'commercial' || segmentRaw === 'residential' ? segmentRaw : '';
    const estimate = params.get('estimate') ?? '';
    return {
      service: params.get('service') ?? '',
      propertyType,
      notes: estimate ? `Selected from pricing estimator: ${estimate}` : '',
    };
  }, [search]);

  return (
    <>
      <HeroSection
        compact
        kicker="Contact & instant quote"
        title="Get an instant estimate & book cleanly."
        description="Pick only the services you need and choose Residential or Business—our quote form reveals only the relevant fields, calculates a live KES guide total, and prepares a clean WhatsApp or email draft."
        primaryCta={{ label: 'View Guide Prices', href: '/pricing' }}
        secondaryCta={{ label: 'Service Areas', href: '/areas' }}
      />

      <section className="bg-[var(--color-surface)]">
        <Container className="py-16 lg:py-20">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            {/* Progressive Instant Quote Form */}
            <div className="min-w-0 lg:col-span-7">
              <InstantQuoteForm
                key={`${initialParams.service}-${initialParams.propertyType}-${initialParams.notes}`}
                initialService={initialParams.service}
                initialPropertyType={initialParams.propertyType}
                initialNotes={initialParams.notes}
              />
            </div>

            {/* Direct Contact Sidebar */}
            <aside className="min-w-0 space-y-6 lg:col-span-5">
              <div className="rounded-[var(--radius-lg)] border border-[var(--color-forest-border)] bg-[var(--color-forest)] p-6 text-[var(--color-white)] sm:p-7">
                <Badge tone="inverse">Direct contact</Badge>
                <h2 className="mt-2 text-[22px] font-bold">
                  Prefer to call or message right away?
                </h2>
                <p className="mt-2.5 text-[14px] leading-[1.6] text-[var(--color-forest-text-muted)]">
                  Speak directly with our team to check same-day or next-day inspection
                  availability across Nairobi.
                </p>

                <ul className="mt-6 space-y-4 text-[14px]">
                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#6bbf9a]" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-[var(--color-forest-text-muted)]">Phone</p>
                      <a href={siteConfig.phoneHref} className="break-words font-semibold hover:underline">
                        {siteConfig.phoneDisplay}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <MessageCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#6bbf9a]"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-[var(--color-forest-text-muted)]">WhatsApp</p>
                      <a
                        href={buildWhatsAppHref('Hello PEST BUSTERS, I would like a quote.')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="break-words font-semibold hover:underline"
                      >
                        {siteConfig.whatsappDisplay}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#6bbf9a]" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-[var(--color-forest-text-muted)]">Email</p>
                      <a href={siteConfig.emailHref} className="break-all font-semibold hover:underline sm:break-normal">
                        {siteConfig.emailDisplay}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#6bbf9a]" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-[var(--color-forest-text-muted)]">Office</p>
                      <p className="break-words font-semibold">{siteConfig.officeAddress}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#6bbf9a]" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-[var(--color-forest-text-muted)]">Hours</p>
                      <p className="break-words font-semibold">{siteConfig.workingHours}</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-white)] p-6">
                <h3 className="text-[16px] font-bold text-[var(--color-text)]">
                  How our instant estimate works
                </h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-[14px] leading-[1.6] text-[var(--color-text-muted)]">
                  <li>Pest control scales by Residential home size or Commercial sq ft</li>
                  <li>Sofa, mattress, and carpet cleaning calculate per seat or item</li>
                  <li>Select 3 or more services to apply an automatic 10% bundle discount</li>
                  <li>Travel fees adjust automatically by Nairobi zone (Zone A is KES 0)</li>
                </ul>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
