import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Building2,
  ExternalLink,
  Landmark,
  MapPin,
  Newspaper,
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
  AWARDS_GALLERY,
  MCA_RECORDS,
  SRIKAKULAM_INITIATIVES,
  VERIFICATION_LEDGER,
  pick,
} from '../data/blueprintData';
import { useLanguage } from '../context/LanguageContext';

type MediaTab = 'all' | 'press' | 'community';

export const VerificationPage: React.FC = () => {
  const { lang, localePath } = useLanguage();
  const [tab, setTab] = useState<MediaTab>('all');

  const eciRecord = VERIFICATION_LEDGER.find((r) => r.id === 'led-eci-gajuwaka');
  const mediaItems = VERIFICATION_LEDGER.filter((r) => r.group !== 'official');
  const visibleMedia =
    tab === 'all'
      ? mediaItems
      : tab === 'community'
      ? mediaItems.filter((r) => r.group === 'srikakulam')
      : mediaItems.filter((r) => r.group !== 'srikakulam');

  const tabs: { id: MediaTab; en: string; te: string }[] = [
    { id: 'all', en: `All Mentions (${mediaItems.length})`, te: `అన్ని కథనాలు (${mediaItems.length})` },
    { id: 'press', en: 'Press & Surveys', te: 'మీడియా & సర్వేలు' },
    { id: 'community', en: 'Community & Group', te: 'సామాజిక & గ్రూప్' },
  ];

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow={lang === 'te' ? 'సంస్థాగత విశ్వసనీయత' : 'Institutional Credibility'}
        title={
          lang === 'te'
            ? 'ప్రజా రికార్డు & సామాజిక ప్రభావం'
            : 'Public Record & Impact'
        }
        description={
          lang === 'te'
            ? 'RISE కార్పొరేట్ నమోదులు, అధికారిక ఎన్నికల బెంచ్‌మార్క్‌లు, శ్రీకాకుళం ప్రజా కార్యక్రమాలు మరియు మీడియా కథనాల సమగ్ర అవలోకనం.'
            : 'Corporate registrations, official election benchmarks, community outreach milestones, and published media coverage representing RISE’s public footprint.'
        }
        breadcrumb={lang === 'te' ? 'ప్రజా రికార్డు & ప్రభావం' : 'Public Record & Impact'}
        ctaLabel={lang === 'te' ? 'నమూనా నివేదికలు కోరండి' : 'Request Sample Reports'}
        ctaTo="/contact?scope=evidence-pack"
      />

      {/* Executive Snapshot Strip */}
      <section className="border-b border-[#E2E5EC] bg-[#F7F6F3] py-10">
        <div className="rise-container">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              {
                val: String(MCA_RECORDS.length),
                en: 'Registered Entities',
                te: 'నమోదైన సంస్థలు',
                subEn: 'MCA · Vijayawada & Hyd',
                subTe: 'MCA · విజయవాడ & హైదరాబాద్',
                icon: Building2,
              },
              {
                val: '2024',
                en: 'ECI Benchmark Data',
                te: 'ECI అధికారిక డేటా',
                subEn: 'AP Assembly Statistical PDF',
                subTe: 'ఏపీ అసెంబ్లీ గణాంక నివేదిక',
                icon: Landmark,
              },
              {
                val: String(SRIKAKULAM_INITIATIVES.length),
                en: 'Community Milestones',
                te: 'ప్రజా కార్యక్రమాలు',
                subEn: 'Education & Health Outreach',
                subTe: 'విద్య & ఆరోగ్య సేవలు',
                icon: MapPin,
              },
              {
                val: String(AWARDS_GALLERY.length),
                en: 'Honours & Ceremonies',
                te: 'పురస్కారాలు & గౌరవాలు',
                subEn: 'National & Global Archive',
                subTe: 'జాతీయ & అంతర్జాతీయ ఆర్కైవ్',
                icon: Award,
              },
            ].map((stat) => (
              <div
                key={stat.en}
                className="flex items-start gap-3.5 rounded-xl border border-[#DCE1EA] bg-white p-5 rise-card-shadow"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0B1D3A] text-[#CFA962]">
                  <stat.icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[26px] font-bold leading-none text-[#0B1D3A]">{stat.val}</p>
                  <p className="mt-1.5 text-[13px] font-bold text-[#0B1D3A]">
                    {lang === 'te' ? stat.te : stat.en}
                  </p>
                  <p className="mt-0.5 text-[11.5px] text-[#5D6675]">
                    {lang === 'te' ? stat.subTe : stat.subEn}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Official Corporate Registrations & ECI Benchmark */}
      <section className="border-b border-[#E2E5EC] bg-white py-14 lg:py-20">
        <div className="rise-container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5">
                <SectionRule />
                <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#B8924A]">
                  {lang === 'te' ? 'అధికారిక రికార్డులు' : 'Official Credentials'}
                </span>
              </div>
              <h2 className="mt-3 text-[28px] font-bold tracking-tight text-[#0B1D3A] sm:text-[34px]">
                <MaskReveal>
                  {lang === 'te'
                    ? 'కార్పొరేట్ నమోదులు & ఎన్నికల రికార్డులు'
                    : 'Registered entities & official benchmarks'}
                </MaskReveal>
              </h2>
            </div>
            <Link
              to={localePath('/about')}
              className="group inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#0B1D3A] hover:text-[#B8924A]"
            >
              <span>{lang === 'te' ? 'RISE గురించి' : 'About RISE Group'}</span>
              <ArrowRight className="h-4 w-4 text-[#B8924A] transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <ScrollRuleDraw className="mt-6" tone="gold" />

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {/* Highlighted ECI 2024 Benchmark Card */}
            {eciRecord && (
              <SpotlightCard
                tone="dark"
                className="rise-navy-grid h-full rounded-2xl border border-[#1F3B68] bg-[#0B1D3A] p-6 text-white rise-card-shadow"
              >
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#CFA962]/45 bg-[#CFA962]/15 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#E5CB92]">
                        <Landmark className="h-3.5 w-3.5" />
                        {lang === 'te' ? 'ఎన్నికల కమిషన్ రిపోర్ట్' : 'Election Commission of India'}
                      </span>
                      <span className="font-mono text-[11.5px] text-white/70">{eciRecord.date}</span>
                    </div>
                    <h3 className="mt-4 text-[19px] font-bold leading-snug text-white">
                      {pick(eciRecord.title, lang)}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.68] text-white/78">
                      {pick(eciRecord.claimNote, lang)}
                    </p>
                  </div>
                  <a
                    href={eciRecord.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex w-fit items-center gap-2 rounded-lg bg-[#B8924A] px-4 py-2.5 text-[13px] font-bold text-[#081428] transition-colors hover:bg-[#CFA962]"
                  >
                    <span>{lang === 'te' ? 'ECI PDF తెరవండి' : 'Open Official ECI Report'}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </SpotlightCard>
            )}

            {/* 3 MCA Corporate Registration Cards */}
            {MCA_RECORDS.map((rec) => (
              <SpotlightCard
                key={rec.cin}
                className="h-full rounded-2xl border border-[#DCE1EA] bg-[#F7F6F3] p-6 rise-card-shadow rise-card-shadow-hover"
              >
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DFD0B2] bg-[#FAF7F0] px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#8B6A2A]">
                        <ShieldCheck className="h-3.5 w-3.5" />
                        {rec.roc}
                      </span>
                      <span className="font-mono text-[11.5px] text-[#5D6675]">
                        {rec.incorporated}
                      </span>
                    </div>
                    <h3 className="mt-4 text-[18.5px] font-bold text-[#0B1D3A]">{rec.name}</h3>
                    <p className="mt-2 font-mono text-[12.5px] font-semibold text-[#3C434F]">
                      CIN: {rec.cin}
                    </p>
                  </div>
                  <a
                    href={rec.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-5 inline-flex w-fit items-center gap-1.5 border-t border-[#E2E5EC] pt-4 text-[13px] font-bold text-[#0B1D3A] hover:text-[#B8924A]"
                  >
                    <span>{lang === 'te' ? 'కార్పొరేట్ రికార్డు చూడండి' : 'View Corporate Filing'}</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#B8924A]" />
                  </a>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Community Impact & Public Presence — Srikakulam */}
      <section className="border-b border-[#E2E5EC] bg-[#F7F6F3] py-14 lg:py-20">
        <div className="rise-container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2.5">
                <SectionRule />
                <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#B8924A]">
                  {lang === 'te' ? 'సామాజిక & క్షేత్ర ఉనికి' : 'Community Impact · Srikakulam'}
                </span>
              </div>
              <h2 className="mt-3 text-[28px] font-bold tracking-tight text-[#0B1D3A] sm:text-[34px]">
                <MaskReveal>
                  {lang === 'te'
                    ? 'శ్రీకాకుళం జిల్లాలో RISE ప్రజా కార్యక్రమాలు'
                    : 'Grassroots presence across Srikakulam District'}
                </MaskReveal>
              </h2>
            </div>
            <Link
              to={localePath('/track-record#case-studies')}
              className="group inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#0B1D3A] hover:text-[#B8924A]"
            >
              <span>{lang === 'te' ? 'శ్రీకాకుళం GIS కేస్ స్టడీ' : 'Explore Srikakulam GIS Study'}</span>
              <ArrowUpRight className="h-4 w-4 text-[#B8924A]" />
            </Link>
          </div>

          <ScrollRuleDraw className="mt-6" tone="gold" />

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {SRIKAKULAM_INITIATIVES.map((item) => (
              <ScrollScaleFrame key={item.id}>
                <SpotlightCard className="h-full overflow-hidden rounded-2xl border border-[#DCE1EA] bg-white rise-card-shadow rise-card-shadow-hover">
                  <div className="flex h-full flex-col">
                    {item.image && (
                      <div className="aspect-[16/9] w-full overflow-hidden border-b border-[#E2E5EC] bg-white">
                        <img
                          src={item.image}
                          alt={pick(item.title, lang)}
                          className="h-full w-full object-contain"
                          loading="lazy"
                        />
                      </div>
                    )}
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-wider text-[#B8924A]">
                            <MapPin className="h-3.5 w-3.5" />
                            {pick(item.location, lang)}
                          </span>
                          <span className="font-mono text-[11.5px] text-[#5D6675]">{item.date}</span>
                        </div>
                        <h3 className="mt-3 text-[19px] font-bold leading-snug text-[#0B1D3A]">
                          {pick(item.title, lang)}
                        </h3>
                        <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[#3C434F]">
                          {pick(item.summary, lang)}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-[#E2E5EC] pt-4">
                        <span className="text-[11.5px] font-bold uppercase tracking-wider text-[#5D6675]">
                          {item.sourceLabel}
                        </span>
                        <a
                          href={item.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#0B1D3A] hover:text-[#B8924A]"
                        >
                          <span>{lang === 'te' ? 'కథనం చదవండి' : 'Read coverage'}</span>
                          <ExternalLink className="h-3.5 w-3.5 text-[#B8924A]" />
                        </a>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </ScrollScaleFrame>
            ))}
          </div>
        </div>
      </section>

      {/* Clean Filterable Media & Public Mentions Directory */}
      <section className="bg-white py-16 lg:py-20">
        <div className="rise-container">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-2.5">
                <SectionRule />
                <span className="inline-flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#B8924A]">
                  <Newspaper className="h-3.5 w-3.5" />
                  {lang === 'te' ? 'మీడియా & రిఫరెన్సులు' : 'In the Press & Public Record'}
                </span>
              </div>
              <h2 className="mt-3 text-[28px] font-bold tracking-tight text-[#0B1D3A]">
                {lang === 'te' ? 'ప్రచురించిన కథనాలు & రిపోర్టులు' : 'Published coverage & references'}
              </h2>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist">
              {tabs.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={tab === f.id}
                  onClick={() => setTab(f.id)}
                  className={`cursor-pointer rounded-full border px-4 py-1.5 text-[12px] font-bold transition-colors ${
                    tab === f.id
                      ? 'border-[#0B1D3A] bg-[#0B1D3A] text-white'
                      : 'border-[#DCE1EA] bg-[#F7F6F3] text-[#3C434F] hover:border-[#B8924A]'
                  }`}
                >
                  {lang === 'te' ? f.te : f.en}
                </button>
              ))}
            </div>
          </div>

          <StaggerGroup key={tab} className="mt-8 grid gap-4 md:grid-cols-2" stagger={0.04}>
            {visibleMedia.map((rec) => (
              <StaggerItem key={rec.id} y={12}>
                <SpotlightCard className="h-full rounded-2xl border border-[#DCE1EA] bg-[#F7F6F3] p-5 sm:p-6 rise-card-shadow rise-card-shadow-hover">
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-full border border-[#DFD0B2] bg-white px-3 py-0.5 text-[11px] font-bold text-[#0B1D3A]">
                          {rec.sourceName}
                        </span>
                        <span className="font-mono text-[11px] text-[#5D6675]">{rec.date}</span>
                      </div>
                      <h3 className="mt-3 text-[16.5px] font-bold leading-snug text-[#0B1D3A]">
                        {pick(rec.title, lang)}
                      </h3>
                      <p className="mt-2 text-[13.5px] leading-[1.62] text-[#5D6675]">
                        {pick(rec.claimNote, lang)}
                      </p>
                    </div>

                    <a
                      href={rec.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group mt-5 inline-flex w-fit items-center gap-1.5 border-t border-[#E2E5EC] pt-3.5 text-[13px] font-bold text-[#0B1D3A] hover:text-[#B8924A]"
                    >
                      <span>{lang === 'te' ? 'మూలాన్ని తెరవండి' : 'Open article'}</span>
                      <ExternalLink className="h-3.5 w-3.5 text-[#B8924A]" />
                    </a>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerGroup>

          {/* Sample Reports CTA */}
          <div className="mt-12 rise-navy-grid rounded-2xl border border-[#1F3B68] bg-[#0B1D3A] p-7 text-white sm:p-9">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#CFA962]">
                  {lang === 'te' ? 'నమూనా నివేదికలు' : 'Sample Reports on Request'}
                </p>
                <h3 className="mt-2 text-[21px] font-bold">
                  {lang === 'te'
                    ? 'పూర్తి పద్ధతి & కేస్ ఆర్కైవ్ నాన్-డిస్‌క్లోజర్ ఒప్పందం కింద అందుబాటులో ఉంది'
                    : 'Full methodology & case archive available under a Non-Disclosure Agreement'}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-white/78">
                  {lang === 'te'
                    ? 'రాజకీయ పార్టీలు మరియు ప్రజాప్రతినిధుల బృందాలు మా నమూనా నివేదికలు, శాంప్లింగ్ వివరాలు మరియు అనుబంధ పత్రాలను (Annexures A–H) గోప్యంగా సమీక్షించవచ్చు.'
                    : 'Political leadership and campaign teams may request RISE’s structured Evidence Pack (Annexures A–H) covering sampling design, ECI benchmarks, redacted report formats, and awards archive.'}
                </p>
              </div>
              <Link
                to={localePath('/contact?scope=evidence-pack')}
                className="inline-flex shrink-0 items-center gap-2 rounded-[8px] bg-[#B8924A] px-6 py-3.5 text-[13.5px] font-bold text-[#081428] hover:bg-[#CFA962]"
              >
                <span>{lang === 'te' ? 'నమూనా నివేదికలు కోరండి' : 'Request Sample Reports'}</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
