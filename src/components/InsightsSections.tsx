import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowRight, CheckCircle2, ExternalLink, Mail, Target, Users, X } from 'lucide-react';
import { DecisionProductMockup } from './DecisionProductMockups';
import { ClippingModal } from './ClippingModal';
import {
  MaskReveal,
  ScrollRuleDraw,
  SectionRule,
  SpotlightCard,
  StaggerGroup,
  StaggerItem,
} from './MotionPrimitives';
import {
  DECISION_PRODUCTS,
  PUBLISHED_SURVEYS_ARCHIVE,
  REPORT_CRITERIA_TABS,
  VERIFIED_PRESS,
  pick,
  type DecisionProductItem,
} from '../data/blueprintData';
import { SITE_CONFIG } from '../config/siteFlags';
import { useLanguage } from '../context/LanguageContext';

type SignupStatus = 'idle' | 'submitting' | 'success' | 'invalid' | 'error';

/** Reports and insights, shown at the end of the Services page. */
export const InsightsSections: React.FC = () => {
  const { lang, localePath } = useLanguage();
  const [pressIdx, setPressIdx] = useState<number | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<DecisionProductItem | null>(null);
  const [activeReportId, setActiveReportId] = useState<'mla' | 'mp' | 'constituency'>('mla');
  const [surveyStateFilter, setSurveyStateFilter] = useState<'ALL' | 'AP' | 'TS' | 'KA'>('ALL');
  const [surveyTypeFilter, setSurveyTypeFilter] = useState<'ALL' | 'Assembly' | 'Local Body' | 'Performance'>('ALL');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState(''); // honeypot
  const [signupStatus, setSignupStatus] = useState<SignupStatus>('idle');

  useEffect(() => {
    if (!selectedProduct) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProduct(null);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [selectedProduct]);

  const activeReport =
    REPORT_CRITERIA_TABS.find((t) => t.id === activeReportId) ?? REPORT_CRITERIA_TABS[0];

  const filteredSurveys = PUBLISHED_SURVEYS_ARCHIVE.filter(
    (item) =>
      (surveyStateFilter === 'ALL' || item.state === surveyStateFilter) &&
      (surveyTypeFilter === 'ALL' || item.category === surveyTypeFilter)
  );

  const handleBriefingSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSignupStatus('submitting');
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, website, lang }),
      });
      const contentType = res.headers.get('content-type') || '';
      const data = contentType.includes('application/json') ? await res.json() : null;

      if (res.ok && data?.ok) {
        setSignupStatus('success');
        setEmail('');
        return;
      }
      setSignupStatus(data?.code === 'invalid_email' ? 'invalid' : 'error');
    } catch {
      setSignupStatus('error');
    }
  };

  const signupMessage =
    signupStatus === 'success'
      ? lang === 'te'
        ? 'ధన్యవాదాలు — మీ నమోదు RISE కు చేరింది.'
        : 'Thank you. RISE has received your sign-up.'
      : signupStatus === 'invalid'
      ? lang === 'te'
        ? 'దయచేసి సరైన ఇమెయిల్ చిరునామా ఇవ్వండి.'
        : 'Please enter a valid email address.'
      : signupStatus === 'error'
      ? lang === 'te'
        ? `మీ నమోదు పూర్తి కాలేదు. దయచేసి మళ్లీ ప్రయత్నించండి లేదా ${SITE_CONFIG.contact.emailDisplay} కు ఇమెయిల్ చేయండి.`
        : `Your sign-up was not saved. Please try again or email ${SITE_CONFIG.contact.emailDisplay}.`
      : null;

  return (
    <div id="insights" className="scroll-mt-28 border-t border-[#E2E5EC] bg-white">
      {/* Five Decision Products */}
      <section className="border-b border-[#E2E5EC] py-16 lg:py-24">
        <div className="rise-container">
          <div className="flex items-center gap-2.5">
            <SectionRule />
            <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#B8924A]">
              {lang === 'te' ? 'క్లయింట్ డెలివరబుల్ ఫార్మాట్లు' : 'Deliverable Architecture'}
            </span>
          </div>
          <h2 className="mt-3 text-[28px] font-bold tracking-tight text-[#0B1D3A] sm:text-[36px]">
            <MaskReveal>
              {lang === 'te'
                ? 'మా నివేదికలు & ఫార్మాట్లు'
                : 'Our Reports & Formats'}
            </MaskReveal>
          </h2>

          <ScrollRuleDraw className="mt-6" tone="gold" />

          <StaggerGroup className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3" stagger={0.07}>
            {DECISION_PRODUCTS.map((prod) => (
              <StaggerItem key={prod.id}>
                <SpotlightCard className="h-full rounded-2xl border border-[#DCE1EA] bg-white p-5 rise-card-shadow rise-card-shadow-hover">
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(prod)}
                        className="group block w-full cursor-pointer text-left"
                      >
                        <DecisionProductMockup type={prod.visualType} />
                        <div className="mt-5 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider">
                          <span className="font-mono text-[#B8924A]">{prod.code}</span>
                          <span className="rounded-full bg-[#F5EFE3] px-2.5 py-0.5 text-[#0B1D3A]">
                            {pick(prod.cadence, lang)}
                          </span>
                        </div>
                        <h3 className="mt-2.5 text-[18px] font-bold leading-snug text-[#0B1D3A] transition-colors group-hover:text-[#B8924A]">
                          {pick(prod.title, lang)}
                        </h3>
                        <p className="mt-2 text-[14px] leading-[1.65] text-[#5D6675]">
                          {pick(prod.desc, lang)}
                        </p>
                        <ul className="mt-3.5 space-y-1.5 border-t border-[#ECEFF4] pt-3">
                          {prod.includes.slice(0, 3).map((inc) => (
                            <li
                              key={inc.en}
                              className="flex items-start gap-1.5 text-[12px] leading-snug text-[#1C1F24]"
                            >
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B8924A]" />
                              <span>{pick(inc, lang)}</span>
                            </li>
                          ))}
                        </ul>
                      </button>
                    </div>
                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#ECEFF4] pt-3.5">
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(prod)}
                        className="inline-flex cursor-pointer items-center gap-1 text-[13px] font-bold text-[#0B1D3A] hover:text-[#B8924A]"
                      >
                        <span>{lang === 'te' ? 'పూర్తి వివరాలు' : 'View full details'}</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#B8924A]" />
                      </button>
                      <Link
                        to={localePath(`/contact?scope=${prod.scopeParam}`)}
                        className="text-[12px] font-semibold text-[#8B6A2A] hover:text-[#0B1D3A]"
                      >
                        {lang === 'te' ? 'నమూనా కోరండి' : 'Request sample'}
                      </Link>
                    </div>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            ))}

            {/* Executive Briefings Signup Card */}
            <StaggerItem>
              <SpotlightCard tone="dark" className="rise-navy-grid flex h-full flex-col justify-between rounded-2xl border border-[#1F3B68] bg-[#0B1D3A] p-6 text-white">
              <div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#CFA962]/20 text-[#E5CB92]">
                  <Mail className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-[20px] font-bold">
                  {lang === 'te' ? 'ఎగ్జిక్యూటివ్ బ్రీఫింగ్స్' : 'Executive Briefings'}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-white/75">
                  {lang === 'te'
                    ? 'RISE ప్రచురించే పబ్లిక్ ఎన్నికల విశ్లేషణలు మరియు పరిశోధనా నోట్లను పొందండి.'
                    : 'Register interest for periodic public research notes and methodology updates.'}
                </p>
              </div>

              <form onSubmit={handleBriefingSignup} className="mt-6 space-y-3">
                {/* Honeypot field hidden from human visitors */}
                <div className="hidden" aria-hidden="true">
                  <input
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={lang === 'te' ? 'మీ అధికారిక ఇమెయిల్' : 'name@organisation.org'}
                  aria-label="Email address for Executive Briefings"
                  className="w-full rounded-lg border border-white/20 bg-white/10 px-4 py-2.5 text-[13.5px] text-white placeholder:text-white/50 focus:border-[#CFA962] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={signupStatus === 'submitting'}
                  className="w-full cursor-pointer rounded-lg bg-[#B8924A] px-4 py-2.5 text-[13.5px] font-bold text-[#081428] transition-colors hover:bg-[#CFA962] disabled:opacity-65"
                >
                  {signupStatus === 'submitting'
                    ? lang === 'te'
                      ? 'పంపబడుతోంది...'
                      : 'Submitting...'
                    : lang === 'te'
                    ? 'అప్‌డేట్లకు నమోదు చేసుకోండి'
                    : 'Register Interest'}
                </button>

                {signupMessage && (
                  <p
                    role="status"
                    className="flex items-start gap-2 rounded-lg border border-[#CFA962]/30 bg-[#071326]/80 p-3 text-[12px] leading-snug text-[#E5CB92]"
                  >
                    {signupStatus === 'success' ? (
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    )}
                    <span>{signupMessage}</span>
                  </p>
                )}
              </form>
              </SpotlightCard>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </section>

      {/* What Goes Into Every Leadership Report (MLA / MP / Constituency Tabs) */}
      <section
        id="report-criteria"
        className="scroll-mt-28 border-b border-[#1F3B68] bg-[#0B1D3A] py-16 text-white lg:py-20"
      >
        <div className="rise-container">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#CFA962]">
                {lang === 'te' ? 'నివేదిక మూల్యాంకన ప్రమాణాలు' : 'See · Understand · Act'}
              </span>
              <h2 className="mt-2.5 text-[28px] font-bold tracking-tight text-white sm:text-[34px]">
                <MaskReveal>
                  {lang === 'te'
                    ? 'ప్రతి నాయకత్వ నివేదికలో ఏ అంశాలు ఉంటాయి?'
                    : 'Inside our MLA, MP & Constituency reports'}
                </MaskReveal>
              </h2>
              <p className="mt-2 text-[14.5px] leading-relaxed text-white/76">
                {lang === 'te'
                  ? 'ముందే చూడండి, లోతుగా అర్థం చేసుకోండి, సరైన సమయానికి స్పందించండి — ప్రతి నివేదిక 6 స్పష్టమైన ప్రమాణాలతో రూపొందించబడుతుంది.'
                  : 'See earlier. Understand deeper. Act before the moment. Switch tabs to inspect the exact six criteria inside each flagship report.'}
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist">
              {REPORT_CRITERIA_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeReportId === tab.id}
                  onClick={() => setActiveReportId(tab.id)}
                  className={`cursor-pointer rounded-full border px-4 py-2 text-[12.5px] font-bold transition-colors ${
                    activeReportId === tab.id
                      ? 'border-[#CFA962] bg-[#B8924A] text-[#081428]'
                      : 'border-white/20 bg-white/5 text-white/85 hover:border-[#CFA962]/60'
                  }`}
                >
                  {pick(tab.tabLabel, lang)}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-[#CFA962]/30 bg-[#071326]/90 p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-3 border-b border-white/12 pb-5 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-[21px] font-bold text-white">
                  {pick(activeReport.title, lang)}
                </h3>
                <p className="mt-1 text-[13.5px] text-white/75">
                  {pick(activeReport.subtitle, lang)}
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center rounded-full border border-[#CFA962]/45 bg-[#CFA962]/15 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#E5CB92]">
                {pick(activeReport.cadence, lang)}
              </span>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {activeReport.criteria.map((c, idx) => (
                <div
                  key={c.title.en}
                  className="rounded-xl border border-white/12 bg-white/[0.04] p-4"
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#CFA962]" />
                    <span className="font-mono text-[11px] font-bold text-[#CFA962]">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="mt-2.5 text-[15px] font-bold text-white">
                    {pick(c.title, lang)}
                  </p>
                  <p className="mt-1 text-[13px] leading-relaxed text-white/72">
                    {pick(c.desc, lang)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Filterable Surveys & Predictions Archive */}
      <section
        id="survey-archive"
        className="scroll-mt-28 border-b border-[#E2E5EC] bg-white py-16 lg:py-20"
      >
        <div className="rise-container">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <div className="flex items-center gap-2.5">
                <SectionRule />
                <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#B8924A]">
                  {lang === 'te' ? 'సర్వేలు & అంచనాల ఆర్కైవ్' : 'Survey Track Record'}
                </span>
              </div>
              <h2 className="mt-3 text-[26px] font-bold tracking-tight text-[#0B1D3A] sm:text-[32px]">
                {lang === 'te'
                  ? 'ప్రచురించబడిన సర్వేలు & ఎన్నికల అధ్యయనాలు'
                  : 'Filterable Surveys & Election Studies'}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(['ALL', 'AP', 'TS', 'KA'] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setSurveyStateFilter(st)}
                  className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-[12px] font-bold transition-colors ${
                    surveyStateFilter === st
                      ? 'border-[#0B1D3A] bg-[#0B1D3A] text-white'
                      : 'border-[#DCE1EA] bg-[#F7F6F3] text-[#3C434F] hover:border-[#B8924A]'
                  }`}
                >
                  {st === 'ALL' ? (lang === 'te' ? 'అన్ని రాష్ట్రాలు' : 'All States') : st}
                </button>
              ))}
              <span className="mx-1 hidden h-5 w-px bg-[#DCE1EA] sm:inline-block" />
              {(['ALL', 'Assembly', 'Local Body', 'Performance'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSurveyTypeFilter(cat)}
                  className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-[12px] font-semibold transition-colors ${
                    surveyTypeFilter === cat
                      ? 'border-[#B8924A] bg-[#B8924A] text-[#081428]'
                      : 'border-[#DCE1EA] bg-white text-[#3C434F] hover:border-[#B8924A]'
                  }`}
                >
                  {cat === 'ALL' ? (lang === 'te' ? 'అన్ని రకాలు' : 'All Types') : cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredSurveys.map((item) => (
              <div
                key={item.id}
                className="flex h-full flex-col justify-between rounded-2xl border border-[#DCE1EA] bg-[#F7F6F3] p-5 rise-card-shadow"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-[#0B1D3A] px-2 py-0.5 font-mono text-[11px] font-bold text-[#CFA962]">
                      {item.year}
                    </span>
                    <span className="rounded-full border border-[#DFD0B2] bg-[#FAF7F0] px-2.5 py-0.5 text-[11px] font-bold text-[#0B1D3A]">
                      {item.state}
                    </span>
                    <span className="text-[11px] font-semibold text-[#5D6675]">
                      {item.category}
                    </span>
                  </div>
                  <h3 className="mt-3 text-[16.5px] font-bold leading-snug text-[#0B1D3A]">
                    {pick(item.title, lang)}
                  </h3>
                  <p className="mt-1.5 text-[12.5px] font-bold text-[#B8924A]">
                    {pick(item.outcome, lang)}
                  </p>
                  <p className="mt-2 text-[13.5px] leading-[1.6] text-[#3C434F]">
                    {pick(item.summary, lang)}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#E2E5EC] pt-3">
                  {item.sourceUrl ? (
                    <a
                      href={item.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[12.5px] font-bold text-[#0B1D3A] hover:text-[#B8924A]"
                    >
                      <span>{item.sourceLabel}</span>
                      <ExternalLink className="h-3.5 w-3.5 text-[#B8924A]" />
                    </a>
                  ) : (
                    <Link
                      to={localePath('/contact?scope=evidence-pack')}
                      className="inline-flex items-center gap-1 text-[12.5px] font-bold text-[#0B1D3A] hover:text-[#B8924A]"
                    >
                      <span>{lang === 'te' ? 'సారాంశం కోరండి' : 'Request dossier summary'}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#B8924A]" />
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>

          {filteredSurveys.length === 0 && (
            <p className="mt-6 rounded-xl border border-[#DCE1EA] bg-[#F7F6F3] p-6 text-center text-[14px] text-[#5D6675]">
              {lang === 'te'
                ? 'ఎంచుకున్న ఫిల్టర్లకు సర్వేలు లేవు — అన్నింటినీ చూడటానికి రీసెట్ చేయండి.'
                : 'No published entries match both filters yet. Select "All States" or "All Types" to view the full archive.'}
            </p>
          )}
        </div>
      </section>

      {/* Verified Press & Published Research Highlights */}
      <section className="bg-[#F7F6F3] py-16 lg:py-20">
        <div className="rise-container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2.5">
                <SectionRule />
                <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#B8924A]">
                  {lang === 'te' ? 'ప్రచురించిన నివేదికలు & కథనాలు' : 'Verified Published Coverage'}
                </span>
              </div>
              <h2 className="mt-3 text-[26px] font-bold text-[#0B1D3A]">
                {lang === 'te' ? 'ధృవీకరించిన మీడియా ప్రస్తావనలు' : 'Public Features & Survey Coverage'}
              </h2>
            </div>
            <Link
              to={localePath('/media')}
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0B1D3A] hover:text-[#B8924A]"
            >
              <span>{lang === 'te' ? 'మీడియా & పురస్కారాలు' : 'View Media Archive'}</span>
              <ArrowRight className="h-4 w-4 text-[#B8924A]" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {VERIFIED_PRESS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setPressIdx(idx)}
                className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#DCE1EA] bg-white text-left rise-card-shadow rise-card-shadow-hover"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#0B1D3A]">
                  <img
                    src={item.image}
                    alt={pick(item.title, lang)}
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#B8924A]">
                      {item.outlet} · {lang === 'te' ? item.dateTe : item.date}
                    </p>
                    <h3 className="mt-1.5 text-[14.5px] font-bold leading-snug text-[#0B1D3A]">
                      {pick(item.title, lang)}
                    </h3>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-[12px] font-semibold text-[#0B1D3A] group-hover:text-[#B8924A]">
                    <span>{lang === 'te' ? 'సారాంశం చూడండి' : 'Inspect clipping'}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <ClippingModal
        clippings={VERIFIED_PRESS}
        activeIndex={pressIdx}
        onChangeIndex={setPressIdx}
      />

      {/* Rich Executive Decision Product Detail Modal */}
      {selectedProduct &&
        createPortal(
          <div
            data-lenis-prevent
            className="fixed inset-0 z-[1200] flex items-center justify-center overflow-y-auto bg-[#071326]/88 p-4 backdrop-blur-sm sm:p-6"
            onClick={() => setSelectedProduct(null)}
            role="dialog"
            aria-modal="true"
            aria-label={pick(selectedProduct.title, lang)}
          >
            <div
              className="relative my-auto flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#CFA962]/45 bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="rise-navy-grid flex shrink-0 items-start justify-between gap-4 border-b border-[#CFA962]/30 bg-[#0B1D3A] px-6 py-5 text-white">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded bg-[#CFA962]/20 px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#E5CB92]">
                      {selectedProduct.code}
                    </span>
                    <span className="rounded-full border border-white/20 bg-white/5 px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wider text-white/85">
                      {pick(selectedProduct.cadence, lang)}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-[21px] font-bold leading-snug text-white sm:text-[22px]">
                    {pick(selectedProduct.title, lang)}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProduct(null)}
                  aria-label="Close"
                  className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/10 text-white hover:border-[#CFA962] hover:bg-[#B8924A] hover:text-[#081428]"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>

              <div className="flex-1 space-y-4 overflow-y-auto p-6">
                <div className="grid gap-5 md:grid-cols-12 md:items-center">
                  <div className="md:col-span-5">
                    <DecisionProductMockup type={selectedProduct.visualType} />
                  </div>
                  <div className="md:col-span-7">
                    <p className="text-[14px] leading-[1.68] text-[#3C434F]">
                      {pick(selectedProduct.desc, lang)}
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-[#DCE1EA] bg-[#F7F6F3] p-4">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B8924A]">
                    {lang === 'te' ? 'ఈ నివేదికలో ఉండే అంశాలు' : 'What Is Included'}
                  </p>
                  <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
                    {selectedProduct.includes.map((inc) => (
                      <li
                        key={inc.en}
                        className="flex items-start gap-2 text-[13px] font-medium text-[#0B1D3A]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B8924A]" />
                        <span>{pick(inc, lang)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#E2E5EC] bg-white p-4">
                    <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#8B6A2A]">
                      <Users className="h-3.5 w-3.5" />
                      {lang === 'te' ? 'ఎవరు ఉపయోగిస్తారు' : 'Who Uses This'}
                    </p>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-[#3C434F]">
                      {pick(selectedProduct.whoUses, lang)}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#DFD0B2] bg-[#FAF7F0] p-4">
                    <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#0B1D3A]">
                      <Target className="h-3.5 w-3.5 text-[#B8924A]" />
                      {lang === 'te' ? 'దీన్ని ఎలా ఉపయోగించాలి' : 'How to Apply It'}
                    </p>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-[#3C434F]">
                      {pick(selectedProduct.howToApply, lang)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-[#E2E5EC] bg-[#FAF9F6] px-6 py-4">
                <Link
                  to={localePath(`/contact?scope=${selectedProduct.scopeParam}`)}
                  onClick={() => setSelectedProduct(null)}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0B1D3A] px-5 py-2.5 text-[13.5px] font-bold text-white hover:bg-[#142C52]"
                >
                  <span>
                    {lang === 'te'
                      ? 'ఈ నమూనా నివేదిక / బ్రీఫింగ్ కోరండి'
                      : 'Request Redacted Sample & Briefing'}
                  </span>
                  <ArrowRight className="h-4 w-4 text-[#CFA962]" />
                </Link>
                <button
                  type="button"
                  onClick={() => setSelectedProduct(null)}
                  className="cursor-pointer text-[13px] font-semibold text-[#5D6675] hover:text-[#0B1D3A]"
                >
                  {lang === 'te' ? 'మూసివేయి' : 'Close'}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};
