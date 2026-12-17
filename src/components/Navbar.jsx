import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Artifacts', href: '#features' },
  { label: 'Manifesto', href: '#philosophy' },
  { label: 'Protocol', href: '#protocol' },
  { label: 'Release', href: '#download' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const heroEl = document.getElementById('hero');
    if (!heroEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setScrolled(!entry.isIntersecting);
      },
      {
        root: null,
        threshold: 0.08,
      }
    );

    observer.observe(heroEl);
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed top-4 md:top-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-1.75rem)] max-w-5xl">
      <nav
        aria-label="Primary Navigation"
        className={`flex items-center justify-between px-4 sm:px-6 py-2.5 sm:py-3 rounded-full transition-all duration-500 ${
          scrolled
            ? 'bg-[#F0EFF4]/75 backdrop-blur-xl text-[#18181B] border border-[#18181B]/15 shadow-[0_18px_50px_rgba(10,10,20,0.22)]'
            : 'bg-[#0A0A14]/25 backdrop-blur-md text-[#F0EFF4] border border-[#F0EFF4]/15'
        }`}
      >
        {/* Brand */}
        <a
          href="#hero"
          className="flex items-center gap-2.5 link-lift group"
          onClick={() => setMenuOpen(false)}
        >
          <span className="relative flex h-2.5 w-2.5 items-center justify-center">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#7B61FF] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#7B61FF]" />
          </span>
          <span className="font-sans font-bold tracking-[-0.03em] text-sm sm:text-base">
            HERMES AGENT
          </span>
          <span
            className={`hidden sm:inline-block font-mono text-[10px] px-2 py-0.5 rounded-full border ${
              scrolled
                ? 'border-[#18181B]/15 bg-[#0A0A14]/5 text-[#18181B]/80'
                : 'border-[#7B61FF]/40 bg-[#7B61FF]/15 text-[#F0EFF4]'
            }`}
          >
            v1.0.0
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`link-lift text-xs font-mono uppercase tracking-[0.12em] ${
                scrolled
                  ? 'text-[#18181B]/80 hover:text-[#7B61FF]'
                  : 'text-[#F0EFF4]/80 hover:text-[#F0EFF4]'
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-2">
          <a
            href="https://hermesagent.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-magnetic group inline-flex items-center gap-1.5 rounded-full bg-[#7B61FF] px-4 sm:px-5 py-2 text-xs sm:text-sm font-semibold text-[#F0EFF4] shadow-[0_8px_24px_rgba(123,97,255,0.38)]"
          >
            <span
              aria-hidden="true"
              className="btn-slide-layer absolute inset-0 translate-y-full bg-[#0A0A14] group-hover:translate-y-0 rounded-full"
            />
            <span className="relative z-10 font-sans tracking-tight">Download Free</span>
            <ArrowUpRight className="relative z-10 h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className={`md:hidden inline-flex items-center justify-center h-9 w-9 rounded-full border transition-colors ${
              scrolled
                ? 'border-[#18181B]/15 text-[#18181B] hover:bg-[#18181B]/5'
                : 'border-[#F0EFF4]/20 text-[#F0EFF4] hover:bg-[#F0EFF4]/10'
            }`}
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Collapsed Panel */}
      {menuOpen && (
        <div className="md:hidden mt-2.5 rounded-[2rem] bg-[#0A0A14]/95 backdrop-blur-2xl border border-[#7B61FF]/30 p-5 text-[#F0EFF4] shadow-[0_24px_60px_rgba(10,10,20,0.65)]">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between py-2 px-3 rounded-[1.25rem] hover:bg-[#7B61FF]/15 font-mono text-xs uppercase tracking-[0.14em] text-[#F0EFF4]/90"
              >
                <span>{item.label}</span>
                <span className="text-[#7B61FF]">↗</span>
              </a>
            ))}
          </div>
          <div className="mt-4 pt-3 border-t border-[#F0EFF4]/10 flex items-center justify-between font-mono text-[11px] text-[#F0EFF4]/60">
            <span>HERMES AGENT v1.0.0</span>
            <span className="text-[#7B61FF]">$0.00 · FREE</span>
          </div>
        </div>
      )}
    </header>
  );
}
