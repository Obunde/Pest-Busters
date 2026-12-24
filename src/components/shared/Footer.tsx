import { ShieldCheck } from 'lucide-react';
import { Container } from '@/src/components/ui/Container';
import { footerColumns, legalLinks } from '@/src/data/navigation';
import { siteConfig } from '@/src/data/siteConfig';
import { Link } from '@/src/lib/router';

export function Footer() {
  return (
    <footer className="bg-[var(--color-charcoal)] text-[var(--color-white)]">
      <Container className="py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-[16px] font-extrabold tracking-[0.06em] text-[var(--color-white)]"
            >
              <ShieldCheck className="h-5 w-5 text-[#6bbf9a]" aria-hidden="true" />
              <span>{siteConfig.brandName}</span>
            </Link>
            <p className="mt-4 max-w-[300px] text-[14px] leading-[1.65] text-[var(--color-charcoal-muted)]">
              {siteConfig.tagline}
            </p>
          </div>

          {/* Link Columns */}
          {footerColumns.map((column) => (
            <div key={column.title} className="lg:col-span-3">
              <h3 className="text-[14px] font-semibold text-[var(--color-white)]">
                {column.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[14px] text-[var(--color-charcoal-muted)] hover:text-[var(--color-white)]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Column */}
          <div className="min-w-0 lg:col-span-2">
            <h3 className="text-[14px] font-semibold text-[var(--color-white)]">
              Contact
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[var(--color-charcoal-muted)]">
              <li>
                <a href={siteConfig.phoneHref} className="break-words hover:text-[var(--color-white)]">
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={siteConfig.emailHref} className="break-all hover:text-[var(--color-white)] sm:break-normal">
                  {siteConfig.emailDisplay}
                </a>
              </li>
              <li className="break-words">{siteConfig.officeAddress}</li>
              <li className="break-words">{siteConfig.workingHours}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-[var(--color-charcoal-border)] pt-7 text-[13px] text-[var(--color-charcoal-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {siteConfig.copyrightYear} {siteConfig.brandName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {legalLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-[var(--color-white)]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
