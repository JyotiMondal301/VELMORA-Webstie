import { useState, type MouseEvent } from 'react';
import { isCreditsHref, type ActivePage } from '../utils/navigation';
import { NAV_ITEMS, STUDIO_ASSETS, STUDIO_INFO } from '../utils/studioData';

interface FooterProps {
  activePage: ActivePage;
  onNavigate: (href: string) => void;
}

export function Footer({ activePage, onNavigate }: FooterProps) {
  const [logoError, setLogoError] = useState(false);

  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    onNavigate(href);
  };

  return (
    <footer className="relative z-20 border-t border-white/10 bg-[#07080A]">
      <div className="mx-auto max-w-[1200px] px-6 py-12">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          {/* Studio Logo + Tagline */}
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, '#hero')}
            className="group flex items-center gap-3.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC2626]"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-[2px] border border-white/15 bg-[#07080A] transition-colors duration-200 group-hover:border-white/40">
              {!logoError ? (
                <img
                  id="studio-logo-footer"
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
            <div>
              <p className="font-display text-sm font-bold tracking-[0.16em] uppercase text-[#F4F4F5]">
                {STUDIO_INFO.name}
              </p>
              <p className="mt-0.5 text-xs text-[#9CA3AF]">
                &ldquo;{STUDIO_INFO.tagline}&rdquo;
              </p>
            </div>
          </a>

          {/* Quick Links */}
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6">
            {NAV_ITEMS.map((item) => {
              const isCreditsActive = activePage === 'credits' && isCreditsHref(item.href);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  aria-current={isCreditsActive ? 'page' : undefined}
                  className={`text-xs font-medium tracking-[0.12em] uppercase transition-colors duration-150 ${
                    isCreditsActive ? 'text-[#DC2626]' : 'text-[#9CA3AF] hover:text-[#F4F4F5]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#9CA3AF] sm:flex-row sm:items-center">
          <p>{STUDIO_INFO.copyright}</p>
          <p>{STUDIO_INFO.location}</p>
        </div>
      </div>
    </footer>
  );
}
