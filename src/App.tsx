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

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>(() =>
    resolvePageFromLocation(window.location.pathname, window.location.hash)
  );
  const [pendingSectionId, setPendingSectionId] = useState<string | null>(null);

  useEffect(() => {
    const syncFromLocation = () => {
      setActivePage(resolvePageFromLocation(window.location.pathname, window.location.hash));
    };
    window.addEventListener('hashchange', syncFromLocation);
    window.addEventListener('popstate', syncFromLocation);
    return () => {
      window.removeEventListener('hashchange', syncFromLocation);
      window.removeEventListener('popstate', syncFromLocation);
    };
  }, []);

  useEffect(() => {
    if (activePage !== 'home' || !pendingSectionId) return;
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
  }, [activePage, pendingSectionId]);

  const handleNavigate = useCallback(
    (href: string) => {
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
      if (window.location.hash !== `#${sectionId}`) {
        window.history.pushState(null, '', `#${sectionId}`);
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
