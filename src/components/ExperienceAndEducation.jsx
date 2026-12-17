import React from 'react';
import { Briefcase, GraduationCap, Award } from 'lucide-react';
import { EXPERIENCES, EDUCATION } from '../data/portfolioData';

export default function ExperienceAndEducation() {
  return (
    <section id="experience" className="py-20 border-t border-zinc-900">
      <div className="max-w-5xl mx-auto px-6">
        {/* 2 Kolom di Desktop: Kiri Pengalaman Kerja, Kanan Card Pendidikan (di bawah / sejajar) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* KOLOM KIRI: PENGALAMAN KERJA & MAGANG */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase tracking-wider">
              <Briefcase className="w-4 h-4" />
              <span>Career &amp; Internships</span>
            </div>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-zinc-100">
              Pengalaman Kerja &amp; Magang
            </h2>

            <div className="mt-8 relative border-l border-zinc-800 ml-3 space-y-9">
              {EXPERIENCES.map((exp, idx) => (
                <div key={idx} className="relative pl-7 group">
                  <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-zinc-700 ring-4 ring-dark-bg group-hover:bg-emerald-400 transition-colors" />

                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <h3 className="text-base sm:text-lg font-semibold text-zinc-100">
                      {exp.role}{' '}
                      <span className="text-emerald-400 font-medium">@ {exp.company}</span>
                    </h3>
                    <span className="text-xs font-mono text-zinc-500 shrink-0">
                      {exp.period}
                    </span>
                  </div>

                  <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                    {exp.description}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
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

          {/* KOLOM KANAN: CARD PENDIDIKAN (DITARO KE BAWAH & DI SAMPING PENGALAMAN KERJA) */}
          <div id="education" className="lg:col-span-5 lg:mt-20">
            <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase tracking-wider">
              <GraduationCap className="w-4 h-4" />
              <span>Academic Background</span>
            </div>
            <h2 className="mt-2 text-2xl font-bold text-zinc-100">
              Pendidikan
            </h2>

            <div className="mt-6 space-y-5">
              {EDUCATION.map((edu, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-dark-card border border-zinc-800/90 hover:border-emerald-500/40 transition-all"
                >
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="text-xs font-mono text-zinc-400">{edu.period}</span>
                    <span
                      className={`px-2.5 py-0.5 text-[11px] font-mono rounded-full border ${
                        edu.status === 'On-going'
                          ? 'bg-cyan-500/10 text-cyan-300 border-cyan-500/25'
                          : 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25'
                      }`}
                    >
                      {edu.status}
                    </span>
                  </div>

                  <h3 className="mt-3 text-base font-bold text-zinc-100">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-emerald-400">
                    {edu.institution}
                  </p>

                  {edu.gpa && (
                    <div className="mt-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-200">
                      <Award className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{edu.gpa}</span>
                    </div>
                  )}

                  <p className="mt-3 text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    {edu.description}
                  </p>

                  <div className="mt-4 pt-3.5 border-t border-zinc-800/80 flex flex-wrap gap-1.5">
                    {edu.highlights.map((item) => (
                      <span
                        key={item}
                        className="px-2 py-0.5 text-[11px] font-mono rounded bg-zinc-900 text-zinc-300 border border-zinc-800"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
