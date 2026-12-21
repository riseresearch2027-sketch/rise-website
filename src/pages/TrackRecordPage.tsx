import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Award, CheckCircle2, FileCheck2, Layers, Target } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { LightboxModal } from '../components/Modals';
import { SrikakulamGisMap } from '../components/SrikakulamGisMap';
import { VerificationFootnote, VerificationMark } from '../components/ExecutiveBadge';
import { VerificationPill } from '../components/VerificationPill';
import {
  AnimatedMetric,
  ClipReveal,
  MaskReveal,
  ScrollReveal,
  ScrollRuleDraw,
  ScrollScaleFrame,
  SectionRule,
  SpotlightCard,
  StaggerGroup,
  StaggerItem,
} from '../components/MotionPrimitives';
import {
  AWARDS_GALLERY,
  CASE_STUDIES,
  EVIDENCE_PACK_ANNEXURES,
  KEY_METRICS,
  REGIONAL_FOOTPRINT,
  SURVEY_TOP_10_MLAS,
  TRACK_RECORD_ROWS,
  pick,
} from '../data/blueprintData';
import { useLanguage } from '../context/LanguageContext';

export const TrackRecordPage: React.FC = () => {
  const { lang, localePath } = useLanguage();
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow={lang === 'te' ? 'ఫలితాలు & కేస్ స్టడీస్' : 'Results & Case Studies'}
        title={
          lang === 'te'
            ? 'ట్రాక్ రికార్డ్ & కేస్ స్టడీస్'
            : 'Track Record & Case Studies'
        }
        description={
          lang === 'te'
            ? 'ఆంధ్రప్రదేశ్, తెలంగాణ, తమిళనాడు, కర్ణాటక, ఢిల్లీ & మహారాష్ట్రలలో ఎన్నికల ఫలితాలు మరియు నియోజకవర్గ కేస్ స్టడీస్.'
            : 'Documented election outcomes and constituency case studies across Andhra Pradesh, Telangana, Tamil Nadu, Karnataka, Delhi & Maharashtra.'
        }
        breadcrumb={lang === 'te' ? 'ట్రాక్ రికార్డ్' : 'Track Record'}
        ctaLabel={lang === 'te' ? 'సంప్రదించండి' : 'Contact Us'}
        ctaTo="/contact"
      />

      {/* Five Headline Cards */}
      <section className="border-b border-[#E2E5EC] bg-[#F7F6F3] py-14">
        <div className="rise-container">
          <StaggerGroup className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5" stagger={0.07}>
            {KEY_METRICS.map((m) => (
              <StaggerItem key={m.id}>
                <SpotlightCard className="flex h-full flex-col justify-between rounded-xl border border-[#DCE1EA] bg-white p-5 rise-card-shadow rise-card-shadow-hover">
                  <div className="h-[2px] w-10 rounded-full bg-gradient-to-r from-[#B8924A] to-[#E5CB92]" />
                  <p className="mt-4 text-[32px] font-bold leading-none text-[#0B1D3A]">
                    <AnimatedMetric value={m.value} />
                    <VerificationMark active={m.needsVerification} />
                  </p>
                  <div className="mt-4">
                    <p className="text-[13.5px] font-bold text-[#1C1F24]">{pick(m.label, lang)}</p>
                    <p className="mt-1 text-[12px] text-[#5D6675]">{pick(m.sublabel, lang)}</p>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerGroup>
          <VerificationFootnote className="mt-5" />

          {/* State-by-State Footprint Cards */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {REGIONAL_FOOTPRINT.map((item) => (
              <div
                key={item.code}
                className={`flex h-full flex-col justify-between rounded-2xl border p-5 rise-card-shadow ${
                  item.isExpansion
                    ? 'border-dashed border-[#B8924A]/65 bg-[#FAF7F0]'
                    : 'border-[#DCE1EA] bg-white'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0B1D3A] font-mono text-[11.5px] font-bold text-[#CFA962]">
                      {item.code}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                        item.isExpansion
                          ? 'border border-[#DFD0B2] bg-white text-[#8B6A2A]'
                          : 'bg-[#F5EFE3] text-[#0B1D3A]'
                      }`}
                    >
                      {pick(item.statusTag, lang)}
                    </span>
                  </div>
                  <h3 className="mt-3.5 text-[17px] font-bold text-[#0B1D3A]">
                    {pick(item.state, lang)}
                  </h3>
                  <p className="mt-1 text-[12px] font-bold text-[#B8924A]">
                    {pick(item.headlineMetric, lang)}
                  </p>
                  <p className="mt-2 text-[13px] leading-[1.6] text-[#5D6675]">
                    {pick(item.summary, lang)}
                  </p>
                  <ul className="mt-3 space-y-1.5 border-t border-[#ECEFF4] pt-3">
                    {item.highlights.map((hl) => (
                      <li
                        key={hl.en}
                        className="flex items-start gap-1.5 text-[12px] leading-snug text-[#1C1F24]"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B8924A]" />
                        <span>{pick(hl, lang)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Proof Gallery — Authentic Award Ceremonies & Verified Recognition */}
      <section className="border-b border-[#E2E5EC] bg-white py-14 lg:py-18">
        <div className="rise-container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2.5">
                <SectionRule />
                <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#B8924A]">
                  {lang === 'te' ? 'అధికారిక ఫోటో ఆర్కైవ్' : 'Visual Recognition Archive'}
                </span>
              </div>
              <h2 className="mt-3 text-[26px] font-bold tracking-tight text-[#0B1D3A] sm:text-[32px]">
                <MaskReveal>
                  {lang === 'te'
                    ? 'జాతీయ & అంతర్జాతీయ పురస్కారాలు'
                    : 'Honours & Ceremony Highlights'}
                </MaskReveal>
              </h2>
            </div>
            <Link
              to={localePath('/media')}
              className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0B1D3A] hover:text-[#B8924A]"
            >
              <span>{lang === 'te' ? 'మీడియా & ప్రకటనలు' : 'All Press & Awards'}</span>
              <ArrowRight className="h-4 w-4 text-[#B8924A]" />
            </Link>
          </div>

          <ScrollRuleDraw className="mt-6" tone="gold" />

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {AWARDS_GALLERY.map((photo, idx) => (
              <ClipReveal key={photo.id} delay={idx * 0.06}>
                <SpotlightCard className="h-full overflow-hidden rounded-2xl border border-[#DCE1EA] bg-white rise-card-shadow rise-card-shadow-hover">
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    className="group flex h-full w-full cursor-pointer flex-col text-left"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0B1D3A]">
                      <img
                        src={photo.image}
                        alt={pick(photo.caption, lang)}
                        className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
                          photo.contain ? 'object-contain p-3' : 'object-cover object-top'
                        }`}
                        loading="lazy"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-4">
                      <div>
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#B8924A]">
                          <Award className="h-3.5 w-3.5" />
                          {photo.date}
                        </span>
                        <p className="mt-1.5 text-[14.5px] font-bold leading-snug text-[#0B1D3A]">
                          {pick(photo.caption, lang)}
                        </p>
                        <p className="mt-1.5 text-[12.5px] leading-[1.58] text-[#5D6675]">
                          {pick(photo.description, lang)}
                        </p>
                      </div>
                      <p className="mt-3 flex items-center justify-between border-t border-[#ECEFF4] pt-2 text-[12px] font-medium text-[#5D6675]">
                        <span>{pick(photo.location, lang)}</span>
                        <span className="font-bold text-[#0B1D3A] group-hover:text-[#B8924A]">
                          {lang === 'te' ? 'వివరాలు →' : 'View details →'}
                        </span>
                      </p>
                    </div>
                  </button>
                </SpotlightCard>
              </ClipReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Results Summary Table */}
      <section className="border-b border-[#E2E5EC] py-16 lg:py-20">
        <div className="rise-container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2.5">
                <SectionRule />
                <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#B8924A]">
                  {lang === 'te' ? 'ఎన్నికల ఫలితాల పట్టిక' : 'Engagement Summary'}
                </span>
              </div>
              <h2 className="mt-3 text-[28px] font-bold tracking-tight text-[#0B1D3A]">
                <MaskReveal>
                  {lang === 'te' ? 'కీలక ఎన్నికల నివేదిక' : '2023–2024 Strategic Outcomes'}
                </MaskReveal>
              </h2>
            </div>
            <Link
              to={localePath('/verification')}
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0B1D3A] hover:text-[#B8924A]"
            >
              <span>{lang === 'te' ? 'ప్రజా రికార్డు & ప్రభావం' : 'Public Record & Impact'}</span>
              <ArrowRight className="h-4 w-4 text-[#B8924A]" />
            </Link>
          </div>

          <ScrollRuleDraw className="mt-6" tone="gold" />

          <ScrollScaleFrame className="mt-7">
            <div className="overflow-hidden rounded-2xl border border-[#DCE1EA] bg-white rise-card-shadow">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-left text-[14px]">
                <thead className="bg-[#0B1D3A] text-[11.5px] uppercase tracking-[0.12em] text-[#E5CB92]">
                  <tr>
                    <th className="px-6 py-4 font-bold">{lang === 'te' ? 'సంవత్సరం' : 'Year'}</th>
                    <th className="px-6 py-4 font-bold">{lang === 'te' ? 'ఎన్నిక / బృందం' : 'Campaign / Cohort'}</th>
                    <th className="px-6 py-4 font-bold">{lang === 'te' ? 'RISE పాత్ర' : 'Role'}</th>
                    <th className="px-6 py-4 font-bold">{lang === 'te' ? 'ఫలితం & మూలాలు' : 'Reported Outcome & Public Sources'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E5EC]">
                  {TRACK_RECORD_ROWS.map((row) => (
                    <tr key={`${row.year}-${row.campaign.en}`} className="align-top hover:bg-[#FAF8F4]">
                      <td className="px-6 py-4 font-mono text-[13px] font-bold text-[#B8924A]">
                        {row.year}
                      </td>
                      <td className="px-6 py-4 font-bold text-[#0B1D3A]">
                        {pick(row.campaign, lang)}
                      </td>
                      <td className="px-6 py-4 text-[#3C434F]">{pick(row.role, lang)}</td>
                      <td className="px-6 py-4 font-medium text-[#1C1F24]">
                        <p>
                          {pick(row.outcome, lang)}
                          <VerificationMark active={row.needsVerification} />
                        </p>
                        {row.sources && row.sources.length > 0 && (
                          <div className="mt-2.5 flex flex-wrap gap-1.5">
                            {row.sources.map((src) => (
                              <VerificationPill
                                key={src.url}
                                compact
                                label={src.label}
                                url={src.url}
                                tag={src.tag}
                                tier={src.tier}
                              />
                            ))}
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          </ScrollScaleFrame>

          {/* Evidence Pack Callout */}
          <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-[#DFD0B2] bg-[#F5EFE3]/70 p-7 sm:flex-row sm:items-center">
            <div className="flex items-start gap-4">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0B1D3A] text-[#CFA962]">
                <FileCheck2 className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-[18px] font-bold text-[#0B1D3A]">
                  {lang === 'te'
                    ? 'నమూనా నివేదికలు అభ్యర్థనపై అందుబాటులో ఉన్నాయి'
                    : 'Sample Reports Available on Request'}
                </h3>
                <p className="mt-1 max-w-xl text-[14px] text-[#3C434F]">
                  {lang === 'te'
                    ? 'మా నివేదిక ఫార్మాట్లు, సర్వే వివరాలు మరియు పనితీరు పత్రాలను గోప్యంగా చూడటానికి మమ్మల్ని సంప్రదించండి.'
                    : 'Contact our team privately to view sample MLA, MP, and constituency report formats and past election records.'}
                </p>
              </div>
            </div>
            <Link
              to={localePath('/contact?scope=evidence-pack')}
              className="inline-flex shrink-0 items-center gap-2 rounded-[8px] bg-[#0B1D3A] px-5 py-3 text-[13.5px] font-semibold text-white hover:bg-[#142C52]"
            >
              <span>{lang === 'te' ? 'నమూనా నివేదిక కోరండి' : 'Request Sample Reports'}</span>
              <ArrowUpRight className="h-4 w-4 text-[#CFA962]" />
            </Link>
          </div>

          {/* Evidence Pack Annexures A–H Breakdown */}
          <div className="mt-6 rounded-2xl border border-[#DCE1EA] bg-white p-6 rise-card-shadow">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B8924A]">
              {lang === 'te'
                ? 'ఆధారాల ప్యాక్‌లో ఉండే అనుబంధాలు (A–H)'
                : 'What Is Included in the Evidence Pack (Annexures A–H)'}
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {EVIDENCE_PACK_ANNEXURES.map((ann) => (
                <div
                  key={ann.code}
                  className="rounded-xl border border-[#E2E5EC] bg-[#F7F6F3] p-4"
                >
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#0B1D3A] font-mono text-[11.5px] font-bold text-[#CFA962]">
                    {ann.code}
                  </span>
                  <p className="mt-2.5 text-[14px] font-bold leading-snug text-[#0B1D3A]">
                    {pick(ann.title, lang)}
                  </p>
                  <p className="mt-1 text-[12px] leading-snug text-[#5D6675]">
                    {pick(ann.desc, lang)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Public Survey Appendix (OneIndia Telugu 15 Jun 2026) */}
      <section className="bg-[#F7F6F3] py-16 lg:py-20">
        <div className="rise-container">
          <div className="flex items-center gap-2.5">
            <SectionRule />
            <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#B8924A]">
              {lang === 'te' ? 'ప్రచురించబడిన సర్వే అనుబంధం' : 'Published Survey Appendix'}
            </span>
          </div>
          <h2 className="mt-3 text-[26px] font-bold tracking-tight text-[#0B1D3A]">
            {lang === 'te'
              ? 'RISE సర్వే 2026 — ఏపీ టాప్ 10 పనితీరు ఎమ్మెల్యేలు'
              : 'RISE Survey 2026 — Andhra Pradesh Top 10 Performing MLAs'}
          </h2>
          <p className="mt-2 text-[13.5px] text-[#5D6675]">
            {lang === 'te'
              ? 'మూలం: OneIndia Telugu (15 జూన్ 2026 ప్రచురిత కథనం).'
              : 'Source: OneIndia Telugu (published 15 June 2026).'}
          </p>

          <StaggerGroup className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-5" stagger={0.045}>
            {SURVEY_TOP_10_MLAS.map((mla) => (
              <StaggerItem key={mla.rank}>
                <SpotlightCard className="h-full rounded-xl border border-[#DCE1EA] bg-white p-4 rise-card-shadow rise-card-shadow-hover">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#0B1D3A] font-mono text-[11.5px] font-bold text-[#CFA962]">
                    {String(mla.rank).padStart(2, '0')}
                  </span>
                  <p className="mt-3 text-[14.5px] font-bold text-[#0B1D3A]">
                    {lang === 'te' ? mla.nameTe : mla.name}
                  </p>
                  <p className="mt-0.5 text-[12.5px] text-[#5D6675]">
                    {lang === 'te' ? mla.constituencyTe : mla.constituency}
                  </p>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>
      {/* Merged Case Studies Section (#case-studies) */}
      <section id="case-studies" className="scroll-mt-28 border-t border-[#E2E5EC] bg-white py-16 lg:py-20">
        <div className="rise-container">
          <div className="flex items-center gap-2.5">
            <SectionRule />
            <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#B8924A]">
              {lang === 'te' ? 'కేస్ స్టడీస్' : 'Case Studies'}
            </span>
          </div>
          <h2 className="mt-3 text-[28px] font-bold tracking-tight text-[#0B1D3A] sm:text-[34px]">
            <MaskReveal>
              {lang === 'te'
                ? 'సవాలు నుండి వ్యూహాత్మక ఫలితం వరకు'
                : 'Field Research in Action'}
            </MaskReveal>
          </h2>
          <p className="mt-2 max-w-2xl text-[15px] text-[#5D6675]">
            {lang === 'te'
              ? 'ఎంపిక చేసిన అసెంబ్లీ నియోజకవర్గాలు మరియు జిల్లా స్థాయి అధ్యయనాలలో RISE పని విధానం.'
              : 'Challenge, approach, and outcomes from selected constituency and district-level projects.'}
          </p>

          <ScrollRuleDraw className="mt-6" tone="gold" />

          <div className="mt-8 space-y-12">
            {CASE_STUDIES.map((cs) => (
              <ScrollReveal key={cs.id} y={20}>
                <SpotlightCard className="overflow-hidden rounded-2xl border border-[#DCE1EA] bg-white rise-card-shadow">
                  <article>
                    <div className="grid lg:grid-cols-12">
                      <div className="rise-navy-grid flex flex-col justify-start gap-6 bg-[#0B1D3A] p-7 text-white lg:col-span-4 lg:p-9">
                        <div>
                          <span className="inline-flex items-center rounded-full border border-[#CFA962]/35 bg-[#CFA962]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#E5CB92]">
                            {pick(cs.tag, lang)}
                          </span>
                          <h3 className="mt-4 text-[24px] font-bold leading-snug text-white">
                            {pick(cs.title, lang)}
                          </h3>
                          <p className="mt-2 font-mono text-[12px] text-white/70">
                            {cs.year}
                          </p>
                        </div>

                        <div className="rounded-xl border border-[#CFA962]/40 bg-[#071326]/80 p-5">
                          <p className="text-[38px] font-bold leading-none tracking-tight text-[#CFA962]">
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
                              {lang === 'te' ? 'పబ్లిక్ మూలాలు:' : 'Public Sources:'}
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
                      </div>
                    </div>

                    {cs.id === 'srikakulam-pilot' && (
                      <div className="border-t border-[#E2E5EC] bg-[#F7F6F3] p-6 sm:p-8 lg:p-9">
                        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                          <p className="inline-flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#0B1D3A]">
                            <span className="h-[2px] w-5 bg-[#B8924A]" />
                            {lang === 'te'
                              ? 'శ్రీకాకుళం జిల్లా ఇంటరాక్టివ్ GIS మ్యాప్'
                              : 'Interactive Srikakulam District GIS Map'}
                          </p>
                        </div>
                        <SrikakulamGisMap />
                      </div>
                    )}
                  </article>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <LightboxModal
        photos={AWARDS_GALLERY}
        activeIndex={lightboxIdx}
        onChangeIndex={setLightboxIdx}
      />
    </div>
  );
};
