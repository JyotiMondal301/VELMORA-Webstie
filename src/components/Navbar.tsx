import { useEffect, useState, type MouseEvent } from 'react';
import { isCreditsHref, type ActivePage } from '../utils/navigation';
import { NAV_ITEMS, STUDIO_ASSETS, STUDIO_INFO } from '../utils/studioData';

interface NavbarProps {
  activePage: ActivePage;
  onNavigate: (href: string) => void;
}

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        scrolled || mobileOpen || activePage === 'credits'
          ? 'bg-[#07080A]/92 backdrop-blur-md border-b border-white/10'
          : 'bg-[#07080A]/35 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Logo & Single-Line Wordmark */}
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, '#hero')}
          className="group flex shrink-0 items-center gap-3 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC2626]"
        >
          <span className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-[2px] border border-white/15 bg-[#07080A] transition-colors duration-200 group-hover:border-white/40">
            {!logoError ? (
              <img
                id="studio-logo"
                src={STUDIO_ASSETS.logo}
                alt="VELMORA INTERACTIVE crest logo"
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="font-display text-sm font-bold text-[#F4F4F5]" aria-hidden="true">
                V
              </span>
            )}
          </span>
          <span className="font-display text-sm font-bold tracking-[0.18em] text-[#F4F4F5] whitespace-nowrap sm:text-base">
            {STUDIO_INFO.name}
          </span>
        </a>

        {/* Zone 2: Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isCreditsActive = activePage === 'credits' && isCreditsHref(item.href);
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                aria-current={isCreditsActive ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors duration-150 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:bg-[#DC2626] after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC2626] ${
                  isCreditsActive
                    ? 'text-[#F4F4F5] after:w-full'
                    : 'text-[#9CA3AF] hover:text-[#F4F4F5] after:w-0 hover:after:w-full'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action (Desktop) / Hamburger Toggle (Mobile) */}
        <div className="flex shrink-0 items-center">
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, '#contact')}
            className="hidden rounded-[2px] border border-white/20 bg-transparent px-4 py-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#F4F4F5] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#DC2626] hover:bg-[#B91C1C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626] md:inline-flex"
          >
            Connect
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-white/15 bg-[#07080A] text-xs font-semibold tracking-[0.12em] uppercase text-[#F4F4F5] transition-colors duration-150 hover:border-white/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626] md:hidden"
          >
            {mobileOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-white/10 bg-[#07080A]/98 px-4 py-4 backdrop-blur-lg md:hidden"
        >
          <div className="flex flex-col divide-y divide-white/10">
            {NAV_ITEMS.map((item) => {
              const isCreditsActive = activePage === 'credits' && isCreditsHref(item.href);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  aria-current={isCreditsActive ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center px-2 py-3 text-base font-medium transition-colors duration-150 hover:text-[#F4F4F5] ${
                    isCreditsActive ? 'text-[#DC2626]' : 'text-[#9CA3AF]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
