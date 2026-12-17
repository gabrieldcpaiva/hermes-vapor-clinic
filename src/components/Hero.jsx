import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, Terminal } from 'lucide-react';

export default function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-bg-plate',
        { scale: 1.07, opacity: 0.45 },
        { scale: 1, opacity: 1, duration: 1.6, ease: 'power3.out' }
      );

      gsap.fromTo(
        '.hero-reveal',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.05,
          stagger: 0.08,
          ease: 'power3.out',
          delay: 0.15,
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-[100dvh] h-[100dvh] w-full overflow-hidden bg-[#0A0A14] flex flex-col justify-end"
    >
      {/* Full-bleed attached phosphor point-cloud Hermes artwork */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="/assets/hermes-phosphor-hero.webp"
          alt="Hermes Agent phosphor bioluminescent telemetry scan"
          className="hero-bg-plate h-full w-full object-cover object-[62%_36%] opacity-90"
          style={{
            filter: 'hue-rotate(18deg) saturate(1.18) contrast(1.08)',
          }}
        />

        {/* Plasma ambient bioluminescent wash */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#7B61FF]/20 mix-blend-color pointer-events-none"
        />

        {/* Top-down scrim so transparent Floating Island navbar stays razor legible at y = 0 */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#0A0A14]/80 via-[#0A0A14]/35 to-transparent pointer-events-none"
        />

        {/* Left-third directional chamber scrim for clean headline contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0A0A14]/90 via-[#0A0A14]/45 to-transparent pointer-events-none"
        />

        {/* Heavy primary-to-void bottom-up gradient overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0A0A14] via-[#0A0A14]/75 to-transparent pointer-events-none"
        />
      </div>

      {/* Subtle clinical corner HUD readout (desktop) */}
      <div className="hidden lg:flex items-center gap-3 absolute top-28 right-12 z-10 rounded-full bg-[#0A0A14]/65 backdrop-blur-md border border-[#7B61FF]/30 px-4 py-2 font-mono text-[11px] text-[#F0EFF4]/75">
        <span className="h-2 w-2 rounded-full bg-[#7B61FF] animate-pulse" />
        <span>LAB_NODE // TOKYO-09</span>
        <span className="text-[#7B61FF]">·</span>
        <span>SYNC: BREAKNECK</span>
      </div>

      {/* Content pushed to bottom-left third */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 md:px-16 pb-10 sm:pb-14 md:pb-20 pt-28">
        <div className="max-w-4xl">
          {/* Eyebrow */}
          <div className="hero-reveal inline-flex items-center gap-2.5 rounded-full bg-[#0A0A14]/75 backdrop-blur-md border border-[#7B61FF]/40 px-4 py-1.5 mb-5">
            <Terminal className="h-3.5 w-3.5 text-[#7B61FF]" />
            <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.16em] text-[#F0EFF4]/90">
              Hermes Agent 1.0.0 <span className="text-[#7B61FF]">//</span> Why settle for great?
            </span>
          </div>

          {/* Preset Hero Line Pattern: "[Tech noun] beyond" (Bold Sans) / "[Boundary word]." (Massive Serif Italic, 3-5x scale) */}
          <h1 className="flex flex-col items-start">
            <span className="hero-reveal font-sans font-bold tracking-[-0.03em] text-xl sm:text-2xl md:text-3xl lg:text-[2.35rem] text-[#F0EFF4]/95 mb-1">
              Symbiotic cognition beyond
            </span>
            <span className="hero-reveal font-serif italic font-normal text-[3.85rem] sm:text-[5.75rem] md:text-[7.75rem] lg:text-[9.6rem] text-[#F0EFF4] leading-[0.95] pb-3 sm:pb-4 tracking-[-0.02em]">
              Limitation<span className="text-[#7B61FF]">.</span>
            </span>
          </h1>

          {/* Subheadline */}
          <p className="hero-reveal max-w-2xl font-sans text-sm sm:text-base md:text-lg text-[#F0EFF4]/75 leading-relaxed mb-7 sm:mb-9">
            Human and machine working in perfect harmony at breakneck speed. Unshackle your workflow
            with an autonomous sovereign engine built for minds who refuse anything less than
            extraordinary.
          </p>

          {/* Primary CTA & Free Release Telemetry */}
          <div className="hero-reveal flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            <a
              href="https://hermesagent.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-magnetic group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#7B61FF] px-7 sm:px-8 py-4 text-sm sm:text-base font-semibold text-[#F0EFF4] shadow-[0_14px_40px_rgba(123,97,255,0.45)] border border-[#F0EFF4]/15"
            >
              <span
                aria-hidden="true"
                className="btn-slide-layer absolute inset-0 translate-y-full bg-[#F0EFF4] group-hover:translate-y-0 rounded-full"
              />
              <span className="relative z-10 transition-colors duration-300 group-hover:text-[#0A0A14]">
                Download Hermes Agent 1.0.0
              </span>
              <ArrowUpRight className="relative z-10 h-4 w-4 transition-all duration-300 group-hover:text-[#0A0A14] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <div className="flex items-center gap-3 font-mono text-xs text-[#F0EFF4]/70">
              <span className="inline-flex items-center rounded-full bg-[#7B61FF]/20 border border-[#7B61FF]/40 px-3 py-1 text-[#F0EFF4]">
                $0.00 · FREE
              </span>
              <span>hermesagent.com</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
