import React, { useState } from 'react';
import { Mail, Copy, Check, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer id="contact" className="py-20 border-t border-zinc-900">
      <div className="max-w-5xl mx-auto px-6">
        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-zinc-900 via-dark-card to-zinc-950 border border-zinc-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider">
              Let&apos;s Connect
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-zinc-100">
              Tertarik berkolaborasi atau diskusi peluang kerja?
            </h2>
            <p className="mt-2 text-sm text-zinc-400 max-w-xl">
              Silakan kirim email atau hubungi melalui LinkedIn. Saya terbuka untuk diskusi seputar ERP Systems, Data Analysis, IT Business Analyst, maupun Web Development.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 text-zinc-950 font-semibold text-sm hover:bg-emerald-400 transition-colors"
            >
              <Mail className="w-4 h-4" />
              Kirim Email
            </a>
            <button
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-700 text-zinc-200 text-sm hover:bg-zinc-800 transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Tersalin!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-zinc-400" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 font-mono">
          <p>
            © {new Date().getFullYear()} {PROFILE.name}. Built with React &amp; Tailwind CSS.
          </p>
          <div className="flex items-center gap-4">
            <a href={PROFILE.github} target="_blank" rel="noreferrer" className="hover:text-zinc-300 flex items-center gap-1">
              <Github className="w-3.5 h-3.5" /> GitHub
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="hover:text-zinc-300 flex items-center gap-1">
              <Linkedin className="w-3.5 h-3.5" /> LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
