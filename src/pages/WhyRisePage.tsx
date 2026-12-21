import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  MinusCircle,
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
  STRATEGIC_OUTCOMES_DATA,
  pick,
} from '../data/blueprintData';
import { useLanguage } from '../context/LanguageContext';

export const WhyRisePage: React.FC = () => {
  const { lang, localePath } = useLanguage();

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow={lang === 'te' ? 'RISE ప్రత్యేకత' : 'Differentiation'}
        title={
          lang === 'te'
            ? 'సాధారణ సర్వేలకు బదులు RISE నిరంతర మద్దతు ఎందుకు?'
            : 'Why Choose RISE'
        }
        description={
          lang === 'te'
            ? 'ఒక్కసారి చేసే సర్వేలకు మరియు RISE నిరంతర పరిశోధన, వ్యూహం, క్షేత్ర పర్యవేక్షణకు మధ్య స్పష్టమైన తేడా.'
            : 'A clear comparison of one-time polling versus RISE’s ongoing research, strategy, and ground monitoring support.'
        }
        breadcrumb={lang === 'te' ? 'RISE ఎందుకు?' : 'Why Choose RISE'}
        ctaLabel={lang === 'te' ? 'సంప్రదించండి' : 'Contact Us'}
        ctaTo="/contact"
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
                {lang === 'te' ? 'నేరుగా మాట్లాడండి' : 'Talk to Our Team'}
              </p>
              <h3 className="mt-2 text-[24px] font-bold sm:text-[28px]">
                {lang === 'te'
                  ? 'మేము ఎలా పనిచేస్తామో తెలుసుకోవడానికి సంప్రదించండి'
                  : 'Talk to Us About How We Work'}
              </h3>
              <p className="mt-2 text-[15px] text-white/75">
                {lang === 'te'
                  ? 'మా సర్వేలు, బూత్ స్థాయి విశ్లేషణ మరియు రోజువారీ వార్-రూమ్ మద్దతు గురించి మా బృందంతో మాట్లాడండి.'
                  : 'Speak with our team about how our surveys, booth-level analysis, and daily campaign tracking support leaders.'}
              </p>
            </div>
              <Link
                to={localePath('/contact?scope=evidence-pack')}
                className="inline-flex shrink-0 items-center gap-2 rounded-[8px] bg-[#B8924A] px-6 py-3.5 text-[14px] font-bold text-[#081428] hover:bg-[#CFA962]"
              >
                <span>{lang === 'te' ? 'సంప్రదించండి' : 'Contact Us'}</span>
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
              to={localePath('/services')}
              className="group inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#0B1D3A] hover:text-[#B8924A]"
            >
              <span>{lang === 'te' ? 'మా సేవలను చూడండి' : 'Explore our services'}</span>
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
    </div>
  );
};
