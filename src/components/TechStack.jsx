import React from 'react';
import { Cpu } from 'lucide-react';
import { TECH_CAROUSEL_ROW_1, TECH_CAROUSEL_ROW_2 } from '../data/portfolioData';

function TechPill({ item }) {
  return (
    <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-dark-card border border-zinc-800/90 hover:border-emerald-500/40 transition-colors shrink-0">
      <img
        src={item.icon}
        alt={item.name}
        className={`w-6 h-6 object-contain ${item.invert ? 'invert' : ''}`}
      />
      <span className="text-sm font-medium text-zinc-200 whitespace-nowrap">
        {item.name}
      </span>
    </div>
  );
}

export default function TechStack() {
  return (
    <section id="stack" className="py-20 border-t border-zinc-900 overflow-hidden">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase tracking-wider">
          <Cpu className="w-4 h-4" />
          <span>Skills &amp; Ecosystem</span>
        </div>
        <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-zinc-100">
          Tech Stack &amp; Tools
        </h2>
        <p className="mt-2 text-sm text-zinc-400">
          Arahkan kursor ke logo untuk menjeda animasi.
        </p>
      </div>

      {/* Auto-Scrolling Dual Marquee Carousel */}
      <div className="mt-10 relative max-w-6xl mx-auto pause-on-hover space-y-4">
        {/* Left & Right Edge Fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-dark-bg to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-dark-bg to-transparent z-10" />

        {/* Row 1: Leftward */}
        <div className="flex overflow-hidden">
          <div className="flex gap-4 animate-marquee pr-4">
            {[...TECH_CAROUSEL_ROW_1, ...TECH_CAROUSEL_ROW_1].map((item, idx) => (
              <TechPill key={`r1-${idx}`} item={item} />
            ))}
          </div>
        </div>

        {/* Row 2: Rightward */}
        <div className="flex overflow-hidden">
          <div className="flex gap-4 animate-marquee-reverse pr-4">
            {[...TECH_CAROUSEL_ROW_2, ...TECH_CAROUSEL_ROW_2].map((item, idx) => (
              <TechPill key={`r2-${idx}`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
