import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Eye,
  Lock,
  MinusCircle,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import {
  MaskReveal,
  ScrollRuleDraw,
  ScrollScaleFrame,
  SectionRule,
  SpotlightCard,
  StaggerGroup,
  StaggerItem,
} from '../components/MotionPrimitives';
import {
  COMPARISON_ROWS,
  GOVERNANCE_PILLARS,
  STRATEGIC_OUTCOMES_DATA,
  pick,
} from '../data/blueprintData';

const GOV_ICONS = [Scale, ShieldCheck, Lock, Eye];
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

      {/* Four Strategic Outcomes */}
      <section className="border-t border-[#E2E5EC] bg-[#F7F6F3] py-14 lg:py-16">
        <div className="rise-container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2.5">
                <SectionRule />
                <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#B8924A]">
                  {lang === 'te' ? 'వ్యూహాత్మక ఫలితాలు' : 'Client Outcomes'}
                </span>
              </div>
              <h2 className="mt-2.5 text-[24px] font-bold tracking-tight text-[#0B1D3A] sm:text-[30px]">
                {lang === 'te'
                  ? 'నాయకత్వం పొందే నాలుగు కీలక ప్రయోజనాలు'
                  : 'Four strategic advantages delivered to leadership'}
              </h2>
            </div>
            <Link
              to={localePath('/process#methodology')}
              className="group inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#0B1D3A] hover:text-[#B8924A]"
            >
              <span>{lang === 'te' ? 'శాస్త్రీయ పద్ధతి చూడండి' : 'Explore methodology'}</span>
              <ArrowRight className="h-4 w-4 text-[#B8924A] transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <StaggerGroup className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" stagger={0.07}>
            {STRATEGIC_OUTCOMES_DATA.map((out) => (
              <StaggerItem key={out.code}>
                <SpotlightCard className="h-full rounded-2xl border border-[#DCE1EA] bg-white p-5 rise-card-shadow">
                  <span className="font-mono text-[12px] font-bold text-[#B8924A]">{out.code}</span>
                  <h3 className="mt-2.5 text-[16.5px] font-bold leading-snug text-[#0B1D3A]">
                    {pick(out.title, lang)}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-[1.62] text-[#5D6675]">
                    {pick(out.desc, lang)}
                  </p>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Ethics, Compliance & Data Sovereignty (#governance) */}
      <section
        id="governance"
        className="rise-navy-grid scroll-mt-28 border-t border-[#1F3B68] bg-[#0B1D3A] py-16 text-white lg:py-20"
      >
        <div className="rise-container">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#CFA962]">
                <ShieldCheck className="h-3.5 w-3.5" />
                {lang === 'te' ? 'నైతికత & చట్టపరమైన భద్రత' : 'Governance & Compliance'}
              </span>
              <h2 className="mt-3 text-[28px] font-bold tracking-tight text-white sm:text-[34px]">
                <MaskReveal>
                  {lang === 'te'
                    ? 'నైతిక పరిశోధన, DPDP చట్టం (2023) & డేటా గోప్యత'
                    : 'Built for legal safety, ethics & data sovereignty'}
                </MaskReveal>
              </h2>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-white/78">
                {lang === 'te'
                  ? 'రాజకీయ పార్టీలు మరియు ప్రజాప్రతినిధుల ప్రతిష్టను కాపాడేలా ప్రతి RISE ప్రాజెక్ట్ కఠిన నైతిక మరియు చట్టపరమైన ప్రమాణాలను అనుసరిస్తుంది.'
                  : 'Every mandate is designed to protect leadership reputation—combining professional research ethics, India’s DPDP Act (2023), ballot secrecy, and transparent communications.'}
              </p>
            </div>
            <Link
              to={localePath('/privacy')}
              className="group inline-flex shrink-0 items-center gap-1.5 text-[13.5px] font-semibold text-[#E5CB92] hover:text-white"
            >
              <span>{lang === 'te' ? 'గోప్యతా విధానం చదవండి' : 'Read Privacy Policy'}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <StaggerGroup className="mt-9 grid gap-5 md:grid-cols-2" stagger={0.08}>
            {GOVERNANCE_PILLARS.map((gov, idx) => {
              const Icon = GOV_ICONS[idx] ?? ShieldCheck;
              return (
                <StaggerItem key={gov.id}>
                  <SpotlightCard
                    tone="dark"
                    className="h-full rounded-2xl border border-[#CFA962]/28 bg-[#071326]/88 p-6 transition-colors hover:border-[#CFA962]/60"
                  >
                    <div className="flex items-start gap-4">
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#CFA962]/40 bg-[#CFA962]/15 text-[#E5CB92]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#CFA962]">
                          {pick(gov.badge, lang)}
                        </span>
                        <h3 className="mt-1 text-[18.5px] font-bold leading-snug text-white">
                          {pick(gov.title, lang)}
                        </h3>
                        <p className="mt-2 text-[14px] leading-[1.68] text-white/78">
                          {pick(gov.desc, lang)}
                        </p>
                      </div>
                    </div>
                  </SpotlightCard>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>
    </div>
  );
};
