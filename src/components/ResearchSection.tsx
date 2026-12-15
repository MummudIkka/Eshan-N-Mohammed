import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { SSRN_PUBLICATION } from '../data/profile';

export const ResearchSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyBibtex = async () => {
    try {
      await navigator.clipboard.writeText(SSRN_PUBLICATION.bibtex);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="research" className="border-b border-white/10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10">
          <p className="text-xs font-medium tracking-wide text-emerald-400">
            Research &amp; Publications
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
            Economic Systems &amp; Policy Architecture
          </h2>
        </div>

        <article className="rounded-xl border border-white/10 bg-[#0B101B] p-6 sm:p-10">
          <p className="font-mono text-xs text-slate-400 tabular-nums">
            {SSRN_PUBLICATION.metadataLine}
          </p>

          <h3 className="mt-4 max-w-4xl font-display text-2xl font-bold leading-snug tracking-tight text-[#F8FAFC] sm:text-3xl">
            {SSRN_PUBLICATION.title}
          </h3>

          <p className="mt-2 text-sm font-medium text-slate-300">
            Author: {SSRN_PUBLICATION.authors}
          </p>

          <p className="mt-6 max-w-3xl text-base leading-relaxed text-slate-400">
            {SSRN_PUBLICATION.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-white/10 pt-6">
            <a
              href={SSRN_PUBLICATION.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-emerald-400 px-5 py-2.5 text-sm font-semibold text-[#060911] transition-colors duration-150 hover:bg-emerald-300 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
            >
              <span>Read on SSRN</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={handleCopyBibtex}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-white/[0.02] px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors duration-150 hover:border-white/30 hover:bg-white/[0.05] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  <span>BibTeX Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  <span>Copy BibTeX</span>
                </>
              )}
            </button>
          </div>
        </article>
      </div>
    </section>
  );
};
