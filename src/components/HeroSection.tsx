import { useState } from 'react';
import { STUDIO_ASSETS, STUDIO_INFO } from '../utils/studioData';

export function HeroSection() {
  const [heroError, setHeroError] = useState(false);

  return (
    <section
      id="hero"
      aria-label="Studio introduction"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#07080A] pt-16"
    >
      {/* Full-bleed Hero Artwork */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {!heroError ? (
          <img
            id="hero-bg"
            src={STUDIO_ASSETS.heroBg}
            alt="Powder-dusted wooden carrom board illuminated by a hanging green industrial lamp inside a dimly lit concrete room"
            referrerPolicy="no-referrer"
            onError={() => setHeroError(true)}
            className="hero-bg-motion h-full w-full object-cover object-center"
          />
        ) : (
          <div aria-hidden="true" className="h-full w-full bg-[#07080A]" />
        )}

        {/* Neutral Dark Shadow Overlay dissolving cleanly into solid #07080A */}
        <div
          aria-hidden="true"
          className="hero-rockstar-overlay absolute inset-0"
        />
      </div>

      {/* Hero Foreground Content */}
      <div className="relative z-20 mx-auto flex max-w-[1040px] flex-col items-center px-6 py-20 text-center">
        {/* Clean Unboxed Debut Title Kicker */}
        <p className="mb-6 flex items-center gap-3 text-xs font-semibold tracking-[0.26em] uppercase text-[#F4F4F5] sm:text-[13px]">
          <span
            aria-hidden="true"
            className="inline-block h-1.5 w-1.5 bg-[#DC2626]"
          />
          <span>{STUDIO_INFO.statusLabel}</span>
        </p>

        {/* Commanding Display Headline */}
        <h1
          className="font-display max-w-4xl text-4xl font-bold tracking-[0.14em] uppercase text-[#F4F4F5] drop-shadow-[0_4px_24px_rgba(7,8,10,0.9)] sm:text-5xl md:text-6xl lg:text-[4.25rem] lg:leading-[1.08]"
          style={{ textWrap: 'balance' }}
        >
          {STUDIO_INFO.name}
        </h1>

        {/* Atmospheric Studio Tagline */}
        <p
          className="mt-6 max-w-xl text-lg font-normal tracking-wide text-[#D1D5DB] sm:text-xl md:text-2xl"
          style={{ textWrap: 'balance' }}
        >
          &ldquo;{STUDIO_INFO.tagline}&rdquo;
        </p>

        {/* Sharp Rectangular CTA Pair (2px radius, muted crimson primary) */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5">
          <a
            href="#vision"
            className="inline-flex min-h-[48px] items-center justify-center rounded-[2px] border border-[#DC2626] bg-[#B91C1C] px-8 py-3 text-sm font-semibold tracking-[0.12em] uppercase text-[#F4F4F5] whitespace-nowrap transition-colors duration-150 hover:bg-[#DC2626] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
          >
            Explore Our Vision
          </a>

          <a
            href="#contact"
            className="inline-flex min-h-[48px] items-center justify-center rounded-[2px] border border-white/25 bg-[#07080A]/75 px-8 py-3 text-sm font-semibold tracking-[0.12em] uppercase text-[#F4F4F5] whitespace-nowrap backdrop-blur-sm transition-colors duration-150 hover:border-white/60 hover:bg-[#07080A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4F4F5]"
          >
            Get In Touch
          </a>
        </div>
      </div>
    </section>
  );
}
