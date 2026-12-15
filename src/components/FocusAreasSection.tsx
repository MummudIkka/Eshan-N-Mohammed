import React from 'react';
import { FOCUS_AREAS } from '../data/profile';

export const FocusAreasSection: React.FC = () => {
  return (
    <section id="focus" className="border-b border-white/10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-cyan-300">
            Technical Trajectory &amp; Focus Areas
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
            From First-Principles Deep Learning to Biological Compute
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {FOCUS_AREAS.map((area) => (
            <article
              key={area.index}
              className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#0B101B] p-6 sm:p-8"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-4">
                  <span className="font-mono text-xs text-cyan-300 tabular-nums">
                    {area.index}
                  </span>
                  <span className="text-xs text-slate-500">{area.domain}</span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-[#F8FAFC]">
                  {area.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {area.description}
                </p>
              </div>

              <ul className="mt-8 space-y-2 border-t border-white/10 pt-5 text-xs font-mono text-slate-300">
                {area.deliverables.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="text-emerald-400" aria-hidden="true">
                      /
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
