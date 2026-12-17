import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/* -------------------------------------------------------------------------- */
/* SVG MOTIF 1: Rotating Geometric Double-Helix & Concentric Synaptic Rings   */
/* -------------------------------------------------------------------------- */
function HelixConcentricMotif() {
  const rungs = Array.from({ length: 9 }, (_, i) => i);

  return (
    <div className="relative w-full h-56 sm:h-72 md:h-80 flex items-center justify-center">
      <svg
        viewBox="0 0 320 320"
        className="w-56 h-56 sm:w-72 sm:h-72 overflow-visible"
        aria-hidden="true"
      >
        {/* Outer rotating dashed genome ring */}
        <g className="spin-orbit-slow">
          <circle
            cx="160"
            cy="160"
            r="136"
            fill="none"
            stroke="#7B61FF"
            strokeOpacity="0.35"
            strokeWidth="1.25"
            strokeDasharray="6 10"
          />
          <circle cx="160" cy="24" r="4.5" fill="#7B61FF" />
          <circle cx="160" cy="296" r="4.5" fill="#F0EFF4" />
        </g>

        {/* Counter-rotating inner calibrated reticle */}
        <g className="spin-orbit-reverse">
          <circle
            cx="160"
            cy="160"
            r="102"
            fill="none"
            stroke="#F0EFF4"
            strokeOpacity="0.2"
            strokeWidth="1"
            strokeDasharray="24 12"
          />
          <polygon
            points="160,64 243,208 77,208"
            fill="none"
            stroke="#7B61FF"
            strokeOpacity="0.28"
            strokeWidth="1"
          />
        </g>

        {/* Central Double-Helix Ladder */}
        {rungs.map((idx) => {
          const y = 76 + idx * 21;
          const phase = (idx / 8) * Math.PI * 2;
          const dx = Math.sin(phase) * 44;
          const x1 = 160 - dx;
          const x2 = 160 + dx;
          return (
            <g key={idx}>
              <line
                x1={x1}
                y1={y}
                x2={x2}
                y2={y}
                stroke="#7B61FF"
                strokeOpacity="0.45"
                strokeWidth="1.5"
              />
              <circle cx={x1} cy={y} r="4" fill="#7B61FF" />
              <circle cx={x2} cy={y} r="3.5" fill="#F0EFF4" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* SVG MOTIF 2: Scanning Horizontal Laser-Line Across Biometric Cell Grid     */
/* -------------------------------------------------------------------------- */
function LaserMatrixMotif() {
  const cells = Array.from({ length: 64 }, (_, i) => i);

  return (
    <div className="relative w-full h-56 sm:h-72 md:h-80 flex items-center justify-center">
      <div className="relative w-56 h-56 sm:w-68 sm:h-68 rounded-[2rem] bg-[#0A0A14] border border-[#7B61FF]/35 p-4 overflow-hidden shadow-[inset_0_0_40px_rgba(123,97,255,0.14)]">
        <svg
          viewBox="0 0 240 240"
          className="w-full h-full overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="laser-beam-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7B61FF" stopOpacity="0.15" />
              <stop offset="50%" stopColor="#F0EFF4" stopOpacity="1" />
              <stop offset="100%" stopColor="#7B61FF" stopOpacity="0.15" />
            </linearGradient>
          </defs>

          {/* 8x8 SVG Sequencing Cell Matrix */}
          {cells.map((idx) => {
            const row = Math.floor(idx / 8);
            const col = idx % 8;
            const cx = 21 + col * 28;
            const cy = 21 + row * 28;
            const active = (idx * 7 + 3) % 5 === 0;
            const hot = (idx * 11 + 1) % 9 === 0;
            return (
              <g key={idx}>
                {hot && (
                  <circle
                    cx={cx}
                    cy={cy}
                    r="8"
                    fill="#7B61FF"
                    fillOpacity="0.22"
                  />
                )}
                <circle
                  cx={cx}
                  cy={cy}
                  r={hot ? 4.2 : active ? 3.2 : 2.2}
                  fill={hot ? '#7B61FF' : '#F0EFF4'}
                  fillOpacity={hot ? 1 : active ? 0.78 : 0.2}
                />
              </g>
            );
          })}
        </svg>

        {/* Horizontal Scanning Laser Line */}
        <div
          aria-hidden="true"
          className="laser-scan-beam absolute inset-x-2 h-[2px] bg-[#7B61FF] shadow-[0_0_18px_4px_rgba(123,97,255,0.9)]"
        />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* SVG MOTIF 3: Pulsing EKG / Synaptic Resonance Waveform (stroke-dashoffset) */
/* -------------------------------------------------------------------------- */
function WaveformMotif() {
  return (
    <div className="relative w-full h-56 sm:h-72 md:h-80 flex items-center justify-center">
      <div className="relative w-full max-w-sm rounded-[2rem] bg-[#0A0A14] border border-[#7B61FF]/35 p-6 overflow-hidden">
        <div className="flex items-center justify-between font-mono text-[10px] text-[#F0EFF4]/55 mb-4">
          <span>RESONANCE // LOCK</span>
          <span className="text-[#7B61FF]">144.0 Hz · SYNCED</span>
        </div>

        <svg
          viewBox="0 0 360 120"
          className="w-full h-28 overflow-visible"
          aria-hidden="true"
        >
          {/* Reference baseline grid */}
          <line x1="0" y1="60" x2="360" y2="60" stroke="#F0EFF4" strokeOpacity="0.1" />
          <line x1="0" y1="25" x2="360" y2="25" stroke="#F0EFF4" strokeOpacity="0.06" />
          <line x1="0" y1="95" x2="360" y2="95" stroke="#F0EFF4" strokeOpacity="0.06" />

          {/* Ghost trace */}
          <path
            d="M 0 60 L 54 60 L 70 44 L 84 68 L 104 60 L 138 60 L 154 14 L 172 106 L 190 32 L 206 74 L 222 60 L 278 60 L 296 28 L 312 84 L 328 60 L 360 60"
            fill="none"
            stroke="#7B61FF"
            strokeOpacity="0.2"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Active pulsing stroke-dashoffset EKG wave */}
          <path
            d="M 0 60 L 54 60 L 70 44 L 84 68 L 104 60 L 138 60 L 154 14 L 172 106 L 190 32 L 206 74 L 222 60 L 278 60 L 296 28 L 312 84 L 328 60 L 360 60"
            fill="none"
            stroke="#7B61FF"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="ekg-wave-path drop-shadow-[0_0_12px_rgba(123,97,255,0.95)]"
          />
        </svg>

        <div className="flex items-center justify-between font-mono text-[10px] text-[#F0EFF4]/50 mt-3">
          <span>HUMAN_INTENT: 1.00</span>
          <span>MACHINE_GAIN: ∞</span>
        </div>
      </div>
    </div>
  );
}

const PROTOCOL_STEPS = [
  {
    step: '01',
    code: 'PHASE_01 // GENOME_INGEST',
    title: 'Sequence Your Entire Intent',
    description:
      'Hermes maps repository topology, context depth, and tool vectors in milliseconds — locking onto your true objective without tedious hand-holding.',
    Motif: HelixConcentricMotif,
  },
  {
    step: '02',
    code: 'PHASE_02 // VECTOR_CONQUEST',
    title: 'Parallel Breakneck Execution',
    description:
      'Autonomous execution sweeps across your stack like a precision laser grid — synthesizing, verifying, and self-correcting until every edge is razor-clean.',
    Motif: LaserMatrixMotif,
  },
  {
    step: '03',
    code: 'PHASE_03 // HARMONY_LOCK',
    title: 'Unshackled Human-Machine Flow',
    description:
      'Zero friction between human vision and machine velocity. Direct at the speed of instinct and deliver work that refuses to settle for merely great.',
    Motif: WaveformMotif,
  },
];

export default function Protocol() {
  const stageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const card1 = '.protocol-card-0';
      const card2 = '.protocol-card-1';
      const card3 = '.protocol-card-2';

      gsap.set(card2, { yPercent: 108 });
      gsap.set(card3, { yPercent: 108 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stageRef.current,
          start: 'top top',
          end: '+=240%',
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
        },
      });

      // Card 2 enters while Card 1 scales to 0.9, blurs to 20px, and fades to 0.5
      tl.to(
        card1,
        {
          scale: 0.9,
          filter: 'blur(20px)',
          opacity: 0.5,
          duration: 1,
          ease: 'power2.inOut',
        },
        0
      )
        .to(
          card2,
          {
            yPercent: 0,
            duration: 1,
            ease: 'power2.inOut',
          },
          0
        )
        // Card 3 enters while Card 2 scales to 0.9, blurs to 20px, and fades to 0.5
        .to(
          card2,
          {
            scale: 0.9,
            filter: 'blur(20px)',
            opacity: 0.5,
            duration: 1,
            ease: 'power2.inOut',
          },
          1.1
        )
        .to(
          card1,
          {
            scale: 0.84,
            opacity: 0.2,
            duration: 1,
            ease: 'power2.inOut',
          },
          1.1
        )
        .to(
          card3,
          {
            yPercent: 0,
            duration: 1,
            ease: 'power2.inOut',
          },
          1.1
        );
    }, stageRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="protocol" className="relative bg-[#F0EFF4] text-[#18181B]">
      {/* Pinned Full-Screen Stacking Stage */}
      <div
        ref={stageRef}
        className="relative h-[100dvh] w-full overflow-hidden flex flex-col justify-center px-4 sm:px-10 md:px-16"
      >
        {/* Ambient Stage Header */}
        <div className="max-w-6xl w-full mx-auto mb-4 sm:mb-6 flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#18181B]/70">
            03 // Sticky Stacking Execution Archive
          </span>
          <span className="font-mono text-[11px] text-[#7B61FF]">SCROLL TO SEQUENCE ↓</span>
        </div>

        {/* Stacking Cards Viewport Frame */}
        <div className="relative max-w-6xl w-full mx-auto h-[76dvh] sm:h-[74dvh]">
          {PROTOCOL_STEPS.map(({ step, code, title, description, Motif }, index) => (
            <article
              key={step}
              style={{ zIndex: 10 + index * 10 }}
              className={`protocol-card-${index} absolute inset-0 rounded-[2.25rem] sm:rounded-[3rem] bg-[#18181B] text-[#F0EFF4] border border-[#7B61FF]/30 shadow-[0_32px_90px_rgba(10,10,20,0.35)] p-6 sm:p-10 md:p-14 flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-10 overflow-hidden will-change-transform`}
            >
              {/* Left Column: Step Telemetry + Copy */}
              <div className="w-full lg:w-1/2 flex flex-col justify-between h-full">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs sm:text-sm px-3.5 py-1 rounded-full bg-[#7B61FF]/20 border border-[#7B61FF]/45 text-[#7B61FF]">
                    STEP {step} / 03
                  </span>
                  <span className="font-mono text-[11px] text-[#F0EFF4]/50 hidden sm:inline">
                    {code}
                  </span>
                </div>

                <div className="my-auto py-3">
                  <span className="block font-mono text-4xl sm:text-6xl font-semibold text-[#7B61FF]/35 mb-2 sm:mb-4">
                    {step}
                  </span>
                  <h3 className="font-sans font-bold tracking-[-0.03em] text-2xl sm:text-4xl md:text-[2.65rem] text-[#F0EFF4] leading-[1.08] mb-3 sm:mb-4">
                    {title}
                  </h3>
                  <p className="font-sans text-sm sm:text-base md:text-lg text-[#F0EFF4]/75 leading-relaxed max-w-xl">
                    {description}
                  </p>
                </div>

                <div className="flex items-center gap-4 pt-3 border-t border-[#F0EFF4]/10 font-mono text-[11px] text-[#F0EFF4]/50">
                  <span>HERMES_CORE // v1.0.0</span>
                  <span className="text-[#7B61FF]">·</span>
                  <span>STATUS: LOCKED</span>
                </div>
              </div>

              {/* Right Column: Bespoke Geometric / Laser / Waveform Motif */}
              <div className="w-full lg:w-1/2 flex items-center justify-center">
                <Motif />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
