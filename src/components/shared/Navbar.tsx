import { Menu, ShieldCheck, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ButtonLink } from '@/src/components/ui/Button';
import { Container } from '@/src/components/ui/Container';
import { mobileDrawerExtraLinks, primaryNavLinks } from '@/src/data/navigation';
import { siteConfig } from '@/src/data/siteConfig';
import { Link, useRouter } from '@/src/lib/router';

export function Navbar() {
  const { pathname } = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const isLinkActive = (href: string): boolean => {
    if (href === '/') {
      return pathname === '/';
    }
    if (href === '/services') {
      return (
        pathname === '/services' ||
        pathname.startsWith('/pest-control') ||
        pathname.startsWith('/cleaning')
      );
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 w-full max-w-full border-b border-[var(--color-forest-border)]/70 bg-[var(--color-forest)]">
      <Container>
        <div className="flex h-[var(--header-height)] w-full min-w-0 items-center justify-between gap-3 lg:gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <Link
            href="/"
            className="inline-flex min-w-0 shrink items-center gap-2 whitespace-nowrap text-[15px] font-extrabold tracking-[0.06em] text-[var(--color-white)] hover:opacity-90 sm:text-[16px]"
            aria-label={`${siteConfig.brandName} home`}
          >
            <ShieldCheck className="h-5 w-5 shrink-0 text-[#6bbf9a]" aria-hidden="true" />
            <span className="truncate">{siteConfig.brandName}</span>
          </Link>

          {/* Zone 2: 5 Concise Single-Line Links (desktop lg+ where 85% width fits all items comfortably) */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 lg:flex xl:gap-7"
          >
            {primaryNavLinks.map((item) => {
              const active = isLinkActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative shrink-0 whitespace-nowrap py-1 text-[14px] font-medium transition-colors ${
                    active
                      ? 'text-[var(--color-white)]'
                      : 'text-[var(--color-forest-text-muted)] hover:text-[var(--color-white)]'
                  }`}
                >
                  {item.label}
                  {active ? (
                    <span
                      aria-hidden="true"
                      className="absolute right-0 -bottom-0.5 left-0 h-[2px] rounded-full bg-[#6bbf9a]"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
          <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
            <ButtonLink
              href="/contact"
              variant="primary"
              size="sm"
              className="hidden whitespace-nowrap sm:inline-flex"
            >
              Get a Free Quote
            </ButtonLink>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--color-forest-border)] text-[var(--color-white)] hover:bg-[var(--color-forest-dark)] lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </Container>

      {/* Responsive Mobile Drawer */}
      {mobileOpen ? (
        <div
          id="mobile-nav-drawer"
          className="max-h-[calc(100dvh-var(--header-height))] w-full max-w-full overflow-y-auto border-t border-[var(--color-forest-border)] bg-[var(--color-forest-dark)] lg:hidden"
        >
          <Container className="py-5">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {[...primaryNavLinks, ...mobileDrawerExtraLinks].map((item) => {
                const active = isLinkActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex min-h-[44px] items-center rounded-[var(--radius-sm)] px-3 text-[15px] font-medium ${
                      active
                        ? 'bg-[var(--color-forest)] text-[var(--color-white)]'
                        : 'text-[var(--color-forest-text-muted)] hover:bg-[var(--color-forest)]/60 hover:text-[var(--color-white)]'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <div className="mt-4 border-t border-[var(--color-forest-border)] pt-4">
              <ButtonLink href="/contact" variant="primary" size="md" className="w-full">
                Get a Free Quote
              </ButtonLink>
            </div>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
