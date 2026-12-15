import React from 'react';
import { ArrowUpRight, FileText } from 'lucide-react';
import { ANCHOR_METRICS, PROFILE, SOCIAL_LINKS } from '../data/profile';
import { PlatformIcon } from './PlatformIcons';

export const HeroSection: React.FC = () => {
  return (
    <section id="top" className="border-b border-white/10">
      <div className="mx-auto max-w-6xl px-6 pt-16 pb-16 sm:pt-24 sm:pb-20">
        <div className="max-w-4xl">
          <p className="font-mono text-xs tracking-wide text-cyan-300/90 sm:text-sm">
            {PROFILE.kicker}
          </p>

          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-[#F8FAFC] sm:text-6xl lg:text-[4rem] lg:leading-[1.05]">
            {PROFILE.name}
          </h1>

          <p className="mt-6 max-w-3xl text-lg font-medium leading-relaxed text-slate-200 sm:text-2xl sm:leading-snug">
            {PROFILE.headline}
          </p>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-400">
            {PROFILE.subheadline}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={PROFILE.hyeonUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-cyan-400 px-6 py-3 text-sm font-semibold text-[#060911] transition-colors duration-150 hover:bg-cyan-300 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            >
              <span>Launch Hyeon Live Demo</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.ssrnUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.02] px-6 py-3 text-sm font-medium text-[#F8FAFC] transition-colors duration-150 hover:border-emerald-400/50 hover:bg-white/[0.05] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <FileText className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              <span>Read SSRN Research Paper</span>
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-6">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${link.label} — ${link.handle}`}
                className="group inline-flex min-h-[44px] items-center gap-2 text-sm text-slate-400 transition-colors duration-150 hover:text-[#F8FAFC] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-sm"
              >
                <PlatformIcon
                  id={link.id}
                  className="h-4 w-4 text-slate-500 transition-colors duration-150 group-hover:text-cyan-300"
                />
                <span>{link.label}</span>
              </a>
            ))}
          </div>
        </div>

        <dl className="mt-12 grid grid-cols-1 gap-6 border-t border-white/10 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {ANCHOR_METRICS.map((item) => (
            <div key={item.label} className="space-y-1">
              <dt className="text-xs font-medium text-slate-500">{item.label}</dt>
              <dd className="font-mono text-sm font-medium text-slate-200 tabular-nums">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
