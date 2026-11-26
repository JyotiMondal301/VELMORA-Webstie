/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { CraftingSection } from './components/CraftingSection';
import { CreditsSection } from './components/CreditsSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { VisionSection } from './components/VisionSection';
import {
  getSectionIdFromHref,
  isCreditsHref,
  resolvePageFromLocation,
  type ActivePage,
} from './utils/navigation';

function isUnknownPathname(pathname: string): boolean {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  return normalized !== '/' && normalized !== '/index.html';
}

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>(() =>
    resolvePageFromLocation(window.location.pathname, window.location.hash)
  );
  const [isNotFound, setIsNotFound] = useState<boolean>(() => {
    const page = resolvePageFromLocation(window.location.pathname, window.location.hash);
    return page !== 'credits' && isUnknownPathname(window.location.pathname);
  });
  const [pendingSectionId, setPendingSectionId] = useState<string | null>(null);

  useEffect(() => {
    const syncFromLocation = () => {
      const page = resolvePageFromLocation(window.location.pathname, window.location.hash);
      setActivePage(page);
      setIsNotFound(page !== 'credits' && isUnknownPathname(window.location.pathname));
    };
    window.addEventListener('hashchange', syncFromLocation);
    window.addEventListener('popstate', syncFromLocation);
    return () => {
      window.removeEventListener('hashchange', syncFromLocation);
      window.removeEventListener('popstate', syncFromLocation);
    };
  }, []);

  useEffect(() => {
    if (isNotFound || activePage !== 'home' || !pendingSectionId) return;
    const frameId = window.requestAnimationFrame(() => {
      const target = document.getElementById(pendingSectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      setPendingSectionId(null);
    });
    return () => window.cancelAnimationFrame(frameId);
  }, [activePage, isNotFound, pendingSectionId]);

  const handleGoHomeFrom404 = useCallback(() => {
    setIsNotFound(false);
    setActivePage('home');
    setPendingSectionId('hero');
    window.history.pushState(null, '', '/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNavigate = useCallback(
    (href: string) => {
      setIsNotFound(false);

      if (isCreditsHref(href)) {
        setPendingSectionId(null);
        setActivePage('credits');
        if (window.location.hash !== '#credits') {
          window.history.pushState(null, '', '#credits');
        }
        window.scrollTo({ top: 0, behavior: 'instant' });
        return;
      }

      const sectionId = getSectionIdFromHref(href) ?? 'hero';
      const targetUrl =
        window.location.pathname !== '/' && window.location.pathname !== '/index.html'
          ? `/#${sectionId}`
          : `#${sectionId}`;
      if (window.location.hash !== `#${sectionId}` || targetUrl.startsWith('/#')) {
        window.history.pushState(null, '', targetUrl);
      }

      if (activePage !== 'home') {
        setActivePage('home');
        setPendingSectionId(sectionId);
      } else {
        const target = document.getElementById(sectionId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }
    },
    [activePage]
  );

  return (
    <div className="relative min-h-screen bg-[#07080A] text-[#F4F4F5]">
      <Navbar activePage={activePage} onNavigate={handleNavigate} />
      <main>
        {activePage === 'credits' ? (
          <CreditsSection onBackHome={() => handleNavigate('#hero')} />
        ) : isNotFound ? (
          <section className="flex min-h-[70vh] flex-col items-center justify-center px-6 py-24 text-center">
            <p className="text-xs font-semibold tracking-[0.25em] text-[#A1A1AA] uppercase">
              Error 404
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Page Not Found
            </h1>
            <p className="mt-4 max-w-md text-sm text-[#A1A1AA] sm:text-base">
              The page you are looking for does not exist or may have been moved.
            </p>
            <button
              type="button"
              onClick={handleGoHomeFrom404}
              className="mt-8 rounded-md bg-white px-5 py-2.5 text-sm font-medium text-[#07080A] transition hover:bg-[#E4E4E7]"
            >
              Back to Home
            </button>
          </section>
        ) : (
          <>
            <HeroSection />
            <VisionSection />
            <CraftingSection />
            <ContactSection />
          </>
        )}
      </main>
      <Footer activePage={activePage} onNavigate={handleNavigate} />
    </div>
  );
}
