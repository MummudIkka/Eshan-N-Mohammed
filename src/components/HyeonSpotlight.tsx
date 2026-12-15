import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Eye, Lock, ShieldCheck } from 'lucide-react';
import { HYEON_VENTURE } from '../data/profile';

type PreviewMode = 'protocol' | 'decoy';

async function encryptSampleAesGcm(plaintext: string): Promise<{ ivHex: string; cipherHex: string; bits: number[] }> {
  const encoder = new TextEncoder();
  const data = encoder.encode(plaintext || 'Hyeon zero-knowledge payload');

  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    const key = await window.crypto.subtle.generateKey(
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt']
    );
    const iv = window.crypto.getRandomValues(new Uint8Array(12));
    const encrypted = await window.crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, data);
    const bytes = new Uint8Array(encrypted);

    const toHex = (arr: Uint8Array) =>
      Array.from(arr)
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');

    const bits: number[] = [];
    for (let i = 0; i < 64; i++) {
      const byte = bytes[i % bytes.length];
      bits.push((byte >> (i % 8)) & 1);
    }

    return {
      ivHex: toHex(iv),
      cipherHex: toHex(bytes.slice(0, 24)),
      bits,
    };
  }

  const fallbackBits = Array.from({ length: 64 }, (_, i) => ((data[i % data.length] + i) % 2));
  return {
    ivHex: '9f4a21c8e0b317d4a50288f1',
    cipherHex: '4d92a8c1f03b7e2498c012ad7f34e812',
    bits: fallbackBits,
  };
}

export const HyeonSpotlight: React.FC = () => {
  const [sampleInput, setSampleInput] = useState('Zero-knowledge steganographic payload');
  const [mode, setMode] = useState<PreviewMode>('protocol');
  const [cipherState, setCipherState] = useState<{ ivHex: string; cipherHex: string; bits: number[] }>({
    ivHex: '9f4a21c8e0b317d4a50288f1',
    cipherHex: '4d92a8c1f03b7e2498c012ad7f34e812b60e491c',
    bits: Array.from({ length: 64 }, (_, i) => (i * 7 + 3) % 2),
  });

  useEffect(() => {
    let active = true;
    encryptSampleAesGcm(sampleInput).then((result) => {
      if (active) {
        setCipherState(result);
      }
    });
    return () => {
      active = false;
    };
  }, [sampleInput]);

  const bitDensity = useMemo(() => {
    const ones = cipherState.bits.filter((b) => b === 1).length;
    return Math.round((ones / cipherState.bits.length) * 100);
  }, [cipherState.bits]);

  return (
    <section id="venture" className="border-b border-white/10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wide text-cyan-300">
              {HYEON_VENTURE.kicker}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
              Founder &amp; Creator of {HYEON_VENTURE.name}
            </h2>
          </div>
          <a
            href={HYEON_VENTURE.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-200 transition-colors duration-150 hover:border-cyan-300 hover:bg-cyan-400/20 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <span>{HYEON_VENTURE.displayDomain}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 overflow-hidden rounded-xl border border-white/10 bg-[#0B101B] lg:grid-cols-12">
          <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-7">
            <div>
              <p className="text-base leading-relaxed text-slate-200 sm:text-lg">
                {HYEON_VENTURE.tagline}
              </p>

              <div className="mt-8 divide-y divide-white/10 border-t border-b border-white/10">
                {HYEON_VENTURE.highlights.map((item) => (
                  <div key={item.index} className="py-5">
                    <h3 className="font-display text-base font-semibold text-[#F8FAFC]">
                      <span className="mr-2 font-mono text-xs text-emerald-400 tabular-nums">
                        {item.index}
                      </span>
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={HYEON_VENTURE.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-[#060911] transition-colors duration-150 hover:bg-cyan-300 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                <span>Open Live Vault</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <span className="font-mono text-xs text-slate-500">
                Client-side WebCrypto · Zero server custody
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-between border-t border-white/10 bg-[#080C16] p-6 sm:p-8 lg:col-span-5 lg:border-t-0 lg:border-l">
            <div>
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                <span className="font-mono text-xs text-slate-400">
                  Interactive Protocol Preview
                </span>
                <div
                  role="tablist"
                  aria-label="Hyeon protocol view mode"
                  className="inline-flex items-center gap-1 rounded-lg bg-white/[0.04] p-1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'protocol'}
                    onClick={() => setMode('protocol')}
                    className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                      mode === 'protocol'
                        ? 'bg-[#141D2E] text-cyan-200'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Cipher &amp; LSB
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'decoy'}
                    onClick={() => setMode('decoy')}
                    className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                      mode === 'decoy'
                        ? 'bg-[#141D2E] text-emerald-300'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Polymorphic Decoy
                  </button>
                </div>
              </div>

              {mode === 'protocol' ? (
                <div className="mt-5 space-y-5">
                  <div>
                    <label
                      htmlFor="hyeon-plaintext-input"
                      className="block font-mono text-xs text-slate-400"
                    >
                      Local Plaintext Vector (WebCrypto AES-256-GCM)
                    </label>
                    <input
                      id="hyeon-plaintext-input"
                      type="text"
                      value={sampleInput}
                      onChange={(e) => setSampleInput(e.target.value)}
                      maxLength={72}
                      placeholder="Enter text to encrypt locally..."
                      className="mt-2 w-full rounded-lg border border-white/10 bg-[#060911] px-3.5 py-2.5 font-mono text-xs text-[#F8FAFC] placeholder:text-slate-600 focus:border-cyan-400/60 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-2 border-t border-white/10 pt-4 font-mono text-xs">
                    <div className="flex items-center justify-between text-slate-500">
                      <span>96-bit IV</span>
                      <span className="text-slate-300 tabular-nums">{cipherState.ivHex}</span>
                    </div>
                    <div className="flex items-center justify-between gap-4 text-slate-500">
                      <span className="shrink-0">Ciphertext</span>
                      <span className="truncate text-cyan-300 tabular-nums">
                        {cipherState.cipherHex}
                      </span>
                    </div>
                  </div>

                  <div className="border-t border-white/10 pt-4">
                    <div className="mb-3 flex items-center justify-between font-mono text-xs">
                      <span className="text-slate-400">8×8 Carrier LSB Bit-Plane</span>
                      <span className="text-emerald-400 tabular-nums">
                        {bitDensity}% parity
                      </span>
                    </div>
                    <div
                      className="grid grid-cols-8 gap-1.5"
                      aria-label="LSB steganographic bit dispersion matrix"
                    >
                      {cipherState.bits.map((bit, idx) => (
                        <div
                          key={idx}
                          className={`flex h-6 items-center justify-center rounded-sm font-mono text-[10px] tabular-nums transition-colors duration-150 ${
                            bit === 1
                              ? 'bg-cyan-400/20 text-cyan-200'
                              : 'bg-white/[0.04] text-slate-500'
                          }`}
                        >
                          {bit}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="mt-5 space-y-4">
                  <div className="flex items-center justify-between font-mono text-xs text-slate-400">
                    <span className="inline-flex items-center gap-1.5 text-emerald-300">
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Disguised Surface Active</span>
                    </span>
                    <span>Prompt-Driven Shell</span>
                  </div>

                  <div className="border-t border-b border-white/10 py-4 space-y-3">
                    <div className="font-mono text-xs text-slate-500">
                      Rendered Decoy Interface
                    </div>
                    <div className="space-y-2 bg-[#060911] p-4">
                      <div className="flex items-center justify-between text-xs font-medium text-slate-200">
                        <span>Quarterly Supply Chain Ledger</span>
                        <span className="font-mono text-slate-500 tabular-nums">Q4-2026</span>
                      </div>
                      <div className="flex items-center justify-between border-t border-white/10 pt-2 font-mono text-xs text-slate-400 tabular-nums">
                        <span>Kochi Port Freight Index</span>
                        <span>+3.4%</span>
                      </div>
                      <div className="flex items-center justify-between font-mono text-xs text-slate-400 tabular-nums">
                        <span>Cold-Chain Utilization</span>
                        <span>91.2%</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-400">
                    <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-300" aria-hidden="true" />
                    <span>
                      Without the cryptographic unlock key, observers inspect a functional benign utility surface while the encrypted payload stays dormant in memory.
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6 flex items-center gap-2 border-t border-white/10 pt-4 font-mono text-xs text-slate-500">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
              <span>Executed locally via browser SubtleCrypto API</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
