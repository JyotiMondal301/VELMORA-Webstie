import { useState } from 'react';
import { FOUNDER_CREDIT, STUDIO_ASSETS } from '../utils/studioData';
import { RevealBlock } from './RevealBlock';

interface CreditsSectionProps {
  onBackHome?: () => void;
}

export function CreditsSection({ onBackHome }: CreditsSectionProps) {
  const [photoError, setPhotoError] = useState(false);

  return (
    <section
      id="credits"
      aria-labelledby="credits-heading"
      className="relative z-20 mx-auto flex min-h-[calc(100vh-140px)] max-w-[1100px] flex-col justify-center px-6 pt-28 pb-20 sm:pt-32 sm:pb-24"
    >
      {onBackHome && (
        <div className="mb-10 flex justify-start">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex min-h-[44px] items-center rounded-[2px] border border-white/20 bg-transparent px-4 py-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#9CA3AF] transition-colors duration-150 hover:border-[#DC2626] hover:text-[#F4F4F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
          >
            &larr; Back to Home
          </button>
        </div>
      )}

      <RevealBlock className="mb-12 text-left">
        <p className="text-xs font-semibold tracking-[0.24em] uppercase text-[#DC2626]">
          Leadership
        </p>
        <h1
          id="credits-heading"
          className="font-display mt-3 text-3xl font-bold tracking-[0.14em] uppercase text-[#F4F4F5] sm:text-5xl"
          style={{ textWrap: 'balance' }}
        >
          Studio Credits &amp; Leadership
        </h1>
      </RevealBlock>

      <RevealBlock>
        {/* Open Hairline-Divided Editorial Columns directly on #07080A canvas */}
        <div className="grid grid-cols-1 items-stretch border-t border-b border-white/10 md:grid-cols-12">
          {/* Founder Portrait Column */}
          <div className="py-8 md:col-span-5 md:border-r md:border-white/10 md:py-10 md:pr-10">
            <div className="relative aspect-square w-full overflow-hidden rounded-[2px] border border-white/10 bg-[#07080A]">
              {!photoError ? (
                <img
                  id="founder-photo"
                  src={STUDIO_ASSETS.founderPhoto}
                  alt={`${FOUNDER_CREDIT.name}, ${FOUNDER_CREDIT.role}`}
                  referrerPolicy="no-referrer"
                  onError={() => setPhotoError(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-[#07080A] p-6 text-center">
                  <span className="font-display text-4xl font-bold tracking-widest text-[#F4F4F5]">
                    JM
                  </span>
                  <span className="mt-2 text-xs tracking-wider uppercase text-[#9CA3AF]">
                    {FOUNDER_CREDIT.name}
                  </span>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080A]/60 via-transparent to-transparent"
              />
            </div>
          </div>

          {/* Founder Bio & Editorial Details Column */}
          <div className="flex flex-col justify-center border-t border-white/10 py-8 md:col-span-7 md:border-t-0 md:py-10 md:pl-10">
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#DC2626]">
              Founder Spotlight
            </p>

            <h2 className="font-display mt-3 text-3xl font-bold tracking-[0.1em] uppercase text-[#F4F4F5] sm:text-4xl">
              {FOUNDER_CREDIT.name}
            </h2>

            <p className="mt-2 text-sm font-medium tracking-[0.08em] uppercase text-[#9CA3AF] sm:text-base">
              {FOUNDER_CREDIT.role}
            </p>

            <div
              aria-hidden="true"
              className="my-6 h-px w-16 bg-[#B91C1C]"
            />

            <blockquote className="text-base leading-relaxed text-[#E4E4E7] sm:text-lg sm:leading-8">
              &ldquo;{FOUNDER_CREDIT.quote}&rdquo;
            </blockquote>

            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium tracking-[0.14em] uppercase text-[#9CA3AF]">
              <span>Creative Direction</span>
              <span aria-hidden="true">·</span>
              <span>World Architecture</span>
              <span aria-hidden="true">·</span>
              <span>Studio Leadership</span>
            </div>

            {/* Founder Personal Social Links (Sharp 2px typographic buttons, no generic icons) */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              {FOUNDER_CREDIT.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`${FOUNDER_CREDIT.name} on ${social.label}`}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-[2px] border border-white/20 bg-transparent px-6 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#F4F4F5] whitespace-nowrap transition-colors duration-150 hover:border-[#DC2626] hover:bg-[#B91C1C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </RevealBlock>
    </section>
  );
}
