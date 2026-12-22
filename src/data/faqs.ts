import type { FAQItem } from '@/src/types/site';

/**
 * Homepage FAQ items — exact order and wording inspired by the homepage design.
 */
export const homepageFaqs: FAQItem[] = [
  {
    id: 'home-1',
    question: 'How do I book an inspection?',
    answer:
      'Request a free quote on this website or contact us using the details in the footer. We will confirm a visit time that suits you.',
    category: 'booking',
  },
  {
    id: 'home-2',
    question: 'Are your treatments safe for children and pets?',
    answer:
      'We select low-odour, label-approved products suited to occupied homes and explain clear precautions before we start. Children and pets simply stay out of treated areas during application and until surfaces are completely dry and aired out.',
    category: 'safety',
  },
  {
    id: 'home-3',
    question: 'Do I need to leave the property during treatment?',
    answer:
      'For gel-bait cockroach treatments, you can usually stay inside. For bed bug treatments, mosquito misting, and whole-home residential fumigation, occupants should vacate during application and for a typical 3–4 hour ventilation window.',
    category: 'safety',
  },
  {
    id: 'home-4',
    question: 'Do you offer regular service plans for businesses?',
    answer:
      'Yes. We work with offices, shops, restaurants, and warehouses on scheduled monthly or quarterly plans, with visits arranged outside peak opening hours.',
    category: 'commercial',
  },
  {
    id: 'home-5',
    question: 'How is pricing decided?',
    answer:
      'Pricing depends on property size, room count, pest type or fabric/carpet dimensions, and infestation severity. You always receive a plain-language written quote before any work begins.',
    category: 'booking',
  },
];

/**
 * Extended FAQs used on `/faqs` alongside Prep, Safety, Privacy, and Guarantee policies.
 */
export const allFaqs: FAQItem[] = [
  ...homepageFaqs,
  {
    id: 'ext-1',
    question: 'Which areas do you serve?',
    answer:
      'We serve greater Nairobi—including Westlands, Kilimani, Lavington, Karen, Langata, South B/C, Kasarani, Ruaka, and Embakasi—plus nearby towns such as Thika, Ruiru, Ngong, Rongai, and Kitengela by prior arrangement.',
    category: 'booking',
  },
  {
    id: 'ext-2',
    question: 'How long do sofas, mattresses, and carpets take to dry?',
    answer:
      'With good airflow, sofas typically dry in 3–6 hours, mattresses in 4–6 hours (morning slots recommended), and carpets in 4–8 hours depending on pile thickness and Nairobi weather.',
    category: 'cleaning',
  },
  {
    id: 'ext-3',
    question: 'What should I do before a pest control technician arrives?',
    answer:
      'Keep food sealed, clear clutter around skirting boards or under beds, strip bedding if booking bed bug control, and let us know about infants, pets, fish tanks, or respiratory sensitivities ahead of time.',
    category: 'safety',
  },
  {
    id: 'ext-4',
    question: 'Why does bed bug control sometimes require two visits?',
    answer:
      'Eggs laid deep inside bed frames and mattress seams hatch roughly 7 to 14 days after initial treatment. A scheduled follow-up check catches newly hatched insects before they establish again.',
    category: 'pest-control',
  },
  {
    id: 'ext-5',
    question: 'Do you cover termites, rodents, or post-construction cleaning?',
    answer:
      'Our Phase 1 core focus is bed bugs, cockroaches, mosquitoes, residential fumigation, and sofa, mattress, and carpet cleaning. Dedicated Phase 2 services for termites, rodents, ants/fleas/spiders, office cleaning, and post-construction cleaning are planned next—contact us if you need guidance on an inquiry.',
    category: 'commercial',
  },
];

export const policies = {
  safetyAndPrep: [
    'All treatments follow manufacturer label rates and Pest Control Products Board (PCPB) safety guidance.',
    'Children, pets, and sensitive occupants should remain clear of treated areas until ventilation and drying windows are complete.',
    'Food-contact countertops should be covered prior to spraying and wiped cleanly with warm soapy water afterward.',
    'Inform our team ahead of booking about infants, pregnancy, asthma, aquariums, pet birds, or indoor plants.',
  ],
  serviceGuarantee: [
    'We commit to honest inspections, clear written quotes, and practical prevention advice on every visit.',
    'Where a pest species requires a scheduled follow-up check (such as bed bug egg hatch cycles), we note it clearly in your initial quote.',
    'If you observe unexpected activity after following post-treatment guidance, reach out promptly with your booking reference so we can review the site and agree next steps.',
    'Note: Permanent stains or structural proofing gaps outside treatment scope are explained honestly upfront and are not falsely guaranteed.',
  ],
  privacyPolicy: [
    'Contact details submitted through the quote request form (name, phone, area, and service inquiry) are used solely to respond to your booking inquiry and prepare a quote.',
    'This Phase 1 static site does not store your form submissions in a third-party marketing database or sell personal data.',
    'When you tap the WhatsApp or Call buttons, your message opens directly on your device so you remain in full control of what you share.',
    'Update this policy text with formal business entity details and data-controller email before public launch.',
  ],
};
