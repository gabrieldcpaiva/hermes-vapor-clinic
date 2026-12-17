import React from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Features from './components/Features.jsx';
import Philosophy from './components/Philosophy.jsx';
import Protocol from './components/Protocol.jsx';
import GetStarted from './components/GetStarted.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#0A0A14] text-[#18181B]">
      {/* Global inline SVG <feTurbulence> noise overlay at exact 0.05 opacity */}
      <svg
        aria-hidden="true"
        className="vapor-noise-overlay"
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="vapor-clinic-turbulence">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="4"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#vapor-clinic-turbulence)" />
      </svg>

      <Navbar />

      <main>
        <Hero />
        <Features />
        <Philosophy />
        <Protocol />
        <GetStarted />
      </main>

      <Footer />
    </div>
  );
}
