import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative bg-[#0A0A14] text-[#F0EFF4] rounded-t-[4rem] border-t border-[#7B61FF]/25 pt-16 sm:pt-24 pb-12 px-6 sm:px-10 md:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-[#F0EFF4]/10">
          {/* Brand + Tagline + System Operational status */}
          <div className="md:col-span-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <span className="h-2.5 w-2.5 rounded-full bg-[#7B61FF]" />
                <span className="font-sans font-bold tracking-[-0.03em] text-xl">
                  HERMES AGENT
                </span>
                <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-[#7B61FF]/15 border border-[#7B61FF]/40 text-[#7B61FF]">
                  v1.0.0
                </span>
              </div>

              <p className="font-serif italic text-2xl sm:text-3xl text-[#F0EFF4]/90 mb-3">
                Why settle for great?
              </p>
              <p className="font-sans text-sm text-[#F0EFF4]/60 max-w-md leading-relaxed">
                Human and machine working in perfect harmony at breakneck speed. Unshackle yourself
                with sovereign autonomous intelligence.
              </p>
            </div>

            {/* Required System Operational status indicator with pulsing green dot + monospace label */}
            <div className="mt-8 inline-flex items-center gap-3 self-start rounded-full bg-[#18181B] border border-[#F0EFF4]/12 px-4 py-2">
              <span aria-hidden="true" className="status-dot-operational" />
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F0EFF4]/90">
                System Operational · v1.0.0 Nodes Online
              </span>
            </div>
          </div>

          {/* Navigation Column 1 */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[#7B61FF] mb-4">
              Instrument
            </h3>
            <ul className="space-y-3 font-sans text-sm text-[#F0EFF4]/75">
              <li>
                <a href="#hero" className="link-lift inline-block hover:text-[#F0EFF4]">
                  Opening Shot
                </a>
              </li>
              <li>
                <a href="#features" className="link-lift inline-block hover:text-[#F0EFF4]">
                  Functional Artifacts
                </a>
              </li>
              <li>
                <a href="#philosophy" className="link-lift inline-block hover:text-[#F0EFF4]">
                  The Manifesto
                </a>
              </li>
              <li>
                <a href="#protocol" className="link-lift inline-block hover:text-[#F0EFF4]">
                  Stacking Protocol
                </a>
              </li>
            </ul>
          </div>

          {/* Navigation Column 2 */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[#7B61FF] mb-4">
              Release Portal
            </h3>
            <ul className="space-y-3 font-sans text-sm text-[#F0EFF4]/75">
              <li>
                <a
                  href="https://hermesagent.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-lift inline-flex items-center gap-1 hover:text-[#F0EFF4]"
                >
                  <span>hermesagent.com</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#7B61FF]" />
                </a>
              </li>
              <li>
                <a href="#download" className="link-lift inline-block hover:text-[#F0EFF4]">
                  Download v1.0.0 ($0.00)
                </a>
              </li>
              <li>
                <a
                  href="https://hermesagent.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-lift inline-block hover:text-[#F0EFF4]"
                >
                  Release Notes 1.0.0
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal & Bottom Telemetry */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-xs text-[#F0EFF4]/45">
          <span>© 2026 Hermes Agent. All rights reserved.</span>
          <div className="flex flex-wrap items-center gap-6">
            <span>PRESET // VAPOR_CLINIC</span>
            <a
              href="https://hermesagent.com"
              target="_blank"
              rel="noopener noreferrer"
              className="link-lift hover:text-[#F0EFF4]/80"
            >
              Open Access License
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
