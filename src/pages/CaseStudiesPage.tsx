import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, Layers, Target } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SrikakulamGisMap } from '../components/SrikakulamGisMap';
import { VerificationFootnote, VerificationMark } from '../components/ExecutiveBadge';
import { VerificationPill } from '../components/VerificationPill';
import { ScrollReveal, SectionRule, SpotlightCard } from '../components/MotionPrimitives';
import { CASE_STUDIES, pick } from '../data/blueprintData';
import { useLanguage } from '../context/LanguageContext';

export const CaseStudiesPage: React.FC = () => {
  const { lang, localePath } = useLanguage();

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow={lang === 'te' ? 'ఫలితాలు & కేస్ స్టడీస్' : 'Results · Case Studies'}
        title={
          lang === 'te'
            ? 'సవాలు నుండి వ్యూహాత్మక ఫలితం వరకు'
            : 'Field Intelligence in Action'
        }
        description={
          lang === 'te'
            ? 'ఎంపిక చేసిన అసెంబ్లీ నియోజకవర్గాలు మరియు జిల్లా స్థాయి పైలట్ ప్రాజెక్టులలో RISE విధానం.'
            : 'Structured Challenge → Approach → Outcome briefs documenting constituency-level execution.'
        }
        breadcrumb={lang === 'te' ? 'కేస్ స్టడీస్' : 'Case Studies'}
        ctaLabel={lang === 'te' ? 'పూర్తి బ్రీఫింగ్ కోరండి' : 'Request Full Case Briefing'}
        ctaTo="/contact?scope=evidence-pack"
      />

      <section className="py-16 lg:py-24">
        <div className="rise-container space-y-12">
          {CASE_STUDIES.map((cs) => (
            <ScrollReveal key={cs.id} y={20}>
              <SpotlightCard className="overflow-hidden rounded-2xl border border-[#DCE1EA] bg-white rise-card-shadow">
                <article>
                  {/* Top Summary Band: Navy Identity Left + Challenge/Approach/Outcome Right */}
                  <div className="grid lg:grid-cols-12">
                    <div className="rise-navy-grid flex flex-col justify-start gap-6 bg-[#0B1D3A] p-7 text-white lg:col-span-4 lg:p-9">
                      <div>
                        <span className="inline-flex items-center rounded-full border border-[#CFA962]/35 bg-[#CFA962]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#E5CB92]">
                          {pick(cs.tag, lang)}
                        </span>
                        <h2 className="mt-4 text-[26px] font-bold leading-snug text-white">
                          {pick(cs.title, lang)}
                        </h2>
                        <p className="mt-2 font-mono text-[12px] text-white/70">
                          {cs.year}
                        </p>
                      </div>

                      <div className="rounded-xl border border-[#CFA962]/40 bg-[#071326]/80 p-5">
                        <p className="text-[40px] font-bold leading-none tracking-tight text-[#CFA962]">
                          {cs.metric}
                          <VerificationMark active={cs.needsVerification} />
                        </p>
                        <p className="mt-2 text-[13px] font-medium text-white/85">
                          {pick(cs.metricLabel, lang)}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col justify-between p-7 lg:col-span-8 lg:p-9">
                      <div className="grid gap-5 md:grid-cols-3">
                        <div className="rounded-xl border border-[#E2E5EC] bg-[#F7F6F3] p-5">
                          <div className="flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#B8924A]">
                            <Target className="h-4 w-4" />
                            <span>{lang === 'te' ? 'సవాలు' : 'Challenge'}</span>
                          </div>
                          <p className="mt-3 text-[14px] leading-[1.68] text-[#3C434F]">
                            {pick(cs.challenge, lang)}
                          </p>
                        </div>

                        <div className="rounded-xl border border-[#E2E5EC] bg-[#F7F6F3] p-5">
                          <div className="flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#0B1D3A]">
                            <Layers className="h-4 w-4 text-[#B8924A]" />
                            <span>{lang === 'te' ? 'విధానం' : 'Approach'}</span>
                          </div>
                          <p className="mt-3 text-[14px] leading-[1.68] text-[#3C434F]">
                            {pick(cs.approach, lang)}
                          </p>
                        </div>

                        <div className="rounded-xl border border-[#DFD0B2] bg-[#F5EFE3]/65 p-5">
                          <div className="flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#0B1D3A]">
                            <CheckCircle2 className="h-4 w-4 text-[#B8924A]" />
                            <span>{lang === 'te' ? 'ఫలితం' : 'Outcome'}</span>
                          </div>
                          <p className="mt-3 text-[14px] font-medium leading-[1.68] text-[#1C1F24]">
                            {pick(cs.outcome, lang)}
                            <VerificationMark active={cs.needsVerification} />
                          </p>
                        </div>
                      </div>

                      {cs.sources && cs.sources.length > 0 && (
                        <div className="mt-6 flex flex-wrap items-center gap-2 rounded-xl border border-[#DFD0B2] bg-[#FAF7F0] px-4 py-3">
                          <span className="mr-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#0B1D3A]">
                            {lang === 'te' ? 'పబ్లిక్ ఆధారాలు:' : 'Public Verification:'}
                          </span>
                          {cs.sources.map((src) => (
                            <VerificationPill
                              key={src.url}
                              label={src.label}
                              url={src.url}
                              tag={src.tag}
                              tier={src.tier}
                            />
                          ))}
                        </div>
                      )}

                      {cs.id !== 'srikakulam-pilot' && (
                        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E5EC] pt-5">
                          <span className="text-[12.5px] text-[#5D6675]">
                            {lang === 'te'
                              ? 'వివరణాత్మక పత్రాలు గోప్య బ్రీఫింగ్‌లో భాగంగా మాత్రమే అందించబడతాయి.'
                              : 'Detailed constituency dossiers are shared strictly during NDA-protected briefings.'}
                          </span>
                          <Link
                            to={localePath('/contact?scope=evidence-pack')}
                            className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#0B1D3A] hover:text-[#B8924A]"
                          >
                            <span>
                              {lang === 'te' ? 'గోప్యమైన సమీక్ష కోరండి' : 'Request Confidential Review'}
                            </span>
                            <ArrowUpRight className="h-4 w-4 text-[#B8924A]" />
                          </Link>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Full-Width Interactive GIS Layer for Srikakulam (zero empty sidebar gap) */}
                  {cs.id === 'srikakulam-pilot' && (
                    <div className="border-t border-[#E2E5EC] bg-[#F7F6F3] p-6 sm:p-8 lg:p-9">
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                        <p className="inline-flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#0B1D3A]">
                          <span className="h-[2px] w-5 bg-[#B8924A]" />
                          {lang === 'te'
                            ? 'శ్రీకాకుళం జిల్లా ఇంటరాక్టివ్ GIS స్పేషియల్ లేయర్'
                            : 'Interactive Srikakulam District GIS Spatial Layer'}
                        </p>
                        <Link
                          to={localePath('/contact?scope=evidence-pack')}
                          className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#0B1D3A] hover:text-[#B8924A]"
                        >
                          <span>
                            {lang === 'te' ? 'గోప్యమైన సమీక్ష కోరండి' : 'Request Confidential Review'}
                          </span>
                          <ArrowUpRight className="h-4 w-4 text-[#B8924A]" />
                        </Link>
                      </div>
                      <SrikakulamGisMap />
                    </div>
                  )}
                </article>
              </SpotlightCard>
            </ScrollReveal>
          ))}

          <VerificationFootnote />

          {/* Additional Case Studies Callout */}
          <div className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-[#1F3B68] bg-[#0B1D3A] p-8 text-white sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2">
                <SectionRule />
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#CFA962]">
                  {lang === 'te' ? 'అదనపు క్లయింట్ అధ్యయనాలు' : 'Extended Portfolio'}
                </span>
              </div>
              <h3 className="mt-2.5 text-[22px] font-bold">
                {lang === 'te'
                  ? 'AP, TS & KA రాష్ట్రాల అదనపు నియోజకవర్గ సమీక్షలు'
                  : 'Additional anonymised studies across AP, TS & Karnataka'}
              </h3>
            </div>
            <Link
              to={localePath('/contact?scope=evidence-pack')}
              className="inline-flex shrink-0 items-center gap-2 rounded-[8px] bg-[#B8924A] px-6 py-3.5 text-[14px] font-bold text-[#081428] hover:bg-[#CFA962]"
            >
              <span>{lang === 'te' ? 'బ్రీఫింగ్ కోరండి' : 'Request Briefing'}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
