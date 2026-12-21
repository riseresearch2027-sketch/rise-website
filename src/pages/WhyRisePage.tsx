import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, MinusCircle } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import {
  MaskReveal,
  ScrollRuleDraw,
  ScrollScaleFrame,
  SectionRule,
  SpotlightCard,
} from '../components/MotionPrimitives';
import { COMPARISON_ROWS, pick } from '../data/blueprintData';
import { useLanguage } from '../context/LanguageContext';

export const WhyRisePage: React.FC = () => {
  const { lang, localePath } = useLanguage();

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow={lang === 'te' ? 'RISE ప్రత్యేకత' : 'Differentiation'}
        title={
          lang === 'te'
            ? 'సాధారణ సర్వేలకు బదులు RISE నిరంతర నిఘా ఎందుకు?'
            : 'Why Choose RISE'
        }
        description={
          lang === 'te'
            ? 'స్థిర పోలింగ్ నివేదికలు మరియు RISE నిరంతర GIS + MRP నిఘా వ్యవస్థ మధ్య స్పష్టమైన తేడా.'
            : 'A side-by-side comparison of traditional point-in-time survey agencies versus RISE’s continuous political intelligence platform.'
        }
        breadcrumb={lang === 'te' ? 'RISE ఎందుకు?' : 'Why Choose RISE'}
        ctaLabel={
          lang === 'te'
            ? 'పద్ధతి సమీక్ష కోరండి'
            : 'Schedule Methodology Audit'
        }
        ctaTo="/contact?scope=evidence-pack"
      />

      <section className="py-16 lg:py-24">
        <div className="rise-container">
          <div className="flex items-center gap-2.5">
            <SectionRule />
            <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#B8924A]">
              {lang === 'te' ? 'తులనాత్మక పట్టిక' : 'Comparative Matrix'}
            </span>
          </div>
          <h2 className="mt-3 text-[28px] font-bold tracking-tight text-[#0B1D3A] sm:text-[36px]">
            <MaskReveal>
              {lang === 'te'
                ? 'స్టాటిక్ పోలింగ్ vs. RISE నిరంతర నిఘా'
                : 'Static Polling vs. RISE Continuous Intelligence'}
            </MaskReveal>
          </h2>

          <ScrollRuleDraw className="mt-6" tone="gold" />

          <ScrollScaleFrame className="mt-8">
            <div className="overflow-hidden rounded-2xl border border-[#DCE1EA] bg-white rise-card-shadow">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[700px] text-left">
                  <thead>
                    <tr className="bg-[#0B1D3A] text-[12px] uppercase tracking-[0.12em]">
                      <th className="w-[22%] px-6 py-4 font-bold text-white/80">
                        {lang === 'te' ? 'ప్రమాణం' : 'Dimension'}
                      </th>
                      <th className="w-[36%] px-6 py-4 font-bold text-white/75">
                        {lang === 'te' ? 'సాధారణ సర్వే ఏజెన్సీలు' : 'Traditional Static Polling'}
                      </th>
                      <th className="w-[42%] bg-[#142C52] px-6 py-4 font-bold text-[#E5CB92]">
                        {lang === 'te' ? 'RISE నిరంతర నిఘా' : 'RISE Continuous Intelligence'}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E5EC] text-[14.5px]">
                    {COMPARISON_ROWS.map((row) => (
                      <tr key={row.dimension.en} className="align-top">
                        <td className="px-6 py-5 font-bold text-[#0B1D3A]">
                          {pick(row.dimension, lang)}
                        </td>
                        <td className="px-6 py-5 text-[#5D6675]">
                          <span className="flex items-start gap-2.5">
                            <MinusCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#9AA4B5]" />
                            <span>{pick(row.staticPolling, lang)}</span>
                          </span>
                        </td>
                        <td className="bg-[#FAF7F0] px-6 py-5 font-medium text-[#0B1D3A]">
                          <span className="flex items-start gap-2.5">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B8924A]" />
                            <span>{pick(row.riseAdvantage, lang)}</span>
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </ScrollScaleFrame>

          {/* CTA Band */}
          <ScrollScaleFrame className="mt-12">
            <SpotlightCard tone="dark" className="rise-navy-grid rounded-2xl border border-[#1F3B68] bg-[#0B1D3A] p-8 text-white sm:p-10">
              <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#CFA962]">
                {lang === 'te' ? 'పారదర్శక సమీక్ష' : 'Comparative Due Diligence'}
              </p>
              <h3 className="mt-2 text-[24px] font-bold sm:text-[28px]">
                {lang === 'te'
                  ? 'తులనాత్మక పద్ధతి ఆడిట్‌ను షెడ్యూల్ చేయండి'
                  : 'Schedule a Comparative Methodology Audit'}
              </h3>
              <p className="mt-2 text-[15px] text-white/75">
                {lang === 'te'
                  ? 'మా MRP మోడలింగ్, బూత్ స్థాయి GIS ఆర్కిటెక్చర్ మరియు వార్-రూమ్ ప్రోటోకాల్‌లను నేరుగా సమీక్షించండి.'
                  : 'Walk through sampling rigor, GIS architecture, and daily command protocols with our advisory leadership.'}
              </p>
            </div>
            <Link
              to={localePath('/contact?scope=evidence-pack')}
              className="inline-flex shrink-0 items-center gap-2 rounded-[8px] bg-[#B8924A] px-6 py-3.5 text-[14px] font-bold text-[#081428] hover:bg-[#CFA962]"
            >
              <span>
                {lang === 'te'
                  ? 'పద్ధతి ఆడిట్ కోరండి'
                  : 'Schedule a Comparative Methodology Audit'}
              </span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
              </div>
            </SpotlightCard>
          </ScrollScaleFrame>
        </div>
      </section>
    </div>
  );
};
