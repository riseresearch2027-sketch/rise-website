import React, { useState } from 'react';
import { FIVE_LENSES, INTELLIGENCE_TIERS, pick } from '../data/blueprintData';
import { useLanguage } from '../context/LanguageContext';

/**
 * Interactive 5 Strategic Lenses + 5-Tier Intelligence Hierarchy diagram
 * used on the About RISE page.
 */
export const StrategicLensesGraphic: React.FC = () => {
  const { lang } = useLanguage();
  const [activeKey, setActiveKey] = useState(FIVE_LENSES[0].key);
  const activeLens = FIVE_LENSES.find((l) => l.key === activeKey) ?? FIVE_LENSES[0];

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
      {/* Five Strategic Lenses */}
      <div className="flex flex-col justify-between rounded-2xl border border-[#E2E5EC] bg-white p-6 sm:p-8 lg:col-span-7 rise-card-shadow">
        <div>
          <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#B8924A]">
            {lang === 'te' ? 'ఐదు వ్యూహాత్మక దృక్కోణాలు' : 'The Five Strategic Lenses'}
          </p>
          <h3 className="mt-2 text-[22px] font-bold tracking-tight text-[#0B1D3A] sm:text-[26px]">
            {lang === 'te'
              ? 'నియోజకవర్గ వాస్తవాలను అర్థం చేసుకునే సమగ్ర చట్రం'
              : 'Integrated framework connecting people to projections'}
          </h3>

          {/* Interactive Selector Pills */}
          <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-5" role="tablist">
            {FIVE_LENSES.map((lens) => {
              const selected = lens.key === activeLens.key;
              return (
                <button
                  key={lens.key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveKey(lens.key)}
                  className={`cursor-pointer rounded-xl border px-3 py-3 text-left transition-all ${
                    selected
                      ? 'border-[#0B1D3A] bg-[#0B1D3A] text-white shadow-sm'
                      : 'border-[#E2E5EC] bg-[#F7F6F3] text-[#1C1F24] hover:border-[#B8924A]'
                  }`}
                >
                  <span
                    className={`block font-mono text-[10.5px] font-bold ${
                      selected ? 'text-[#CFA962]' : 'text-[#B8924A]'
                    }`}
                  >
                    {lens.num}
                  </span>
                  <span className="mt-1 block text-[13px] font-semibold">
                    {pick(lens.title, lang)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Lens Panel */}
        <div className="mt-6 rounded-xl border border-[#DFD0B2] bg-[#F5EFE3]/65 p-5">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#0B1D3A] font-mono text-[12px] font-bold text-[#CFA962]">
              {activeLens.num}
            </span>
            <h4 className="text-[18px] font-bold text-[#0B1D3A]">
              {pick(activeLens.title, lang)}
            </h4>
          </div>
          <p className="mt-3 text-[15px] leading-[1.7] text-[#3C434F]">
            {pick(activeLens.desc, lang)}
          </p>
        </div>

        {/* Compact List Overview for Screen Readers & Scanners */}
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#E2E5EC] pt-4 text-[12px] text-[#5D6675]">
          {FIVE_LENSES.map((lens) => (
            <span key={lens.key} className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B8924A]" />
              {pick(lens.title, lang)}
            </span>
          ))}
        </div>
      </div>

      {/* 5-Tier Intelligence Hierarchy */}
      <div className="rise-navy-grid flex flex-col justify-between rounded-2xl border border-[#1F3B68] bg-[#0B1D3A] p-6 text-white sm:p-8 lg:col-span-5">
        <div>
          <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#CFA962]">
            {lang === 'te' ? '5-స్థాయి నిఘా నిర్మాణం' : '5-Tier Intelligence Architecture'}
          </p>
          <h3 className="mt-2 text-[20px] font-bold tracking-tight text-white sm:text-[23px]">
            {lang === 'te'
              ? 'రాష్ట్ర స్థాయి నుండి ఓటర్ మనోభావాల వరకు'
              : 'From macro state waves to booth sentiment'}
          </h3>

          <div className="mt-6 space-y-2.5">
            {INTELLIGENCE_TIERS.map((item, idx) => (
              <div
                key={item.tier}
                className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-[#12284C]/85 px-4 py-3 transition-colors hover:border-[#CFA962]/50"
                style={{ marginLeft: `${idx * 0.45}rem` }}
              >
                <span className="mt-0.5 inline-flex h-7 w-9 shrink-0 items-center justify-center rounded-md bg-[#B8924A]/20 font-mono text-[11px] font-bold text-[#E5CB92] ring-1 ring-[#CFA962]/30">
                  {item.tier}
                </span>
                <div>
                  <p className="text-[13.5px] font-semibold text-white">{pick(item.title, lang)}</p>
                  <p className="mt-0.5 text-[12px] leading-snug text-white/70">
                    {pick(item.detail, lang)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
