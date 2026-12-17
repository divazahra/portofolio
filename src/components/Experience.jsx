import React from 'react';
import { Briefcase } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="py-20 border-t border-zinc-900">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase tracking-wider">
          <Briefcase className="w-4 h-4" />
          <span>Career &amp; Internships</span>
        </div>
        <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-zinc-100">
          Pengalaman Kerja &amp; Magang
        </h2>

        <div className="mt-10 relative border-l border-zinc-800 ml-3 space-y-10">
          {EXPERIENCES.map((exp, idx) => (
            <div key={idx} className="relative pl-8 group">
              <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-zinc-700 ring-4 ring-dark-bg group-hover:bg-emerald-400 transition-colors" />

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                <h3 className="text-lg font-semibold text-zinc-100">
                  {exp.role}{' '}
                  <span className="text-emerald-400 font-medium">@ {exp.company}</span>
                </h3>
                <span className="text-xs font-mono text-zinc-500">{exp.period}</span>
              </div>

              <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                {exp.description}
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 text-xs font-mono rounded-md bg-zinc-900 border border-zinc-800 text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
