import { CRAFT_PILLARS } from '../utils/studioData';
import { RevealBlock } from './RevealBlock';

export function CraftingSection() {
  return (
    <section
      id="studio"
      aria-labelledby="crafting-heading"
      className="relative z-20 mx-auto max-w-[1200px] px-6 pt-14 pb-20 sm:pt-20 sm:pb-28"
    >
      <div className="grid grid-cols-1 gap-12 border-t border-white/10 pt-16 lg:grid-cols-12 lg:gap-0">
        {/* Left Asymmetric Column: Editorial Anchor */}
        <div className="lg:col-span-4 lg:border-r lg:border-white/10 lg:pr-12">
          <div className="lg:sticky lg:top-28">
            <RevealBlock>
              <p className="text-xs font-semibold tracking-[0.24em] uppercase text-[#9CA3AF]">
                Craft &amp; Focus
              </p>
              <h2
                id="crafting-heading"
                className="font-display mt-3 text-3xl font-bold tracking-[0.14em] uppercase text-[#F4F4F5] sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                What We&apos;re Crafting
              </h2>

              <div
                aria-hidden="true"
                className="my-6 h-px w-16 bg-[#B91C1C]"
              />

              <p className="text-sm leading-relaxed text-[#9CA3AF] sm:text-base sm:leading-7">
                Every discipline inside VELMORA INTERACTIVE serves one mandate: pairing bespoke
                rendering technology with atmospheric combat design to bring our debut universe to
                life.
              </p>
            </RevealBlock>
          </div>
        </div>

        {/* Right Asymmetric Column: Open Editorial List with Oversized Numbering & 1px Hairlines */}
        <div className="lg:col-span-8 lg:pl-12">
          <ol className="divide-y divide-white/10 border-t border-b border-white/10 lg:border-t-0">
            {CRAFT_PILLARS.map((pillar, index) => (
              <li key={pillar.id}>
                <RevealBlock delayMs={index * 70}>
                  <div
                    className={`group grid grid-cols-1 gap-4 py-8 sm:grid-cols-12 sm:items-start sm:gap-6 sm:py-10 ${
                      index === 0 ? 'lg:pt-0' : ''
                    }`}
                  >
                    {/* Oversized Editorial Numbering Column */}
                    <div className="sm:col-span-3">
                      <span
                        aria-hidden="true"
                        className="font-display block text-4xl font-bold leading-none tracking-tight text-white/20 tabular-nums transition-colors duration-200 group-hover:text-[#DC2626] sm:text-5xl"
                      >
                        {pillar.indexLabel}
                      </span>
                    </div>

                    {/* Bold Uppercase Title & High-Contrast Body Copy */}
                    <div className="sm:col-span-9">
                      <h3 className="font-display text-lg font-bold tracking-[0.1em] uppercase text-[#F4F4F5] sm:text-xl">
                        {pillar.indexLabel} • {pillar.title}
                      </h3>

                      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#9CA3AF] sm:text-base sm:leading-7">
                        {pillar.description}
                      </p>

                      {pillar.id === 'curse-of-the-fifth' && (
                        <p className="mt-4 text-xs font-medium tracking-[0.16em] uppercase text-[#E4E4E7]">
                          Dark-Fantasy Survival Action
                          <span aria-hidden="true" className="mx-2 text-[#DC2626]">
                            ·
                          </span>
                          Active Pre-Production
                        </p>
                      )}
                    </div>
                  </div>
                </RevealBlock>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
