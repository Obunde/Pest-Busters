/**
 * Central site configuration for PEST BUSTERS.
 *
 * Replace bracketed contact placeholders with verified business details
 * prior to final production launch.
 */
export const siteConfig = {
  brandName: 'PEST BUSTERS',
  tagline: 'Pest control, fumigation and professional cleaning for homes and businesses.',
  clientName: 'Samuel Mwangi',
  preparedBy: 'Eugene Obunde',
  domain: 'https://pestbusters.co.ke',
  phoneDisplay: '[Phone number]',
  phoneHref: 'tel:+254700000000',
  whatsappNumber: '254700000000',
  whatsappDisplay: '[WhatsApp number]',
  emailDisplay: '[Email address]',
  emailHref: 'mailto:info@pestbusters.co.ke',
  officeAddress: '[Office address, Nairobi]',
  workingHours: '[Working hours: e.g., Mon–Sat, 8:00 AM – 6:00 PM]',
  emergencyNote: 'After-hours and weekend visits available by prior arrangement.',
  copyrightYear: new Date().getFullYear(),
  complianceNotice:
    'Pest control products and application procedures follow Pest Control Products Board (PCPB) label directions and safety standards. Replace with verified business registration and PCPB licensing details before launch.',
  pricingDisclaimer:
    'All KES figures shown across this site are editable Phase 1 guide prices. Final quotes are confirmed in writing after a brief property assessment or on-site inspection.',
} as const;

export function buildWhatsAppHref(customMessage: string): string {
  const encoded = encodeURIComponent(customMessage);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encoded}`;
}
