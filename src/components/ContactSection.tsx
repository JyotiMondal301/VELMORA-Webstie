import { useState } from 'react';
import { SOCIAL_LINKS, STUDIO_INFO } from '../utils/studioData';
import { RevealBlock } from './RevealBlock';

export function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_INFO.contactEmail);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-20 mx-auto max-w-[1200px] px-6 py-20 sm:py-28"
    >
      <RevealBlock className="mb-12 text-left">
        <p className="text-xs font-semibold tracking-[0.24em] uppercase text-[#9CA3AF]">
          Reach Out
        </p>
        <h2
          id="contact-heading"
          className="font-display mt-3 text-3xl font-bold tracking-[0.14em] uppercase text-[#F4F4F5] sm:text-4xl"
          style={{ textWrap: 'balance' }}
        >
          Contact &amp; Connect
        </h2>
      </RevealBlock>

      <RevealBlock>
        {/* Full-Width Open Hairline Editorial Block on #07080A Canvas */}
        <div className="w-full border-t border-b border-white/10">
          <div className="flex flex-col justify-between gap-8 border-b border-white/10 py-8 lg:flex-row lg:items-end lg:py-10">
            <div className="max-w-xl">
              <h3 className="font-display text-xl font-bold tracking-[0.1em] uppercase text-[#F4F4F5] sm:text-2xl">
                Direct Channels
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
                {STUDIO_INFO.pressNote} Whether you represent a publisher, press outlet, or
                creative discipline, our inbox is open.
              </p>
            </div>

            {/* Social Links (Sharp 2px editorial buttons without generic icons) */}
            <div className="shrink-0">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#9CA3AF]">
                Follow Development
              </p>
              <div className="mt-3.5 flex flex-wrap items-center gap-3">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`VELMORA INTERACTIVE on ${social.label}`}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-[2px] border border-white/20 bg-transparent px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#F4F4F5] whitespace-nowrap transition-colors duration-150 hover:border-[#DC2626] hover:bg-[#B91C1C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Hairline-Divided Two-Column Direct Details Row */}
          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Studio Email Column */}
            <div className="py-8 md:border-r md:border-white/10 md:py-10 md:pr-10">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#9CA3AF]">
                Studio Email
              </p>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
                <a
                  href={`mailto:${STUDIO_INFO.contactEmail}`}
                  className="text-sm font-medium text-[#F4F4F5] underline decoration-white/25 underline-offset-4 transition-colors duration-150 hover:text-[#DC2626] hover:decoration-[#DC2626] sm:text-base"
                >
                  {STUDIO_INFO.contactEmail}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy studio email address"
                  className={`inline-flex min-h-[40px] items-center justify-center rounded-[2px] border px-4 py-2 text-xs font-semibold tracking-[0.12em] uppercase transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626] ${
                    copiedEmail
                      ? 'border-[#DC2626] bg-[#B91C1C] text-[#F4F4F5]'
                      : 'border-white/20 bg-transparent text-[#F4F4F5] hover:border-[#DC2626] hover:bg-[#B91C1C]'
                  }`}
                >
                  {copiedEmail ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>

            {/* Studio Presence Column */}
            <div className="border-t border-white/10 py-8 md:border-t-0 md:py-10 md:pl-10">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#9CA3AF]">
                Studio Presence
              </p>
              <p className="mt-3 text-sm font-medium text-[#F4F4F5] sm:text-base">
                {STUDIO_INFO.location}
              </p>
            </div>
          </div>
        </div>
      </RevealBlock>
    </section>
  );
}
