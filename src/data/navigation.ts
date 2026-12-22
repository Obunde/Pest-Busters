import type { FooterColumn, NavItem } from '@/src/types/site';

/**
 * Primary top bar navigation (kept to 5 concise links matching the mockup).
 */
export const primaryNavLinks: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Contact', href: '/contact' },
];

/**
 * Extended links shown in the responsive mobile drawer so every key hub
 * is reachable within one tap on smaller viewports.
 */
export const mobileDrawerExtraLinks: NavItem[] = [
  { label: 'Service Areas', href: '/areas' },
  { label: 'Cleaning Overview', href: '/cleaning/overview' },
  { label: 'FAQs & Policies', href: '/faqs' },
];

export const footerColumns: FooterColumn[] = [
  {
    title: 'Services',
    links: [
      { label: 'Bed Bug Control', href: '/pest-control/bed-bug-control' },
      { label: 'Cockroach Control', href: '/pest-control/cockroach-control' },
      { label: 'Mosquito Control', href: '/pest-control/mosquito-control' },
      { label: 'Residential Fumigation', href: '/pest-control/residential-fumigation' },
      { label: 'Sofa Cleaning', href: '/cleaning/sofa-cleaning' },
      { label: 'Mattress Cleaning', href: '/cleaning/mattress-cleaning' },
      { label: 'Carpet Cleaning', href: '/cleaning/carpet-cleaning' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Home', href: '/' },
      { label: 'About Us', href: '/about' },
      { label: 'All Services', href: '/services' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Service Areas', href: '/areas' },
      { label: 'FAQs & Policies', href: '/faqs' },
      { label: 'Contact', href: '/contact' },
    ],
  },
];

export const legalLinks: NavItem[] = [
  { label: 'Privacy policy', href: '/faqs#privacy-policy' },
  { label: 'Terms & guarantee', href: '/faqs#service-guarantee' },
];
