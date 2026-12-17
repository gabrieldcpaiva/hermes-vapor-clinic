import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Activity, Check, Cpu, Layers, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

/* -------------------------------------------------------------------------- */
/* CARD 1 — DIAGNOSTIC SHUFFLER (Value Prop 1: Refuse anything less...)       */
/* -------------------------------------------------------------------------- */
const INITIAL_SPECIMENS = [
  {
    id: 'SPEC-01',
    tag: 'ZERO-SLOP SYNTHESIS',
    metric: '99.94% PURITY',
    detail: 'Purges generic boilerplate before a single token lands.',
  },
  {
    id: 'SPEC-02',
    tag: 'PEAK-GRADE REASONING',
    metric: '0.38ms DISPATCH',
    detail: 'Deep multi-hop architecture locked at breakneck cadence.',
  },
  {
    id: 'SPEC-03',
    tag: 'FANTASTIC THRESHOLD',
    metric: 'TIER // SOVEREIGN',
    detail: 'Self-critiques and elevates every artifact beyond merely great.',
  },
];

function DiagnosticShuffler() {
  const [cards, setCards] = useState(INITIAL_SPECIMENS);

  const cycleCards = () => {
    setCards((prev) => {
      const copy = [...prev];
      const last = copy.pop();
      if (last) copy.unshift(last);
      return copy;
    });
  };

  useEffect(() => {
    const interval = setInterval(cycleCards, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      onClick={cycleCards}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          cycleCards();
        }
      }}
      aria-label="Cycle diagnostic specimen cards"
      className="relative h-56 w-full rounded-[1.75rem] bg-[#0A0A14] p-4 overflow-hidden border border-[#18181B]/10 cursor-pointer select-none"
    >
      <div className="flex items-center justify-between mb-2 px-1">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#F0EFF4]/55">
          QUALITY_GATE // AUTO_CYCLE
        </span>
        <span className="font-mono text-[10px] text-[#7B61FF]">TAP TO CYCLE ↻</span>
      </div>

      <div className="relative h-40 w-full mt-2">
        {cards.map((card, index) => {
          const translateY = index * 16;
          const scale = 1 - index * 0.055;
          const zIndex = 30 - index * 10;
          const opacity = index === 0 ? 1 : index === 1 ? 0.72 : 0.42;

          return (
            <div
              key={card.id}
              style={{
                transform: `translateY(${translateY}px) scale(${scale})`,
                zIndex,
                opacity,
              }}
              className={`shuffler-spring absolute inset-x-0 top-0 rounded-[1.35rem] p-4 border ${
                index === 0
                  ? 'bg-[#18181B] border-[#7B61FF]/60 shadow-[0_14px_34px_rgba(123,97,255,0.24)]'
                  : 'bg-[#0A0A14] border-[#F0EFF4]/12'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-[#7B61FF]/20 text-[#7B61FF] border border-[#7B61FF]/35">
                  {card.id}
                </span>
                <span className="font-mono text-[10px] text-[#F0EFF4]/75">{card.metric}</span>
              </div>
              <p className="font-sans font-semibold text-xs sm:text-sm text-[#F0EFF4] tracking-tight">
                {card.tag}
              </p>
              <p className="font-sans text-[11px] text-[#F0EFF4]/65 mt-1 line-clamp-2">
                {card.detail}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* CARD 2 — TELEMETRY TYPEWRITER (Value Prop 2: All yours to conquer)         */
/* -------------------------------------------------------------------------- */
const TELEMETRY_MESSAGES = [
  '> hermes init --domain="full-stack" --velocity=breakneck\n[OK] 64 modules indexed in 112ms. Territory mapped.',
  '> hermes conquer --target="distributed-swarm"\n[OK] Zero bottlenecks. All pipelines yours to command.',
  '> hermes verify --standard="uncompromising"\n[OK] Checksums locked. Ready for sovereign deployment.',
];

function TelemetryTypewriter() {
  const [msgIndex, setMsgIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');

  useEffect(() => {
    const fullText = TELEMETRY_MESSAGES[msgIndex];
    let charPos = 0;
    let holdTimer = null;

    const typingInterval = setInterval(() => {
      charPos += 1;
      setDisplayed(fullText.slice(0, charPos));

      if (charPos >= fullText.length) {
        clearInterval(typingInterval);
        holdTimer = setTimeout(() => {
          setDisplayed('');
          setMsgIndex((prev) => (prev + 1) % TELEMETRY_MESSAGES.length);
        }, 2100);
      }
    }, 28);

    return () => {
      clearInterval(typingInterval);
      if (holdTimer) clearTimeout(holdTimer);
    };
  }, [msgIndex]);

  return (
    <div className="relative h-56 w-full rounded-[1.75rem] bg-[#0A0A14] p-4 border border-[#18181B]/10 flex flex-col justify-between overflow-hidden">
      {/* Header bar with Live Feed + pulsing dot */}
      <div className="flex items-center justify-between border-b border-[#F0EFF4]/10 pb-2.5">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#7B61FF] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#7B61FF]" />
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#F0EFF4]/90">
            Live Feed
          </span>
        </div>
        <span className="font-mono text-[10px] text-[#7B61FF]">CONQUEST_STREAM // v1.0</span>
      </div>

      {/* Monospace stream body */}
      <div className="my-auto py-2 font-mono text-xs leading-relaxed text-[#F0EFF4]/90 whitespace-pre-wrap min-h-[5.5rem]">
        <span>{displayed}</span>
        <span
          aria-hidden="true"
          className="cursor-blink inline-block w-2 h-3.5 bg-[#7B61FF] align-middle ml-1"
        />
      </div>

      {/* Bottom telemetry bar */}
      <div className="flex items-center justify-between pt-2 border-t border-[#F0EFF4]/10 font-mono text-[10px] text-[#F0EFF4]/50">
        <span>THREADS: 16 ACTIVE</span>
        <span>LATENCY: 0.4ms</span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* CARD 3 — CURSOR PROTOCOL SCHEDULER (Value Prop 3: Unshackle yourself)      */
/* -------------------------------------------------------------------------- */
const DAYS = [
  { short: 'S', id: 0 },
  { short: 'M', id: 1 },
  { short: 'T', id: 2 },
  { short: 'W', id: 3 },
  { short: 'T', id: 4 },
  { short: 'F', id: 5 },
  { short: 'S', id: 6 },
];

function CursorProtocolScheduler() {
  const [activeDays, setActiveDays] = useState([1, 3, 4]);
  const [pressedDay, setPressedDay] = useState(null);
  const [savePressed, setSavePressed] = useState(false);
  const [savedToast, setSavedToast] = useState(false);
  const [cursorState, setCursorState] = useState({
    x: 18,
    y: 120,
    opacity: 0,
    clicking: false,
  });

  useEffect(() => {
    const targets = [2, 5, 0];
    let step = 0;
    const timers = [];

    const runSequence = () => {
      const targetDay = targets[step % targets.length];
      step += 1;

      const dayX = 20 + targetDay * 36;
      const dayY = 66;

      // 1. Cursor enters from bottom-left
      setCursorState({ x: 16, y: 132, opacity: 1, clicking: false });

      // 2. Glide to target day cell
      timers.push(
        setTimeout(() => {
          setCursorState({ x: dayX, y: dayY, opacity: 1, clicking: false });
        }, 380)
      );

      // 3. Click press on day cell
      timers.push(
        setTimeout(() => {
          setCursorState({ x: dayX, y: dayY, opacity: 1, clicking: true });
          setPressedDay(targetDay);
          setActiveDays((prev) =>
            prev.includes(targetDay) ? prev : [...prev, targetDay]
          );
        }, 1050)
      );

      // 4. Release day cell & glide to Save button
      timers.push(
        setTimeout(() => {
          setPressedDay(null);
          setCursorState({ x: 212, y: 126, opacity: 1, clicking: false });
        }, 1320)
      );

      // 5. Click Save button
      timers.push(
        setTimeout(() => {
          setCursorState({ x: 212, y: 126, opacity: 1, clicking: true });
          setSavePressed(true);
          setSavedToast(true);
        }, 1980)
      );

      // 6. Release Save & fade cursor out
      timers.push(
        setTimeout(() => {
          setSavePressed(false);
          setCursorState({ x: 224, y: 138, opacity: 0, clicking: false });
        }, 2280)
      );

      // 7. Reset cycle gracefully if full
      timers.push(
        setTimeout(() => {
          setSavedToast(false);
          setActiveDays((prev) => (prev.length >= 6 ? [1, 3] : prev));
        }, 3200)
      );
    };

    runSequence();
    const loop = setInterval(runSequence, 3800);

    return () => {
      clearInterval(loop);
      timers.forEach(clearTimeout);
    };
  }, []);

  const toggleDayManual = (dayId) => {
    setActiveDays((prev) =>
      prev.includes(dayId) ? prev.filter((d) => d !== dayId) : [...prev, dayId]
    );
  };

  return (
    <div className="relative h-56 w-full rounded-[1.75rem] bg-[#0A0A14] p-4 border border-[#18181B]/10 flex flex-col justify-between overflow-hidden select-none">
      {/* Top header */}
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#F0EFF4]/60">
          AUTONOMOUS_CADENCE // 24x7
        </span>
        <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-[#7B61FF]/20 text-[#7B61FF]">
          {savedToast ? 'PROTOCOL ARMED' : 'UNSHACKLED'}
        </span>
      </div>

      {/* 7-day S M T W T F S Grid */}
      <div className="grid grid-cols-7 gap-1.5 my-auto pt-2">
        {DAYS.map((day) => {
          const isActive = activeDays.includes(day.id);
          const isPressed = pressedDay === day.id;
          return (
            <button
              key={day.id}
              type="button"
              onClick={() => toggleDayManual(day.id)}
              style={{
                transform: isPressed ? 'scale(0.92)' : 'scale(1)',
              }}
              className={`h-11 rounded-2xl font-mono text-xs font-medium transition-all duration-200 border flex flex-col items-center justify-center gap-1 ${
                isActive
                  ? 'bg-[#7B61FF] text-[#F0EFF4] border-[#F0EFF4]/30 shadow-[0_6px_18px_rgba(123,97,255,0.45)]'
                  : 'bg-[#18181B] text-[#F0EFF4]/55 border-[#F0EFF4]/10 hover:border-[#7B61FF]/40'
              }`}
            >
              <span>{day.short}</span>
              <span
                className={`h-1 w-1 rounded-full ${
                  isActive ? 'bg-[#F0EFF4]' : 'bg-[#F0EFF4]/20'
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Footer row with Save button */}
      <div className="flex items-center justify-between pt-2 border-t border-[#F0EFF4]/10">
        <span className="font-mono text-[10px] text-[#F0EFF4]/55">
          {activeDays.length}/7 CYCLES DELEGATED
        </span>
        <button
          type="button"
          onClick={() => setSavedToast(true)}
          style={{
            transform: savePressed ? 'scale(0.94)' : 'scale(1)',
          }}
          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 font-mono text-[11px] transition-all duration-200 ${
            savedToast
              ? 'bg-[#7B61FF] text-[#F0EFF4] shadow-[0_0_20px_rgba(123,97,255,0.6)]'
              : 'bg-[#F0EFF4] text-[#0A0A14]'
          }`}
        >
          {savedToast && <Check className="h-3 w-3" />}
          <span>{savedToast ? 'Saved' : 'Save'}</span>
        </button>
      </div>

      {/* Animated SVG Precision Cursor */}
      <div
        aria-hidden="true"
        style={{
          transform: `translate3d(${cursorState.x}px, ${cursorState.y}px, 0) scale(${
            cursorState.clicking ? 0.88 : 1
          })`,
          opacity: cursorState.opacity,
          transition:
            'transform 0.56s cubic-bezier(0.25, 0.46, 0.45, 0.94), opacity 0.3s ease',
        }}
        className="pointer-events-none absolute top-0 left-0 z-30"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-[0_4px_12px_rgba(123,97,255,0.75)]"
        >
          <path
            d="M4 3L11.2 20.2L13.9 13.9L20.2 11.2L4 3Z"
            fill="#F0EFF4"
            stroke="#7B61FF"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* FEATURES SECTION                                                           */
/* -------------------------------------------------------------------------- */
export default function Features() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.feature-header-reveal',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );

      gsap.fromTo(
        '.feature-artifact-card',
        { y: 44, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.feature-cards-grid',
            start: 'top 82%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="features"
      ref={sectionRef}
      className="relative bg-[#F0EFF4] text-[#18181B] py-24 sm:py-32 px-6 sm:px-10 md:px-16 rounded-t-[3rem] -mt-6 z-20"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 sm:mb-20">
          <div className="max-w-2xl">
            <div className="feature-header-reveal inline-flex items-center gap-2 rounded-full bg-[#0A0A14]/5 border border-[#18181B]/10 px-3.5 py-1 mb-4">
              <Sparkles className="h-3.5 w-3.5 text-[#7B61FF]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#18181B]/75">
                01 // Interactive Functional Artifacts
              </span>
            </div>
            <h2 className="feature-header-reveal font-sans font-bold tracking-[-0.03em] text-3xl sm:text-4xl md:text-5xl text-[#18181B] leading-[1.08]">
              Engineered for minds that{' '}
              <span className="font-serif italic font-normal text-[#7B61FF] text-4xl sm:text-5xl md:text-6xl">
                refuse average.
              </span>
            </h2>
          </div>
          <p className="feature-header-reveal font-mono text-xs text-[#18181B]/65 max-w-xs">
            LIVE TELEMETRY // Three active sub-instruments powering the Hermes Agent 1.0.0 runtime.
          </p>
        </div>

        {/* 3 Functional Micro-UI Cards */}
        <div className="feature-cards-grid grid grid-cols-1 lg:grid-cols-3 gap-7">
          {/* Card 1 */}
          <article className="feature-artifact-card group rounded-[2rem] bg-[#F0EFF4] border border-[#18181B]/12 p-6 sm:p-7 shadow-[0_24px_60px_-15px_rgba(10,10,20,0.1)] hover:border-[#7B61FF]/45 transition-colors duration-300 flex flex-col justify-between">
            <DiagnosticShuffler />
            <div className="mt-7">
              <div className="flex items-center gap-2 font-mono text-[11px] text-[#7B61FF] mb-2">
                <Layers className="h-3.5 w-3.5" />
                <span>ARTIFACT_01 // ZERO COMPROMISE</span>
              </div>
              <h3 className="font-sans font-bold text-xl tracking-[-0.02em] text-[#18181B] mb-2.5">
                Nothing Less Than Fantastic
              </h3>
              <p className="font-sans text-sm text-[#18181B]/75 leading-relaxed">
                We think you shouldn&apos;t settle for anything less than fucking fantastic. Every
                execution loop self-audits, discards shallow patterns, and locks onto peak-grade
                craft.
              </p>
            </div>
          </article>

          {/* Card 2 */}
          <article className="feature-artifact-card group rounded-[2rem] bg-[#F0EFF4] border border-[#18181B]/12 p-6 sm:p-7 shadow-[0_24px_60px_-15px_rgba(10,10,20,0.1)] hover:border-[#7B61FF]/45 transition-colors duration-300 flex flex-col justify-between">
            <TelemetryTypewriter />
            <div className="mt-7">
              <div className="flex items-center gap-2 font-mono text-[11px] text-[#7B61FF] mb-2">
                <Activity className="h-3.5 w-3.5" />
                <span>ARTIFACT_02 // TOTAL COMMAND</span>
              </div>
              <h3 className="font-sans font-bold text-xl tracking-[-0.02em] text-[#18181B] mb-2.5">
                All Yours to Conquer
              </h3>
              <p className="font-sans text-sm text-[#18181B]/75 leading-relaxed">
                With Hermes it&apos;s all yours to conquer. Traverse complex codebases, orchestrate
                parallel toolchains, and turn impossible scopes into shipped reality at breakneck
                speed.
              </p>
            </div>
          </article>

          {/* Card 3 */}
          <article className="feature-artifact-card group rounded-[2rem] bg-[#F0EFF4] border border-[#18181B]/12 p-6 sm:p-7 shadow-[0_24px_60px_-15px_rgba(10,10,20,0.1)] hover:border-[#7B61FF]/45 transition-colors duration-300 flex flex-col justify-between">
            <CursorProtocolScheduler />
            <div className="mt-7">
              <div className="flex items-center gap-2 font-mono text-[11px] text-[#7B61FF] mb-2">
                <Cpu className="h-3.5 w-3.5" />
                <span>ARTIFACT_03 // SOVEREIGN AUTONOMY</span>
              </div>
              <h3 className="font-sans font-bold text-xl tracking-[-0.02em] text-[#18181B] mb-2.5">
                Unshackle Yourself
              </h3>
              <p className="font-sans text-sm text-[#18181B]/75 leading-relaxed">
                Unshackle yourself with Hermes Agent. Offload repetitive operational weight onto
                persistent autonomous protocols so your mind stays purely in creative direction.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
