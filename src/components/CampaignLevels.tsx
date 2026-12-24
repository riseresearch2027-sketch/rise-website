import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { MaskReveal, SectionRule } from './MotionPrimitives';
import { STRATEGIST_LEVELS, pick } from '../data/blueprintData';
import { useLanguage } from '../context/LanguageContext';

/** State to booth strategy, shown on Home and Services. */
export const CampaignLevels: React.FC<{ id?: string; action?: React.ReactNode }> = ({ id, action }) => {
  const { lang } = useLanguage();

  return (
    <section id={id} className="scroll-mt-28 border-b border-[#E2E5EC] bg-[#FAF9F7] py-14 lg:py-18">
      <div className="rise-container">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-4xl">
            <div className="flex items-center gap-2.5">
              <SectionRule />
              <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#B8924A]">
                {lang === 'te' ? '5 స్థాయిల ఎన్నికల వ్యూహం' : '5-Level Election Strategy'}
              </span>
            </div>
            <h2 className="mt-3 text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#0B1D3A] sm:text-[36px]">
              <MaskReveal>
                {lang === 'te'
                  ? 'ప్రతి స్థాయిలో సమగ్ర ప్రచార విశ్లేషణ'
                  : 'Integrated Campaign Intelligence at Every Level'}
              </MaskReveal>
            </h2>
          </div>
          {action}
        </div>

        <ol className="mt-9 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {STRATEGIST_LEVELS.map((lvl, idx) => {
            const isBooth = idx === STRATEGIST_LEVELS.length - 1;
            return (
              <li
                key={lvl.id}
                className={`flex h-full flex-col rounded-2xl border p-5 rise-card-shadow ${
                  isBooth
                    ? 'border-[#CFA962]/60 bg-[#0B1D3A] md:col-span-2 xl:col-span-1'
                    : 'border-[#DCE1EA] bg-white'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[12.5px] font-bold ${
                      isBooth ? 'bg-[#CFA962] text-[#081428]' : 'bg-[#0B1D3A] text-[#E5CB92]'
                    }`}
                  >
                    {lvl.code}
                  </span>
                  <span
                    className={`text-[13.5px] font-bold ${isBooth ? 'text-[#E5CB92]' : 'text-[#8B6A2A]'}`}
                  >
                    {pick(lvl.level, lang)}
                  </span>
                </div>
                <h3
                  className={`mt-4 text-[19px] font-bold leading-snug xl:min-h-[26px] ${
                    isBooth ? 'text-white' : 'text-[#0B1D3A]'
                  }`}
                >
                  {pick(lvl.motto, lang)}
                </h3>
                <ul
                  className={`mt-3 space-y-2.5 border-t pt-4 ${
                    isBooth ? 'border-white/15' : 'border-[#ECEFF4]'
                  }`}
                >
                  {lvl.items.map((it) => (
                    <li
                      key={it.en}
                      className={`flex items-start gap-2 text-[13.5px] leading-snug ${
                        isBooth ? 'text-white/85' : 'text-[#3C434F]'
                      }`}
                    >
                      <CheckCircle2
                        className={`mt-0.5 h-4 w-4 shrink-0 ${isBooth ? 'text-[#CFA962]' : 'text-[#B8924A]'}`}
                      />
                      <span>{pick(it, lang)}</span>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};
