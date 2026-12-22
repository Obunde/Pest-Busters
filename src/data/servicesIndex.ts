import { cleaningServices } from '@/src/data/cleaningServices';
import { pestServices } from '@/src/data/pestServices';
import type { ServiceRecord } from '@/src/types/site';

export const allServices: ServiceRecord[] = [...pestServices, ...cleaningServices];

export function getServiceBySlug(slug: string): ServiceRecord | undefined {
  return allServices.find((service) => service.slug === slug);
}

export function getServicesBySlugs(slugs: string[]): ServiceRecord[] {
  return slugs
    .map((slug) => getServiceBySlug(slug))
    .filter((item): item is ServiceRecord => Boolean(item));
}
