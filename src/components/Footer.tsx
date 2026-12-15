import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE, SOCIAL_LINKS } from '../data/profile';
import { PlatformIcon } from './PlatformIcons';

export const Footer: React.FC = () => {
  return (
    <footer id="connect" className="bg-[#060911] py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="space-y-2">
            <p className="font-display text-lg font-semibold text-[#F8FAFC]">
              {PROFILE.name}{' '}
              <span className="font-normal text-slate-400">({PROFILE.alternateName})</span>
            </p>
            <p className="text-sm text-slate-400">{PROFILE.location}</p>
            <p className="text-xs text-slate-500">
              Independent AI &amp; Cryptography Researcher · Founder of Hyeon
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 text-sm text-slate-400 transition-colors duration-150 hover:text-[#F8FAFC] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-sm"
              >
                <PlatformIcon id={link.id} className="h-4 w-4 text-slate-500" />
                <span>{link.label}</span>
              </a>
            ))}

            <a
              href={PROFILE.hyeonUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-cyan-300 transition-colors duration-150 hover:text-cyan-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-sm"
            >
              <span>Hyeon Vault</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p className="tabular-nums">
            © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
          </p>
          <a
            href="#top"
            className="text-slate-400 transition-colors hover:text-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-sm"
          >
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
};
