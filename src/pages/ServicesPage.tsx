import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  ClipboardList,
  Compass,
  Map as MapIcon,
  MessageSquareText,
  Radio,
  Target,
  UserCheck,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { ScrollScaleFrame, SpotlightCard } from '../components/MotionPrimitives';
import {
  CAMPAIGN_DESIGN_PILLARS,
  COMMAND_DIVISIONS,
  ENGAGEMENT_MODES_DATA,
  INTEGRATED_STRATEGY_EQUATION,
  SERVICE_MODULES,
  STRATEGIST_LEVELS,
  SURVEY_DIMENSIONS_DATA,
  SURVEY_TYPES_DATA,
  WAR_ROOM_CADENCE,
  pick,
} from '../data/blueprintData';
import { useLanguage } from '../context/LanguageContext';

const ICONS = [MapIcon, BarChart3, UserCheck, Compass, MessageSquareText, Radio];

export const ServicesPage: React.FC = () => {
  const { lang, localePath } = useLanguage();
  const location = useLocation();
  const [selectedId, setSelectedId] = useState<string>('all');

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        setSelectedId('all');
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
      }
    }
  }, [location.hash]);

  const visibleModules =
    selectedId === 'all'
      ? SERVICE_MODULES
      : SERVICE_MODULES.filter((m) => m.id === selectedId);

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow={lang === 'te' ? 'సమగ్ర సేవా మాడ్యూళ్లు' : 'Advisory Services'}
        title={
          lang === 'te'
            ? 'ఆరు ఇంటిగ్రేటెడ్ రాజకీయ నిఘా సేవలు'
            : 'Six Integrated Service Modules'
        }
        description={
          lang === 'te'
            ? 'బేస్‌లైన్ GIS మ్యాపింగ్ నుండి రోజువారీ ఎన్నికల కమాండ్ సెంటర్ వరకు ప్రతి మాడ్యూల్ ప్రత్యేక డెలివరబుల్స్‌తో రూపొందించబడింది.'
            : 'Each advisory module combines empirical research, spatial analysis, and concrete client deliverables—deployable standalone or as a unified election-cycle engagement.'
        }
        breadcrumb={lang === 'te' ? 'సేవలు' : 'Services'}
        ctaLabel={lang === 'te' ? 'ప్రత్యేక బ్రీఫింగ్ కోరండి' : 'Request Scope Briefing'}
        ctaTo="/contact"
      />

      {/* Plain-English Strategy Formula Overview */}
      <section className="border-b border-[#DFD0B2] bg-[#F7F6F3] py-8">
        <div className="rise-container">
          <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#B8924A]">
            {lang === 'te' ? 'సమగ్ర ఎన్నికల వ్యూహం ఎలా రూపొందుతుంది' : 'How Everything Connects'}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-[13px] font-semibold text-[#0B1D3A]">
            {INTEGRATED_STRATEGY_EQUATION.inputs.map((inp, idx) => (
              <React.Fragment key={inp.en}>
                <span className="rounded-lg border border-[#DCE1EA] bg-white px-3 py-1.5 shadow-2xs">
                  {pick(inp, lang)}
                </span>
                {idx < INTEGRATED_STRATEGY_EQUATION.inputs.length - 1 && (
                  <span className="font-bold text-[#B8924A]">+</span>
                )}
              </React.Fragment>
            ))}
            <span className="font-bold text-[#B8924A]">=</span>
            <span className="rounded-lg border border-[#B8924A] bg-[#0B1D3A] px-3.5 py-1.5 font-bold text-[#E5CB92]">
              {pick(INTEGRATED_STRATEGY_EQUATION.result, lang)}
            </span>
          </div>
        </div>
      </section>

      {/* Client-Specified 5-Level Election Strategist Breakdown */}
      <section
        id="strategist-levels"
        className="scroll-mt-32 border-b border-[#E2E5EC] bg-white py-14 lg:py-18"
      >
        <div className="rise-container">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-3xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#B8924A]">
                {lang === 'te' ? 'ఎన్నికల వ్యూహకర్తగా మా సేవలు' : 'What We Offer Across 5 Levels'}
              </p>
              <h2 className="mt-2.5 text-[28px] font-bold tracking-[-0.02em] text-[#0B1D3A] sm:text-[34px]">
                {lang === 'te'
                  ? 'డా. ప్రవీణ్ పుల్లట వ్యూహాత్మక సేవల విభజన'
                  : 'Complete 5-Level Election Strategy Breakdown'}
              </h2>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[#5D6675]">
                {lang === 'te'
                  ? 'రాష్ట్ర స్థాయి నుండి బూత్ స్థాయి మరియు పూర్తి ప్రచార నిర్వహణ వరకు ప్రతి దశలో స్పష్టమైన వ్యూహాత్మక మద్దతు.'
                  : 'From state-wide political trends down to booth classification and full campaign architecture.'}
              </p>
            </div>
            <Link
              to={localePath('/contact?scope=founder-briefing')}
              className="inline-flex shrink-0 items-center gap-2 rounded-[8px] bg-[#0B1D3A] px-5 py-2.5 text-[13.5px] font-bold text-white transition-colors hover:bg-[#142C52]"
            >
              <span>{lang === 'te' ? 'సంప్రదించండి' : 'Contact Us'}</span>
              <ArrowUpRight className="h-4 w-4 text-[#F78F20]" />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {STRATEGIST_LEVELS.map((lvl) => (
              <div
                key={lvl.id}
                className="flex h-full flex-col rounded-2xl border border-[#DCE1EA] bg-[#FAF9F7] p-5 transition-colors hover:border-[#F78F20]/70 hover:bg-white"
              >
                <div className="flex items-center justify-between border-b border-[#E6E9F0] pb-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0B1D3A] font-mono text-[11.5px] font-bold text-[#F78F20]">
                    {lvl.code}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-gradient-to-tr from-[#EE3A21] to-[#F78F20]" />
                </div>
                <h3 className="mt-3.5 text-[16px] font-bold leading-snug text-[#0B1D3A]">
                  {pick(lvl.level, lang)}
                </h3>
                <ul className="mt-3 space-y-2">
                  {lvl.items.map((it) => (
                    <li
                      key={it.en}
                      className="flex items-start gap-2 text-[13px] leading-snug text-[#3C434F]"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#EE3A21]" />
                      <span>{pick(it, lang)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="sticky top-[104px] z-20 border-b border-[#E2E5EC] bg-white/95 py-4 backdrop-blur-md">
        <div className="rise-container">
          <div className="flex flex-wrap items-center gap-2" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={selectedId === 'all'}
              onClick={() => setSelectedId('all')}
              className={`cursor-pointer rounded-full border px-4 py-1.5 text-[12.5px] font-semibold transition-colors ${
                selectedId === 'all'
                  ? 'border-[#0B1D3A] bg-[#0B1D3A] text-white'
                  : 'border-[#DCE1EA] bg-[#F7F6F3] text-[#3C434F] hover:border-[#B8924A]'
              }`}
            >
              {lang === 'te' ? 'అన్ని సేవలు (06)' : 'All Modules (06)'}
            </button>
            {SERVICE_MODULES.map((mod) => (
              <button
                key={mod.id}
                type="button"
                role="tab"
                aria-selected={selectedId === mod.id}
                onClick={() => setSelectedId(mod.id)}
                className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors ${
                  selectedId === mod.id
                    ? 'border-[#0B1D3A] bg-[#0B1D3A] text-white'
                    : 'border-[#DCE1EA] bg-white text-[#3C434F] hover:border-[#B8924A]'
                }`}
              >
                <span className="mr-1.5 font-mono text-[11px] text-[#B8924A]">{mod.code}</span>
                {pick(mod.title, lang).split('&')[0].trim()}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Stacked Module Details */}
      <section className="py-14 lg:py-20">
        <div className="rise-container space-y-8">
          {visibleModules.map((mod) => {
            const origIdx = SERVICE_MODULES.findIndex((x) => x.id === mod.id);
            const Icon = ICONS[origIdx] ?? MapIcon;

            return (
              <ScrollScaleFrame key={mod.id}>
                <SpotlightCard className="rounded-2xl border border-[#DCE1EA] bg-white rise-card-shadow">
                  <article
                    id={mod.id}
                    className="scroll-mt-44 overflow-hidden"
                  >
                  <div className="grid lg:grid-cols-12">
                    {/* Navy Photo + Title Column */}
                    <div className="rise-navy-grid flex flex-col justify-between overflow-hidden bg-[#0B1D3A] text-white lg:col-span-5">
                      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#CFA962]/25 bg-[#071326]">
                        <img
                          src={mod.image}
                          alt={pick(mod.title, lang)}
                          className="h-full w-full object-cover"
                          loading="lazy"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1D3A] via-[#0B1D3A]/20 to-transparent"
                        />
                        <span className="absolute left-5 top-4 rounded-md border border-[#CFA962]/45 bg-[#071326]/88 px-2.5 py-1 font-mono text-[11px] font-bold text-[#E5CB92] backdrop-blur-xs">
                          MODULE {mod.code}
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-7 lg:p-8">
                        <div>
                          <div className="flex items-center gap-3">
                            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#CFA962]/40 bg-[#CFA962]/15 text-[#E5CB92]">
                              <Icon className="h-5 w-5" />
                            </span>
                            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#CFA962]">
                              {lang === 'te' ? `సేవా విభాగం ${mod.code}` : `Advisory Module ${mod.code}`}
                            </span>
                          </div>
                          <h2 className="mt-4 text-[22px] font-bold leading-snug text-white sm:text-[24px]">
                            {pick(mod.title, lang)}
                          </h2>
                          <p className="mt-2.5 text-[14px] leading-relaxed text-white/80">
                            {pick(mod.shortDesc, lang)}
                          </p>
                        </div>

                        <div className="mt-7">
                          <Link
                            to={localePath(`/contact?scope=${mod.id}`)}
                            className="inline-flex w-full items-center justify-center gap-2 rounded-[8px] bg-[#B8924A] px-5 py-3 text-[13.5px] font-bold text-[#081428] transition-colors hover:bg-[#CFA962]"
                          >
                            <span>
                              {lang === 'te'
                                ? 'ఈ మాడ్యూల్‌పై బ్రీఫింగ్ కోరండి'
                                : 'Request Briefing on This Module'}
                            </span>
                            <ArrowUpRight className="h-4 w-4" />
                          </Link>
                        </div>
                      </div>
                    </div>

                    {/* Right Detailed Specs Column */}
                    <div className="grid gap-6 p-7 sm:grid-cols-2 lg:col-span-7 lg:p-9">
                      <div className="sm:col-span-2">
                        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B8924A]">
                          {lang === 'te' ? 'ఇది ఏమిటి' : 'What It Is'}
                        </p>
                        <p className="mt-2 text-[15.5px] leading-[1.72] text-[#3C434F]">
                          {pick(mod.whatItIs, lang)}
                        </p>
                      </div>

                      <div className="rounded-xl border border-[#E2E5EC] bg-[#F7F6F3] p-5">
                        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B8924A]">
                          {lang === 'te' ? 'ఎవరి కోసం' : 'Who It Is For'}
                        </p>
                        <p className="mt-2 text-[14.5px] leading-[1.68] text-[#1C1F24]">
                          {pick(mod.whoItIsFor, lang)}
                        </p>
                      </div>

                      <div className="rounded-xl border border-[#DFD0B2] bg-[#F5EFE3]/55 p-5">
                        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0B1D3A]">
                          {lang === 'te' ? 'క్లయింట్ డెలివరబుల్స్' : 'Key Deliverables'}
                        </p>
                        <ul className="mt-3 space-y-2">
                          {mod.deliverables.map((del) => (
                            <li
                              key={del.en}
                              className="flex items-start gap-2 text-[13.5px] font-medium text-[#1C1F24]"
                            >
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B8924A]" />
                              <span>{pick(del, lang)}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Module 02 Extra: Explicit Survey Types + What Our Surveys Measure */}
                      {mod.id === 'public-opinion' && (
                        <div className="space-y-5 border-t border-[#E2E5EC] pt-6 sm:col-span-2">
                          <div>
                            <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#B8924A]">
                              <ClipboardList className="h-3.5 w-3.5" />
                              {lang === 'te' ? 'మేము నిర్వహించే సర్వే రకాలు' : 'Survey Types We Conduct'}
                            </p>
                            <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                              {SURVEY_TYPES_DATA.map((st) => (
                                <div
                                  key={st.id}
                                  className="rounded-lg border border-[#DCE1EA] bg-white px-3.5 py-2.5"
                                >
                                  <p className="text-[13px] font-bold text-[#0B1D3A]">
                                    {pick(st.label, lang)}
                                  </p>
                                  <p className="mt-0.5 text-[11.5px] leading-snug text-[#5D6675]">
                                    {pick(st.detail, lang)}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="rounded-xl border border-[#DCE1EA] bg-[#F7F6F3] p-5">
                            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0B1D3A]">
                              {lang === 'te' ? 'మా సర్వేలు ఏమి కొలుస్తాయి' : 'What Our Surveys Measure'}
                            </p>
                            <div className="mt-3 grid gap-2 sm:grid-cols-2">
                              {SURVEY_DIMENSIONS_DATA.map((dim) => (
                                <div
                                  key={dim.en}
                                  className="flex items-start gap-2 text-[13px] text-[#1C1F24]"
                                >
                                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B8924A]" />
                                  <span>{pick(dim, lang)}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Module 06 Extra: Campaign Design & Management + War-Room Cadence + 5 Divisions */}
                      {mod.id === 'war-room' && (
                        <div className="space-y-6 border-t border-[#E2E5EC] pt-6 sm:col-span-2">
                          <div>
                            <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#B8924A]">
                              <Target className="h-3.5 w-3.5" />
                              {lang === 'te'
                                ? 'ప్రచార రూపకల్పన & నిర్వహణ విభాగాలు'
                                : 'Campaign Design & Management Capabilities'}
                            </p>
                            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                              {CAMPAIGN_DESIGN_PILLARS.map((cap) => (
                                <div
                                  key={cap.id}
                                  className="rounded-lg border border-[#DCE1EA] bg-[#F7F6F3] p-3.5"
                                >
                                  <p className="text-[13px] font-bold text-[#0B1D3A]">
                                    {pick(cap.title, lang)}
                                  </p>
                                  <p className="mt-1 text-[12px] leading-snug text-[#5D6675]">
                                    {pick(cap.desc, lang)}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Daily / Weekly / Monthly Operations Cadence */}
                          <div className="rounded-xl border border-[#DFD0B2] bg-[#FAF7F0] p-5">
                            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0B1D3A]">
                              {lang === 'te'
                                ? 'వార్-రూమ్ కార్యకలాప క్యాలెండర్ (రోజువారీ / వారపు / నెలవారీ)'
                                : 'Election War-Room Cadence (Daily · Weekly · Monthly)'}
                            </p>
                            <div className="mt-3.5 grid gap-3 md:grid-cols-3">
                              {WAR_ROOM_CADENCE.map((tier) => (
                                <div
                                  key={tier.id}
                                  className="rounded-lg border border-[#DCE1EA] bg-white p-4"
                                >
                                  <span className="inline-block rounded-full bg-[#0B1D3A] px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wider text-[#E5CB92]">
                                    {pick(tier.frequency, lang)}
                                  </span>
                                  <p className="mt-2.5 text-[13.5px] font-bold text-[#0B1D3A]">
                                    {pick(tier.label, lang)}
                                  </p>
                                  <ul className="mt-2 space-y-1.5">
                                    {tier.items.map((it) => (
                                      <li
                                        key={it.en}
                                        className="flex items-start gap-1.5 text-[12px] leading-snug text-[#3C434F]"
                                      >
                                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B8924A]" />
                                        <span>{pick(it, lang)}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* 5 Command Centre Divisions */}
                          <div>
                            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B8924A]">
                              {lang === 'te'
                                ? '5 కమాండ్ సెంటర్ విభాగాలు'
                                : 'Five Command Centre Divisions'}
                            </p>
                            <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
                              {COMMAND_DIVISIONS.map((div) => (
                                <div
                                  key={div.code}
                                  className="rounded-lg border border-[#1F3B68] bg-[#0B1D3A] p-3 text-white"
                                >
                                  <span className="font-mono text-[10.5px] font-bold text-[#CFA962]">
                                    {div.code}
                                  </span>
                                  <p className="mt-1 text-[12.5px] font-bold leading-snug text-white">
                                    {pick(div.title, lang)}
                                  </p>
                                  <p className="mt-1 text-[11px] leading-snug text-white/75">
                                    {pick(div.role, lang)}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  </article>
                </SpotlightCard>
              </ScrollScaleFrame>
            );
          })}
        </div>
      </section>

      {/* 4 Engagement Modes Section */}
      <section
        id="engagement-modes"
        className="scroll-mt-32 border-t border-[#1F3B68] bg-[#0B1D3A] py-16 text-white lg:py-20"
      >
        <div className="rise-container">
          <div className="max-w-2xl">
            <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#CFA962]">
              {lang === 'te' ? 'ప్రారంభించడం సులభం' : 'Engagement Models'}
            </span>
            <h2 className="mt-2.5 text-[28px] font-bold tracking-[-0.02em] text-white sm:text-[34px]">
              {lang === 'te'
                ? 'మీ ఎన్నికల దశకు తగ్గ నాలుగు సేవా నమూనాలు'
                : 'Choose the right level of support'}
            </h2>
            <p className="mt-2.5 text-[14.5px] leading-relaxed text-white/78">
              {lang === 'te'
                ? 'ఒకే నియోజకవర్గ త్వరిత సమీక్షతో ప్రారంభించండి లేదా పూర్తి-చక్ర ఎన్నికల వార్ రూమ్‌ను ఏర్పాటు చేసుకోండి.'
                : 'Start small with a single-seat Diagnostic or scale seamlessly into full Election Cycle and daily Command Centre support.'}
            </p>
          </div>

          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ENGAGEMENT_MODES_DATA.map((mode) => (
              <div
                key={mode.id}
                className="flex flex-col justify-between rounded-2xl border border-[#CFA962]/30 bg-[#071326]/90 p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[13px] font-bold text-[#CFA962]">
                      {mode.code}
                    </span>
                    <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[10.5px] font-semibold text-[#E3CFA4]">
                      {pick(mode.cadence, lang)}
                    </span>
                  </div>
                  <h3 className="mt-4 text-[19px] font-bold text-white">
                    {pick(mode.title, lang)}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-[1.65] text-white/78">
                    {pick(mode.summary, lang)}
                  </p>
                  <p className="mt-4 border-t border-white/12 pt-3 text-[12px] text-[#E3CFA4]">
                    <span className="font-bold text-[#CFA962]">
                      {lang === 'te' ? 'సరైనది: ' : 'Best for: '}
                    </span>
                    {pick(mode.bestFor, lang)}
                  </p>
                </div>

                <Link
                  to={localePath(`/contact?mode=${mode.id}&scope=${mode.scopeParam}`)}
                  className="group mt-5 inline-flex items-center gap-1.5 text-[13px] font-bold text-[#CFA962] hover:text-white"
                >
                  <span>{lang === 'te' ? 'బ్రీఫింగ్ కోరండి' : 'Request briefing'}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
