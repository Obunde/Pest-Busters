import type { ReactNode } from 'react';
import { ServiceDetailLayout } from '@/src/components/sections/ServiceDetailLayout';
import { FloatingCTA } from '@/src/components/shared/FloatingCTA';
import { Footer } from '@/src/components/shared/Footer';
import { Navbar } from '@/src/components/shared/Navbar';
import { getCleaningServiceBySlug } from '@/src/data/cleaningServices';
import { getPestServiceBySlug } from '@/src/data/pestServices';
import { RouterProvider, useRouter } from '@/src/lib/router';
import { AboutPage } from '@/src/pages/AboutPage';
import { AreasPage } from '@/src/pages/AreasPage';
import { CleaningOverviewPage } from '@/src/pages/CleaningOverviewPage';
import { ContactPage } from '@/src/pages/ContactPage';
import { FaqsPage } from '@/src/pages/FaqsPage';
import { HomePage } from '@/src/pages/HomePage';
import { PricingPage } from '@/src/pages/PricingPage';
import { ServicesPage } from '@/src/pages/ServicesPage';

/**
 * Resolves all 15 Phase 1 routes cleanly:
 *
 * Core & Company (7):
 *   /, /services, /pricing, /areas, /about, /contact, /faqs
 *
 * Pest Control & Fumigation (4):
 *   /pest-control/bed-bug-control
 *   /pest-control/cockroach-control
 *   /pest-control/mosquito-control
 *   /pest-control/residential-fumigation
 *
 * Cleaning Services (4):
 *   /cleaning/overview
 *   /cleaning/sofa-cleaning
 *   /cleaning/mattress-cleaning
 *   /cleaning/carpet-cleaning
 */
function RouteSwitch(): ReactNode {
  const { pathname } = useRouter();

  if (pathname === '/') {
    return <HomePage />;
  }
  if (pathname === '/services') {
    return <ServicesPage />;
  }
  if (pathname === '/pricing') {
    return <PricingPage />;
  }
  if (pathname === '/areas') {
    return <AreasPage />;
  }
  if (pathname === '/about') {
    return <AboutPage />;
  }
  if (pathname === '/contact') {
    return <ContactPage />;
  }
  if (pathname === '/faqs') {
    return <FaqsPage />;
  }

  if (pathname.startsWith('/pest-control/')) {
    const slug = pathname.replace('/pest-control/', '');
    const service = getPestServiceBySlug(slug);
    if (service) {
      return <ServiceDetailLayout service={service} />;
    }
  }

  if (pathname === '/cleaning/overview' || pathname === '/cleaning') {
    return <CleaningOverviewPage />;
  }

  if (pathname.startsWith('/cleaning/')) {
    const slug = pathname.replace('/cleaning/', '');
    const service = getCleaningServiceBySlug(slug);
    if (service) {
      return <ServiceDetailLayout service={service} />;
    }
  }

  // Fallback safely to HomePage so no broken dead screen ever appears
  return <HomePage />;
}

export default function App() {
  return (
    <RouterProvider>
      <div className="flex min-h-screen w-full max-w-full flex-col overflow-x-clip bg-[var(--color-white)] text-[var(--color-text)]">
        <Navbar />
        <main className="w-full min-w-0 flex-1">
          <RouteSwitch />
        </main>
        <Footer />
        <FloatingCTA />
      </div>
    </RouterProvider>
  );
}
