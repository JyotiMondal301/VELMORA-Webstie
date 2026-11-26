import { RevealBlock } from './RevealBlock';

export function VisionSection() {
  return (
    <section
      id="vision"
      aria-labelledby="vision-heading"
      className="relative z-20 mx-auto max-w-[920px] px-6 pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      <RevealBlock className="flex flex-col items-center text-center">
        {/* Clean Structural Vertical Hairline */}
        <div
          aria-hidden="true"
          className="mb-8 h-16 w-px bg-gradient-to-b from-transparent via-white/25 to-[#B91C1C]"
        />

        <p className="text-xs font-semibold tracking-[0.24em] uppercase text-[#DC2626]">
          Studio Manifesto
        </p>

        <h2
          id="vision-heading"
          className="font-display mt-3 text-3xl font-bold tracking-[0.14em] uppercase text-[#F4F4F5] sm:text-4xl"
          style={{ textWrap: 'balance' }}
        >
          Our Vision
        </h2>

        <div className="mt-8 space-y-6 text-base leading-relaxed text-[#9CA3AF] sm:text-lg sm:leading-8">
          <p className="text-[#E4E4E7]">
            VELMORA INTERACTIVE is an independent game development studio dedicated to crafting
            dark, atmospheric worlds, unforgettable narratives, and deeply responsive gameplay.
          </p>
          <p>
            We believe the finest interactive experiences linger long after the screen fades to
            black—echoing like half-remembered myth. Behind closed doors, our team is currently
            forging our debut original title: an atmospheric journey shaped by deliberate tension,
            hand-sculpted environments, and tactile precision in every frame.
          </p>
        </div>
      </RevealBlock>
    </section>
  );
}
