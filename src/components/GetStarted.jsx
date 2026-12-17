import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check, Copy, Download } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const RELEASE_SPECS = [
  { label: 'RELEASE', value: 'v1.0.0 Stable' },
  { label: 'ACCESS TIER', value: '$0.00 · 100% Free' },
  { label: 'PARADIGM', value: 'Human + Machine' },
  { label: 'SOURCE', value: 'hermesagent.com' },
];

export default function GetStarted() {
  const sectionRef = useRef(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.release-reveal',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCopy = () => {
    navigator.clipboard?.writeText('https://hermesagent.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section
      id="download"
      ref={sectionRef}
      className="relative bg-[#F0EFF4] py-20 sm:py-28 px-4 sm:px-10 md:px-16"
    >
      <div className="max-w-7xl mx-auto">
        <div className="relative rounded-[2.5rem] sm:rounded-[3rem] bg-[#0A0A14] text-[#F0EFF4] border border-[#7B61FF]/35 p-8 sm:p-12 md:p-16 lg:p-20 overflow-hidden shadow-[0_36px_100px_rgba(10,10,20,0.26)]">
          {/* Ambient Plasma radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#7B61FF]/20 blur-[110px]"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left 7 cols: Free Release Monolith */}
            <div className="lg:col-span-7">
              <div className="release-reveal inline-flex items-center gap-2.5 rounded-full bg-[#7B61FF]/15 border border-[#7B61FF]/45 px-4 py-1.5 mb-6">
                <Download className="h-3.5 w-3.5 text-[#7B61FF]" />
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F0EFF4]">
                  04 // Open Release Instrument · v1.0.0
                </span>
              </div>

              <h2 className="release-reveal font-sans font-bold tracking-[-0.03em] text-3xl sm:text-5xl md:text-6xl text-[#F0EFF4] leading-[1.04] mb-3">
                Unshackle yourself.
              </h2>
              <p className="release-reveal font-serif italic text-4xl sm:text-6xl md:text-7xl text-[#7B61FF] leading-[0.98] pb-3 mb-6">
                It&apos;s all yours to conquer.
              </p>

              <p className="release-reveal font-sans text-sm sm:text-base md:text-lg text-[#F0EFF4]/75 max-w-xl leading-relaxed mb-8">
                No artificial paywalls. No throttled tiers. Human and machine working in perfect
                harmony at breakneck speed — download{' '}
                <span className="text-[#F0EFF4] font-semibold">Hermes Agent 1.0.0</span> completely
                free today.
              </p>

              {/* Price & Version Readout Pill */}
              <div className="release-reveal flex flex-wrap items-baseline gap-4 mb-8">
                <span className="font-sans font-extrabold text-5xl sm:text-6xl tracking-[-0.04em] text-[#F0EFF4]">
                  $0.00
                </span>
                <span className="font-mono text-xs sm:text-sm uppercase tracking-[0.16em] text-[#7B61FF]">
                  · Free Forever · Hermes Agent v1.0.0
                </span>
              </div>

              {/* Primary CTA + Quick Portal Copy */}
              <div className="release-reveal flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-10">
                <a
                  href="https://hermesagent.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-magnetic group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#7B61FF] px-8 py-4 text-sm sm:text-base font-semibold text-[#F0EFF4] shadow-[0_14px_44px_rgba(123,97,255,0.48)]"
                >
                  <span
                    aria-hidden="true"
                    className="btn-slide-layer absolute inset-0 translate-y-full bg-[#F0EFF4] group-hover:translate-y-0 rounded-full"
                  />
                  <span className="relative z-10 transition-colors duration-300 group-hover:text-[#0A0A14]">
                    Download Free at hermesagent.com
                  </span>
                  <ArrowUpRight className="relative z-10 h-4 w-4 transition-all duration-300 group-hover:text-[#0A0A14] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#18181B] border border-[#F0EFF4]/15 hover:border-[#7B61FF]/60 px-5 py-4 font-mono text-xs text-[#F0EFF4]/85 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#7B61FF]" />
                      <span className="text-[#7B61FF]">URL COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#7B61FF]" />
                      <span>hermesagent.com</span>
                    </>
                  )}
                </button>
              </div>

              {/* Clean Release Telemetry Grid */}
              <div className="release-reveal grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-[#F0EFF4]/10">
                {RELEASE_SPECS.map((spec) => (
                  <div
                    key={spec.label}
                    className="rounded-2xl bg-[#18181B]/80 border border-[#F0EFF4]/10 p-3.5"
                  >
                    <span className="block font-mono text-[10px] text-[#F0EFF4]/45 mb-1">
                      {spec.label}
                    </span>
                    <span className="block font-mono text-xs text-[#F0EFF4] font-medium">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right 5 cols: Vitruvian Hermes Plasma Specimen Plate (from attached engraving) */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center">
              <div className="release-reveal relative w-full max-w-sm aspect-[4/5] rounded-[2.5rem] bg-[#18181B]/55 border border-[#7B61FF]/25 p-6 flex items-center justify-center overflow-hidden">
                {/* Subtle rotating calibration ring behind Hermes */}
                <svg
                  viewBox="0 0 300 300"
                  aria-hidden="true"
                  className="spin-orbit-slow absolute w-[88%] h-[88%] opacity-35 pointer-events-none"
                >
                  <circle
                    cx="150"
                    cy="150"
                    r="138"
                    fill="none"
                    stroke="#7B61FF"
                    strokeWidth="1"
                    strokeDasharray="4 8"
                  />
                </svg>

                <img
                  src="/assets/hermes-vitruvian-plasma.png"
                  alt="Vitruvian Hermes six-arm vector engraving plate"
                  className="relative z-10 w-full h-full object-contain drop-shadow-[0_0_24px_rgba(123,97,255,0.45)]"
                />

                <div className="absolute bottom-4 inset-x-5 flex items-center justify-between font-mono text-[10px] text-[#F0EFF4]/50">
                  <span>PLATE // HERMES_VECTOR</span>
                  <span className="text-[#7B61FF]">v1.0.0</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
