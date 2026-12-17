import React from 'react';
import { Image as ImageIcon } from 'lucide-react';
import { POSTERS } from '../data/portfolioData';

export default function Posters() {
  return (
    <section id="posters" className="py-20 border-t border-zinc-900">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase tracking-wider">
          <ImageIcon className="w-4 h-4" />
          <span>Visual Showcase</span>
        </div>
        <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-zinc-100">
          Poster Karya
        </h2>
        <p className="mt-2 text-sm text-zinc-400">
          Beberapa desain poster yang pernah dibuat.
        </p>

        {/* 3-Column A4 Poster Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {POSTERS.map((poster, idx) => (
            <div
              key={idx}
              className="group rounded-2xl bg-dark-card border border-zinc-800/90 hover:border-emerald-500/40 overflow-hidden transition-all flex flex-col"
            >
              <div className="relative aspect-[210/297] w-full overflow-hidden bg-zinc-900">
                <img
                  src={poster.image}
                  alt={poster.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-5">
                <div className="flex items-center justify-between text-xs font-mono text-emerald-400">
                  <span>{poster.category}</span>
                  <span className="text-zinc-500">{poster.year}</span>
                </div>
                <h3 className="mt-1.5 text-base font-bold text-zinc-100 group-hover:text-emerald-300 transition-colors">
                  {poster.title}
                </h3>
                <p className="mt-1.5 text-xs text-zinc-400 leading-relaxed">
                  {poster.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}