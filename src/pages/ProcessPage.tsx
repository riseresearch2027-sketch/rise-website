import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CheckCircle2, Cpu, ShieldCheck } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { ProcessLoopGraphic } from '../components/ProcessLoopGraphic';
import {
  MaskReveal,
  ScrollRuleDraw,
  SectionRule,
  SpotlightCard,
  StaggerGroup,
  StaggerItem,
} from '../components/MotionPrimitives';
import {
  FIELD_QA_STEPS,
  METHODOLOGY_PILLARS,
  PROCESS_STEPS,
  pick,
} from '../data/blueprintData';
import { useLanguage } from '../context/LanguageContext';

export const ProcessPage: React.FC = () => {
  const { lang, localePath } = useLanguage();

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow={lang === 'te' ? 'మా పని విధానం' : 'Our Process'}
        title={
          lang === 'te'
            ? 'పరిశోధన నుండి ఎన్నికల రోజు కమాండ్ వరకు'
            : 'Structured Execution From Baseline to Election Day'
        }
        description={
          lang === 'te'
            ? '7-దశల నిరంతర నిఘా చక్రం మరియు 6-దశల క్లయింట్ డెలివరీ రోడ్‌మ్యాప్.'
            : 'A disciplined 7-verb intelligence loop paired with a six-stage operational timeline—ensuring every insight translates into measurable campaign readiness.'
        }
        breadcrumb={lang === 'te' ? 'మా విధానం' : 'Our Process'}
        ctaLabel={lang === 'te' ? 'వ్యూహాత్మక చర్చ కోరండి' : 'Request Briefing'}
        ctaTo="/contact"
      />

      {/* Scroll-Linked Sticky 7-Step Circular Process Stage */}
      <section className="border-b border-[#E2E5EC] bg-[#F7F6F3] py-14 lg:py-20">
        <div className="rise-container">
          <ProcessLoopGraphic />
        </div>
      </section>

      {/* 6-Step Working Process Timeline */}
      <section className="py-16 lg:py-24">
        <div className="rise-container">
          <div className="flex items-center gap-2.5">
            <SectionRule />
            <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#B8924A]">
              {lang === 'te' ? '6-దశల కాలక్రమం' : 'Six-Stage Delivery Timeline'}
            </span>
          </div>
          <h2 className="mt-3 text-[28px] font-bold tracking-tight text-[#0B1D3A] sm:text-[36px]">
            <MaskReveal>
              {lang === 'te'
                ? 'ప్రతి దశలో ఏం జరుగుతుంది & మీకు ఏమి లభిస్తుంది'
                : 'What happens at each stage — and what you receive'}
            </MaskReveal>
          </h2>

          <ScrollRuleDraw className="mt-6" tone="gold" />

          <StaggerGroup className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3" stagger={0.075}>
            {PROCESS_STEPS.map((item) => (
              <StaggerItem key={item.step}>
                <SpotlightCard className="flex h-full flex-col justify-between rounded-2xl border border-[#DCE1EA] bg-white p-6 rise-card-shadow rise-card-shadow-hover">
                  <div>
                    <div className="flex items-center justify-between border-b border-[#E2E5EC] pb-4">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B1D3A] font-mono text-[13px] font-bold text-[#CFA962]">
                        0{item.step}
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#B8924A]">
                        {lang === 'te' ? `దశ ${item.step}` : `Stage ${item.step} / 06`}
                      </span>
                    </div>

                    <h3 className="mt-4 text-[18.5px] font-bold leading-snug text-[#0B1D3A]">
                      {pick(item.name, lang)}
                    </h3>

                    <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.12em] text-[#5D6675]">
                      {lang === 'te' ? 'కార్యకలాపాలు' : 'What Happens'}
                    </p>
                    <p className="mt-1.5 text-[14px] leading-[1.68] text-[#3C434F]">
                      {pick(item.whatHappens, lang)}
                    </p>
                  </div>

                  <div className="mt-5 rounded-xl border border-[#DFD0B2] bg-[#F5EFE3]/60 p-4">
                    <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#0B1D3A]">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#B8924A]" />
                      {lang === 'te' ? 'క్లయింట్ పొందేవి' : 'Client Receives'}
                    </p>
                    <p className="mt-1.5 text-[13.5px] font-medium leading-relaxed text-[#1C1F24]">
                      {pick(item.clientReceives, lang)}
                    </p>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#1F3B68] bg-[#0B1D3A] p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h3 className="text-[22px] font-bold">
                {lang === 'te'
                  ? 'మీ నియోజకవర్గ రోడ్‌మ్యాప్ గురించి చర్చించండి'
                  : 'Ready to initiate a Baseline Diagnostic?'}
              </h3>
              <p className="mt-1.5 text-[14.5px] text-white/75">
                {lang === 'te'
                  ? 'మీ అవసరానికి అనుగుణంగా సమగ్ర కార్యాచరణ ప్రణాళికను పొందండి.'
                  : 'Request a confidential scoping briefing tailored to your constituency cycle.'}
              </p>
            </div>
            <Link
              to={localePath('/contact?scope=constituency-intelligence')}
              className="inline-flex shrink-0 items-center gap-2 rounded-[8px] bg-[#B8924A] px-6 py-3.5 text-[14px] font-bold text-[#081428] hover:bg-[#CFA962]"
            >
              <span>{lang === 'te' ? 'బ్రీఫింగ్ కోరండి' : 'Schedule Briefing'}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Scientific Methodology & Field QA Pipeline (#methodology) */}
      <section
        id="methodology"
        className="scroll-mt-28 border-t border-[#DFD0B2] bg-[#F7F6F3] py-16 lg:py-24"
      >
        <div className="rise-container">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5">
                <SectionRule />
                <span className="inline-flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#B8924A]">
                  <Cpu className="h-3.5 w-3.5" />
                  {lang === 'te' ? 'శాస్త్రీయ పద్ధతి & డేటా నాణ్యత' : 'Methodology & Data Quality'}
                </span>
              </div>
              <h2 className="mt-3 text-[28px] font-bold tracking-tight text-[#0B1D3A] sm:text-[36px]">
                <MaskReveal>
                  {lang === 'te'
                    ? 'మా సర్వేలు & అంచనాలు ఎందుకు నమ్మదగినవి'
                    : 'How we eliminate survey bias & fake data'}
                </MaskReveal>
              </h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[#3C434F]">
                {lang === 'te'
                  ? 'సాధారణ పేపర్ సర్వేలకు భిన్నంగా, RISE డిజిటల్ ఆడిటింగ్, గణాంక నమూనా ఎంపిక మరియు బహుభాషా AI విశ్లేషణను ఉపయోగిస్తుంది.'
                  : 'Unlike paper-sheet agencies prone to convenience bias, every RISE study is protected by digital auditing, probability sampling, and statistical modelling.'}
              </p>
            </div>
            <Link
              to={localePath('/why-rise#governance')}
              className="group inline-flex shrink-0 items-center gap-1.5 text-[13.5px] font-bold text-[#0B1D3A] hover:text-[#B8924A]"
            >
              <ShieldCheck className="h-4 w-4 text-[#B8924A]" />
              <span>{lang === 'te' ? 'నైతికత & DPDP చట్టం' : 'Ethics & DPDP Compliance'}</span>
              <ArrowRight className="h-4 w-4 text-[#B8924A] transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* 5-Step Field Quality Pipeline */}
          <div className="mt-9 rounded-2xl border border-[#DCE1EA] bg-white p-6 rise-card-shadow sm:p-7">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B8924A]">
              {lang === 'te'
                ? '5-దశల క్షేత్ర డేటా నాణ్యత ప్రక్రియ'
                : 'Five-Step Field Quality Assurance Flow'}
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {FIELD_QA_STEPS.map((item, idx) => (
                <div
                  key={item.step}
                  className="relative flex flex-col rounded-xl border border-[#E2E5EC] bg-[#F7F6F3] p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0B1D3A] font-mono text-[11.5px] font-bold text-[#CFA962]">
                      {item.step}
                    </span>
                    {idx < FIELD_QA_STEPS.length - 1 && (
                      <ArrowRight
                        aria-hidden="true"
                        className="hidden h-4 w-4 text-[#B8924A] lg:block"
                      />
                    )}
                  </div>
                  <h3 className="mt-3 text-[14.5px] font-bold leading-snug text-[#0B1D3A]">
                    {pick(item.title, lang)}
                  </h3>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#5D6675]">
                    {pick(item.detail, lang)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 5 Scientific Pillars */}
          <StaggerGroup className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3" stagger={0.07}>
            {METHODOLOGY_PILLARS.map((pillar) => (
              <StaggerItem key={pillar.id}>
                <SpotlightCard className="h-full rounded-2xl border border-[#DCE1EA] bg-white p-6 rise-card-shadow rise-card-shadow-hover">
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <span className="inline-block rounded-md border border-[#DFD0B2] bg-[#F5EFE3] px-2.5 py-1 font-mono text-[10.5px] font-bold tracking-wider text-[#0B1D3A]">
                        {pillar.tag}
                      </span>
                      <h3 className="mt-4 text-[18px] font-bold leading-snug text-[#0B1D3A]">
                        {pick(pillar.title, lang)}
                      </h3>
                      <p className="mt-2.5 text-[13.5px] leading-[1.68] text-[#3C434F]">
                        {pick(pillar.howItWorks, lang)}
                      </p>
                    </div>

                    <div className="mt-5 rounded-xl border border-[#E2E5EC] bg-[#FAF7F0] p-3.5">
                      <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#8B6A2A]">
                        {lang === 'te' ? 'ఇది ఎందుకు ముఖ్యం' : 'Why It Matters'}
                      </p>
                      <p className="mt-1 text-[12.5px] font-medium leading-snug text-[#0B1D3A]">
                        {pick(pillar.whyItMatters, lang)}
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            ))}

            {/* 6th Card: Direct Methodology Audit CTA */}
            <StaggerItem>
              <SpotlightCard
                tone="dark"
                className="rise-navy-grid h-full rounded-2xl border border-[#1F3B68] bg-[#0B1D3A] p-6 text-white"
              >
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <span className="inline-block rounded-md border border-[#CFA962]/45 bg-[#CFA962]/15 px-2.5 py-1 font-mono text-[10.5px] font-bold tracking-wider text-[#E5CB92]">
                      NDA BRIEFING
                    </span>
                    <h3 className="mt-4 text-[19px] font-bold leading-snug text-white">
                      {lang === 'te'
                        ? 'మా నమూనా & ఖచ్చితత్వ పద్ధతిని ప్రత్యక్షంగా సమీక్షించండి'
                        : 'Walk through our methodology before commissioning'}
                    </h3>
                    <p className="mt-2.5 text-[13.5px] leading-[1.68] text-white/78">
                      {lang === 'te'
                        ? 'మీ పార్టీ లేదా నియోజకవర్గ బృందానికి మా శాంప్లింగ్ ప్రణాళిక, GIS ఆర్కిటెక్చర్ మరియు QA ప్రక్రియను వివరిస్తాం.'
                        : 'Review sample-size design, questionnaire neutrality, and live CAPI audit protocols with RISE senior leadership.'}
                    </p>
                  </div>

                  <Link
                    to={localePath('/contact?scope=evidence-pack')}
                    className="mt-6 inline-flex items-center justify-center gap-2 rounded-[8px] bg-[#B8924A] px-5 py-3 text-[13.5px] font-bold text-[#081428] transition-colors hover:bg-[#CFA962]"
                  >
                    <span>
                      {lang === 'te' ? 'పద్ధతి సమీక్ష కోరండి' : 'Request Methodology Review'}
                    </span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </SpotlightCard>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </section>
    </div>
  );
};
