import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function WordReveal({ text, className = '', wordClass = '' }) {
  const words = text.split(' ');
  return (
    <span className={className}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-bottom mr-[0.26em]">
          <span className={`inline-block ${wordClass}`}>{word}</span>
        </span>
      ))}
    </span>
  );
}

export default function Philosophy() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax organic bioluminescent dark-water microscopy + Tokyo NOUS neon reflection
      gsap.fromTo(
        '.manifesto-parallax-bg',
        { yPercent: -12 },
        {
          yPercent: 12,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      // SplitText-style word-by-word reveal
      gsap.fromTo(
        '.manifesto-word-neutral',
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.04,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.manifesto-block',
            start: 'top 80%',
          },
        }
      );

      gsap.fromTo(
        '.manifesto-word-drama',
        { yPercent: 115, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.055,
          ease: 'power3.out',
          delay: 0.2,
          scrollTrigger: {
            trigger: '.manifesto-block',
            start: 'top 76%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#0A0A14] text-[#F0EFF4] py-28 sm:py-40 px-6 sm:px-10 md:px-16 rounded-[2.5rem] sm:rounded-[3rem]"
    >
      {/* Parallaxing dark-water bioluminescence microscopy texture (Unsplash imageMood) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img
          src="https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1800&q=80"
          alt=""
          aria-hidden="true"
          className="manifesto-parallax-bg h-[128%] w-full object-cover opacity-[0.13] mix-blend-screen"
          style={{ filter: 'hue-rotate(55deg) saturate(1.6)' }}
        />

        {/* Subtle Tokyo Nightclub NOUS Neon ambient window reflection from attached artwork */}
        <img
          src="/assets/nous-neon.jpg"
          alt=""
          aria-hidden="true"
          className="manifesto-parallax-bg hidden md:block absolute -right-12 top-6 h-[115%] w-[44%] object-cover opacity-[0.16] mix-blend-screen rounded-[3rem]"
          style={{
            filter: 'hue-rotate(58deg) saturate(1.35)',
            maskImage: 'radial-gradient(circle at center, black 25%, transparent 74%)',
            WebkitMaskImage: 'radial-gradient(circle at center, black 25%, transparent 74%)',
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A14] via-transparent to-[#0A0A14]" />
      </div>

      <div className="manifesto-block relative z-10 max-w-6xl mx-auto">
        <div className="inline-flex items-center gap-2.5 rounded-full border border-[#7B61FF]/35 bg-[#7B61FF]/10 px-4 py-1.5 mb-10">
          <span className="h-1.5 w-1.5 rounded-full bg-[#7B61FF]" />
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F0EFF4]/85">
            02 // The Manifesto — Tokyo Nightclub × Genome Lab
          </span>
        </div>

        {/* Contrast Statement 1 — Neutral, smaller */}
        <p className="max-w-3xl font-sans text-lg sm:text-2xl md:text-[1.65rem] text-[#F0EFF4]/55 leading-relaxed tracking-[-0.015em] mb-10 sm:mb-14">
          <WordReveal
            text="Most AI software focuses on: polite mediocrity, fragile chat prompts, and settling for merely great."
            wordClass="manifesto-word-neutral"
          />
        </p>

        {/* Contrast Statement 2 — Massive, drama serif italic, accent keyword */}
        <h2 className="max-w-5xl font-serif italic font-normal text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] leading-[1.05] tracking-[-0.015em] text-[#F0EFF4]">
          <WordReveal
            text="We focus on: human and machine fused in"
            wordClass="manifesto-word-drama"
          />
          <WordReveal
            text="breakneck harmony."
            className="text-[#7B61FF]"
            wordClass="manifesto-word-drama pb-2"
          />
        </h2>

        {/* Supporting clinical divider telemetry */}
        <div className="mt-14 sm:mt-20 pt-8 border-t border-[#F0EFF4]/10 grid grid-cols-1 sm:grid-cols-3 gap-6 font-mono text-xs text-[#F0EFF4]/60">
          <div>
            <span className="text-[#7B61FF] block mb-1">AXIOM_01</span>
            <span>NEVER SETTLE FOR LESS THAN FANTASTIC</span>
          </div>
          <div>
            <span className="text-[#7B61FF] block mb-1">AXIOM_02</span>
            <span>SOVEREIGN SPEED WITHOUT HAND-HOLDING</span>
          </div>
          <div>
            <span className="text-[#7B61FF] block mb-1">AXIOM_03</span>
            <span>100% OPEN ACCESS · HERMES v1.0.0</span>
          </div>
        </div>
      </div>
    </section>
  );
}
