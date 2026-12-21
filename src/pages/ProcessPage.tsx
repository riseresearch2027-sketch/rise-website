import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { ProcessLoopGraphic } from '../components/ProcessLoopGraphic';
import {
  MaskReveal,
  ScrollRuleDraw,
  ScrollScaleFrame,
  SectionRule,
  SpotlightCard,
  StaggerGroup,
  StaggerItem,
} from '../components/MotionPrimitives';
import { PROCESS_STEPS, pick } from '../data/blueprintData';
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

      {/* 7-Verb Continuous Loop Graphic */}
      <section className="border-b border-[#E2E5EC] bg-[#F7F6F3] py-14 lg:py-20">
        <div className="rise-container">
          <ScrollScaleFrame>
            <ProcessLoopGraphic />
          </ScrollScaleFrame>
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
    </div>
  );
};
