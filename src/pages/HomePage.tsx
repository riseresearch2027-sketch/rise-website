import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BarChart3,
  CheckCircle2,
  Compass,
  Layers,
  Map as MapIcon,
  MessageSquareText,
  Radio,
  ShieldCheck,
  Target,
  UserCheck,
} from 'lucide-react';
import { VerificationFootnote, VerificationMark } from '../components/ExecutiveBadge';
import { VerificationPill } from '../components/VerificationPill';
import { RiseWatermark } from '../components/RiseLogo';
import {
  AnimatedMetric,
  ClipReveal,
  MaskReveal,
  ParallaxDepth,
  ScrollReveal,
  ScrollRuleDraw,
  ScrollScaleFrame,
  ScrollWatermarkDrift,
  ScrollWordReveal,
  SectionRule,
  SpotlightCard,
  StaggerGroup,
  StaggerItem,
} from '../components/MotionPrimitives';
import {
  AWARDS_GALLERY,
  ENGAGEMENT_MODES_DATA,
  FOUNDER_DATA,
  INTEGRATED_STRATEGY_EQUATION,
  KEY_METRICS,
  REGIONAL_FOOTPRINT,
  SERVICE_MODULES,
  WHO_WE_SERVE,
  pick,
} from '../data/blueprintData';
import { useLanguage } from '../context/LanguageContext';
import { SITE_FLAGS } from '../config/siteFlags';

const SERVICE_ICONS = [MapIcon, BarChart3, UserCheck, Compass, MessageSquareText, Radio];

export const HomePage: React.FC = () => {
  const { lang, localePath } = useLanguage();
  const featuredAwards = [AWARDS_GALLERY[0], AWARDS_GALLERY[2], AWARDS_GALLERY[3]];

  // Multi-plane continuous scroll choreography inside the Hero
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroCopyY = useTransform(heroProgress, [0, 1], [0, -34]);
  const heroCopyOpacity = useTransform(heroProgress, [0, 0.85], [1, 0.65]);
  const heroPortraitY = useTransform(heroProgress, [0, 1], [0, 22]);
  const heroPortraitScale = useTransform(heroProgress, [0, 1], [1, 1.025]);
  const heroGlowX = useTransform(heroProgress, [0, 1], [0, -45]);
  const heroGlowY = useTransform(heroProgress, [0, 1], [0, 52]);

  return (
    <div className="bg-white">
      {/* 1. HERO — High-Impact Political Survey & Election Strategy Showcase */}
      <section
        ref={heroRef}
        className="relative overflow-hidden border-b border-[#E2E6EE] bg-white text-[#0B1D3A]"
      >
        {/* Subtle warm ambient brand glow echoing official RISE Red/Amber logo */}
        <motion.div
          aria-hidden="true"
          style={{ x: heroGlowX, y: heroGlowY }}
          className="pointer-events-none absolute -top-36 right-[2%] h-[500px] w-[500px] rounded-full bg-[#F78F20]/11 blur-[120px] will-change-transform"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-[-8%] h-[380px] w-[380px] rounded-full bg-[#EE3A21]/[0.06] blur-[110px]"
        />
        {/* Clean survey-grid background texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.42]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(11,29,58,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(11,29,58,0.035) 1px, transparent 1px)',
            backgroundSize: '44px 44px',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_22%_40%,white_0%,rgba(255,255,255,0.88)_45%,transparent_82%)]"
        />

        <div className="rise-container relative pb-10 pt-10 sm:pb-12 sm:pt-14 lg:pb-12 lg:pt-14">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy Column — Bold Survey Authority */}
            <motion.div
              style={{ y: heroCopyY, opacity: heroCopyOpacity }}
              className="relative z-10 will-change-transform lg:col-span-6"
            >
              <ScrollReveal onMount y={10}>
                <div className="inline-flex items-center gap-2.5 rounded-full border border-[#F78F20]/35 bg-[#FFF8F1] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#B43B0E] shadow-xs">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#EE3A21] opacity-65" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#EE3A21]" />
                  </span>
                  <span>
                    {lang === 'te'
                      ? 'AP · TS · TN · KA · ఢిల్లీ · మహారాష్ట్ర'
                      : 'AP · TS · TN · KA · Delhi · Maharashtra'}
                  </span>
                </div>
              </ScrollReveal>

              <h1 className="mt-5 text-[38px] font-extrabold leading-[1.06] tracking-[-0.032em] text-[#0B1D3A] sm:text-[50px] xl:text-[56px]">
                <MaskReveal onMount delay={0.05}>
                  {lang === 'te' ? 'క్షేత్ర సర్వేలు.' : 'Ground Surveys.'}
                </MaskReveal>
                <MaskReveal
                  onMount
                  delay={0.12}
                  className="bg-gradient-to-r from-[#EE3A21] to-[#F78F20] bg-clip-text text-transparent"
                >
                  {lang === 'te' ? 'ఎన్నికల వ్యూహం.' : 'Election Strategy.'}
                </MaskReveal>
                <MaskReveal onMount delay={0.19}>
                  {lang === 'te' ? 'ఖచ్చితమైన నిర్ణయాలు.' : 'Clear Decisions.'}
                </MaskReveal>
              </h1>

              <ScrollReveal onMount delay={0.24} y={14}>
                <p className="mt-5 max-w-lg text-[16px] leading-[1.7] text-[#3C434F] sm:text-[17.5px]">
                  {lang === 'te'
                    ? 'రాజకీయ పార్టీలు, ఎమ్మెల్యేలు, ఎంపీలు మరియు అభ్యర్థుల కోసం IVRS & క్షేత్ర సర్వేలు, బూత్ స్థాయి విశ్లేషణ, పనితీరు నివేదికలు మరియు ఎన్నికల వార్-రూమ్ మద్దతు.'
                    : 'We help political parties, MLAs, MPs, and candidates understand voters through IVRS & ground surveys, booth-level research, and clear campaign planning.'}
                </p>
              </ScrollReveal>

              <ScrollReveal onMount delay={0.3} y={14}>
                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <Link
                    to={localePath('/contact')}
                    className="inline-flex items-center gap-2 rounded-[10px] bg-[#0B1D3A] px-6 py-3.5 text-[14.5px] font-bold text-white shadow-[0_14px_30px_-10px_rgba(11,29,58,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#142C52]"
                  >
                    <span>{lang === 'te' ? 'సంప్రదించండి' : 'Contact Us'}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#F78F20]" />
                  </Link>
                  <Link
                    to={localePath('/track-record')}
                    className="inline-flex items-center gap-2 rounded-[10px] border border-[#D5DBE6] bg-white px-6 py-3.5 text-[14.5px] font-semibold text-[#0B1D3A] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#EE3A21]/60 hover:bg-[#FFF9F6]"
                  >
                    <span>{lang === 'te' ? 'ఫలితాలు చూడండి' : 'View Track Record'}</span>
                    <ArrowRight className="h-4 w-4 text-[#EE3A21]" />
                  </Link>
                </div>
              </ScrollReveal>

              {/* Compact Philosophy Line from Dossier */}
              <ScrollReveal onMount delay={0.36} y={10}>
                <p className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12.5px] font-semibold text-[#5D6675]">
                  <span className="h-[2px] w-6 rounded-full bg-gradient-to-r from-[#EE3A21] to-[#F78F20]" />
                  <span>
                    {lang === 'te'
                      ? 'ప్రజలు ముందు · డేటా ముందు · క్షేత్ర వాస్తవం ముందు'
                      : 'People first · Data before assumptions · Ground reality first'}
                  </span>
                </p>
              </ScrollReveal>
            </motion.div>

            {/* Right Visual Column — Flagship Interactive Survey & Research Showcase Card */}
            <div className="relative lg:col-span-6">
              <motion.div
                style={{ y: heroPortraitY, scale: heroPortraitScale }}
                className="relative origin-center will-change-transform"
              >
                {/* Decorative corner brand frame echoing official RISE logo */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-3 -top-3 hidden h-28 w-28 rounded-3xl border-2 border-[#F78F20]/45 sm:block"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-3 -left-3 hidden h-24 w-24 rounded-3xl bg-gradient-to-tr from-[#EE3A21]/14 to-[#F78F20]/10 sm:block"
                />

                <ScrollReveal onMount delay={0.16} y={20}>
                  <div className="relative overflow-hidden rounded-3xl border border-[#DCE1EA] bg-white shadow-[0_32px_80px_-24px_rgba(11,29,58,0.22)]">
                    {/* Official brand top accent bar */}
                    <div className="h-[4px] w-full bg-gradient-to-r from-[#EE3A21] via-[#F78F20] to-[#0B1D3A]" />

                    {/* Top Header: Founder Identity + Verified Track Badge */}
                    <div className="flex items-center justify-between gap-4 border-b border-[#E8ECF2] bg-[#FAF9F7] px-5 py-4 sm:px-6">
                      <div className="flex items-center gap-3.5">
                        <div className="h-14 w-14 shrink-0 overflow-hidden rounded-2xl border-2 border-white bg-[#EAEAEA] shadow-md ring-1 ring-[#DCE1EA]">
                          <img
                            src={FOUNDER_DATA.portraitSquare}
                            alt={pick(FOUNDER_DATA.name, lang)}
                            className="h-full w-full object-cover object-top"
                            loading="eager"
                          />
                        </div>
                        <div>
                          <p className="text-[15.5px] font-bold leading-tight text-[#0B1D3A]">
                            {pick(FOUNDER_DATA.name, lang)}
                          </p>
                          <p className="mt-0.5 text-[12px] font-medium text-[#5D6675]">
                            {lang === 'te'
                              ? 'వ్యవస్థాపకులు & CMD · RISE గ్రూప్'
                              : 'Founder & CMD · RISE Group'}
                          </p>
                        </div>
                      </div>
                      <Link
                        to={localePath('/verification')}
                        className="hidden shrink-0 items-center gap-1.5 rounded-full border border-[#DFD0B2] bg-white px-3 py-1.5 text-[11px] font-bold text-[#0B1D3A] shadow-xs transition-colors hover:border-[#EE3A21] hover:text-[#EE3A21] sm:inline-flex"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#EE3A21]" />
                        <span>{lang === 'te' ? 'ప్రజా రికార్డు' : 'Public Record'}</span>
                      </Link>
                    </div>

                    {/* Visual Survey & Research Deliverables Board (Strictly PDF Dossier Items) */}
                    <div className="space-y-3 p-5 sm:p-6">
                      <div className="flex items-center justify-between">
                        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#5D6675]">
                          {lang === 'te'
                            ? 'మేము అందించే ప్రధాన పనులు'
                            : 'Core Survey & Research Stack'}
                        </p>
                        <span className="rounded-md bg-[#FFF4EC] px-2 py-0.5 text-[10.5px] font-bold text-[#C2410C]">
                          {lang === 'te' ? '5 స్థాయిల పరిశోధన' : 'State → Booth'}
                        </span>
                      </div>

                      {[
                        {
                          num: '01',
                          icon: BarChart3,
                          title: lang === 'te' ? 'IVRS & క్షేత్ర స్థాయి సర్వేలు' : 'IVRS & Ground Surveys',
                          sub: lang === 'te' ? 'ప్రజాభిప్రాయం & స్థానిక సమస్యల గుర్తింపు' : 'Opinion polls, issue mapping & sentiment tracking',
                          bar: 'w-[94%] from-[#EE3A21] to-[#F78F20]',
                          to: '/services#public-opinion',
                        },
                        {
                          num: '02',
                          icon: MapIcon,
                          title: lang === 'te' ? 'నియోజకవర్గ & బూత్ స్థాయి విశ్లేషణ' : 'Constituency & Booth Analysis',
                          sub: lang === 'te' ? 'గత ఎన్నికల సరళి, ఓటింగ్ శాతం & మెజారిటీలు' : 'Historical margins, turnout & mandal-wise research',
                          bar: 'w-[88%] from-[#0B1D3A] to-[#234A85]',
                          to: '/services#constituency-intelligence',
                        },
                        {
                          num: '03',
                          icon: UserCheck,
                          title: lang === 'te' ? 'ఎమ్మెల్యే / ఎంపీ పనితీరు నివేదికలు' : 'MLA / MP Performance Reports',
                          sub: lang === 'te' ? 'ప్రజల స్పందన, అందుబాటు & అభ్యర్థి అంచనా' : 'Voter feedback, leader image & seat strength',
                          bar: 'w-[82%] from-[#F78F20] to-[#B8924A]',
                          to: '/services#leadership-audits',
                        },
                        {
                          num: '04',
                          icon: Radio,
                          title: lang === 'te' ? 'ఎన్నికల వార్-రూమ్ & పర్యవేక్షణ' : 'Campaign War-Room Support',
                          sub: lang === 'te' ? 'రోజువారీ, వారపు & నెలవారీ అప్‌డేట్‌లు' : 'Daily, weekly & monthly tracking & field coordination',
                          bar: 'w-[90%] from-[#0B1D3A] to-[#EE3A21]',
                          to: '/services#war-room',
                        },
                      ].map((row) => {
                        const RowIcon = row.icon;
                        return (
                          <Link
                            key={row.num}
                            to={localePath(row.to)}
                            className="group block rounded-xl border border-[#E6E9F0] bg-white px-4 py-3 transition-all duration-150 hover:border-[#F78F20]/70 hover:bg-[#FFFCFA] hover:shadow-sm"
                          >
                            <div className="flex items-center justify-between gap-3">
                              <div className="flex items-center gap-3">
                                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F5F7FA] text-[#0B1D3A] transition-colors group-hover:bg-[#0B1D3A] group-hover:text-white">
                                  <RowIcon className="h-4.5 w-4.5" />
                                </span>
                                <div>
                                  <p className="text-[13.5px] font-bold leading-snug text-[#0B1D3A] group-hover:text-[#EE3A21]">
                                    {row.title}
                                  </p>
                                  <p className="text-[11.5px] text-[#5D6675]">{row.sub}</p>
                                </div>
                              </div>
                              <ArrowRight className="h-4 w-4 shrink-0 text-[#9AA4B5] transition-transform group-hover:translate-x-0.5 group-hover:text-[#EE3A21]" />
                            </div>
                            <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#EEF1F6]">
                              <motion.div
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: 1 }}
                                transition={{ duration: 0.9, delay: 0.25 + Number(row.num) * 0.1, ease: [0.22, 1, 0.36, 1] }}
                                className={`h-full origin-left rounded-full bg-gradient-to-r ${row.bar}`}
                                style={{ width: row.bar.split(' ')[0].replace('w-[', '').replace(']', '') }}
                              />
                            </div>
                          </Link>
                        );
                      })}
                    </div>

                    {/* Real Headline Track Record Strip — Anchored in Deep Navy */}
                    <div className="grid grid-cols-4 divide-x divide-white/12 bg-[#0B1D3A] px-2 py-4 text-center text-white">
                      <div>
                        <p className="text-[18px] font-extrabold leading-none text-[#F78F20] sm:text-[20px]">
                          62+
                        </p>
                        <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-white/70">
                          {lang === 'te' ? 'ఎమ్మెల్యేలు' : 'MLAs'}
                        </p>
                      </div>
                      <div>
                        <p className="text-[18px] font-extrabold leading-none text-white sm:text-[20px]">
                          8+
                        </p>
                        <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-white/70">
                          {lang === 'te' ? 'ఎంపీలు' : 'MPs'}
                        </p>
                      </div>
                      <div>
                        <p className="text-[18px] font-extrabold leading-none text-[#F78F20] sm:text-[20px]">
                          95,235
                        </p>
                        <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-white/70">
                          {lang === 'te' ? 'మెజారిటీ' : 'Top Margin'}
                        </p>
                      </div>
                      <div>
                        <p className="text-[18px] font-extrabold leading-none text-white sm:text-[20px]">
                          6
                        </p>
                        <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-white/70">
                          {lang === 'te' ? 'రాష్ట్రాలు' : 'States'}
                        </p>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              </motion.div>
            </div>
          </div>

          {/* Bottom Full-Width Executive Quick-Access Bar (like Axis / Gallup / YouGov) */}
          <ScrollReveal onMount delay={0.38} y={14}>
            <div className="mt-10 grid grid-cols-2 gap-3 border-t border-[#E6E9F0] pt-6 sm:grid-cols-4 lg:gap-4">
              {[
                {
                  label: lang === 'te' ? 'రాజకీయ సర్వేలు' : 'Political Surveys',
                  detail: lang === 'te' ? 'IVRS & క్షేత్ర స్థాయి' : 'IVRS & Ground Opinion',
                  to: '/services#public-opinion',
                },
                {
                  label: lang === 'te' ? 'నియోజకవర్గ నివేదికలు' : 'Constituency Reports',
                  detail: lang === 'te' ? 'మండల & బూత్ స్థాయి' : 'Mandal & Booth Level',
                  to: '/services#constituency-intelligence',
                },
                {
                  label: lang === 'te' ? 'ఎమ్మెల్యే / ఎంపీ నివేదికలు' : 'MLA / MP Reports',
                  detail: lang === 'te' ? 'పనితీరు & ఆమోదయోగ్యత' : 'Performance & Image',
                  to: '/services#leadership-audits',
                },
                {
                  label: lang === 'te' ? 'ట్రాక్ రికార్డ్ & కేసులు' : 'Track Record & Cases',
                  detail: lang === 'te' ? 'ధృవీకరించిన ఫలితాలు' : '2023–24 Results & GIS',
                  to: '/track-record',
                },
              ].map((item) => (
                <Link
                  key={item.label}
                  to={localePath(item.to)}
                  className="group flex items-center justify-between gap-2 rounded-xl border border-[#E2E6EE] bg-[#FAF9F7] px-4 py-3.5 transition-all hover:border-[#EE3A21]/55 hover:bg-white hover:shadow-sm"
                >
                  <div className="min-w-0">
                    <p className="truncate text-[13.5px] font-bold text-[#0B1D3A] group-hover:text-[#EE3A21]">
                      {item.label}
                    </p>
                    <p className="truncate text-[11.5px] text-[#5D6675]">{item.detail}</p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#9AA4B5] transition-colors group-hover:text-[#EE3A21]" />
                </Link>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 1B. WHO WE SERVE — Clear Entry Points for Parties, MLAs/MPs & Aspirants */}
      <section className="border-b border-[#DFD0B2] bg-[#F7F6F3] py-14 lg:py-16">
        <div className="rise-container">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5">
                <SectionRule />
                <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#B8924A]">
                  {lang === 'te' ? 'మేము ఎవరితో పనిచేస్తాము' : 'Who We Work With'}
                </span>
              </div>
              <h2 className="mt-3 text-[26px] font-bold tracking-[-0.02em] text-[#0B1D3A] sm:text-[32px]">
                <MaskReveal>
                  {lang === 'te'
                    ? 'రాజకీయ పార్టీలు, ఎమ్మెల్యేలు, ఎంపీలు & అభ్యర్థుల కోసం మా సేవలు'
                    : 'Clear support for political parties and leaders'}
                </MaskReveal>
              </h2>
            </div>
            <p className="max-w-sm text-[13.5px] leading-relaxed text-[#5D6675]">
              {lang === 'te'
                ? 'సర్వేలు, నియోజకవర్గ పరిశోధన మరియు ప్రచార ప్రణాళిక — మేము అందించే స్పష్టమైన పనులు.'
                : 'Simple, focused work—from surveys and research to campaign planning.'}
            </p>
          </div>

          <StaggerGroup className="mt-8 grid gap-5 md:grid-cols-3" stagger={0.08}>
            {WHO_WE_SERVE.map((card) => (
              <StaggerItem key={card.id}>
                <SpotlightCard className="h-full rounded-2xl border border-[#DCE1EA] bg-white p-6 rise-card-shadow rise-card-shadow-hover">
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <span className="inline-block rounded-full border border-[#DFD0B2] bg-[#F5EFE3] px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#8B6A2A]">
                        {pick(card.tag, lang)}
                      </span>
                      <h3 className="mt-4 text-[20px] font-bold text-[#0B1D3A]">
                        {pick(card.title, lang)}
                      </h3>
                      <p className="mt-2 text-[14px] leading-[1.65] text-[#5D6675]">
                        {pick(card.summary, lang)}
                      </p>
                      <ul className="mt-4 space-y-2 border-t border-[#ECEFF4] pt-4">
                        {card.points.map((pt) => (
                          <li
                            key={pt.en}
                            className="flex items-start gap-2 text-[13px] leading-snug text-[#1C1F24]"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B8924A]" />
                            <span>{pick(pt, lang)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      to={localePath(`/contact?role=${card.roleParam}&scope=${card.scopeParam}`)}
                      className="group mt-6 inline-flex items-center gap-1.5 border-t border-[#ECEFF4] pt-4 text-[13px] font-bold text-[#0B1D3A] transition-colors hover:text-[#B8924A]"
                    >
                      <span>{pick(card.cta, lang)}</span>
                      <ArrowRight className="h-4 w-4 text-[#B8924A] transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 2. WHO WE ARE — Word-Sweep Editorial Statement + Ambient Watermark */}
      <section className="relative overflow-hidden border-b border-[#E2E5EC] bg-white py-16 lg:py-24">
        <ScrollWatermarkDrift
          className="absolute -left-16 bottom-6 hidden opacity-[0.045] lg:block"
          rotateRange={[-12, 10]}
          yRange={[26, -26]}
        >
          <RiseWatermark className="h-64 w-64" stroke="#0B1D3A" strokeWidth={2} />
        </ScrollWatermarkDrift>

        <div className="rise-container relative">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2.5">
                <SectionRule />
                <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#B8924A]">
                  {lang === 'te' ? 'మేము ఎవరు' : 'Who We Are'}
                </span>
              </div>
              <h2 className="mt-4 text-[30px] font-bold leading-[1.18] tracking-[-0.02em] text-[#0B1D3A] sm:text-[38px]">
                <MaskReveal>
                  {lang === 'te'
                    ? 'ఊహాగానాలకు బదులు వాస్తవ క్షేత్రస్థాయి డేటా'
                    : 'Clear election strategy built on ground reality'}
                </MaskReveal>
              </h2>

              <ScrollRuleDraw className="my-5" tone="gold" />

              <ScrollReveal delay={0.08} y={18}>
                <p className="text-[16px] leading-[1.75] text-[#3C434F]">
                  {lang === 'te'
                    ? 'కేవలం ఎన్నికల ముందు ఒకేసారి చేసే సర్వేలపై ఆధారపడకుండా, RISE గత ఎన్నికల డేటా, క్షేత్రస్థాయి అభిప్రాయాలు, ప్రజా సమస్యలు మరియు నిరంతర పర్యవేక్షణతో నాయకులకు స్పష్టమైన నివేదికలను అందిస్తుంది.'
                    : 'Instead of relying only on one-time pre-election surveys, RISE combines election data, ground feedback, public-issue mapping, and regular monitoring to support better decisions.'}
                </p>
              </ScrollReveal>

              <StaggerGroup className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2" stagger={0.09}>
                <StaggerItem>
                  <SpotlightCard className="h-full rounded-xl border border-[#E2E5EC] bg-[#F7F6F3] p-4 transition-colors hover:border-[#D6C39E]">
                    <Layers className="h-5 w-5 text-[#B8924A]" />
                    <h3 className="mt-2.5 text-[14.5px] font-bold text-[#0B1D3A]">
                      {lang === 'te' ? 'నిరంతర నిఘా' : 'Continuous Intelligence'}
                    </h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-[#5D6675]">
                      {lang === 'te'
                        ? 'బేస్‌లైన్ నుండి పోలింగ్ రోజు వరకు లైవ్ ట్రాకింగ్.'
                        : 'Living voter & booth tracking through Election Day.'}
                    </p>
                  </SpotlightCard>
                </StaggerItem>
                <StaggerItem>
                  <SpotlightCard className="h-full rounded-xl border border-[#E2E5EC] bg-[#F7F6F3] p-4 transition-colors hover:border-[#D6C39E]">
                    <Target className="h-5 w-5 text-[#B8924A]" />
                    <h3 className="mt-2.5 text-[14.5px] font-bold text-[#0B1D3A]">
                      {lang === 'te' ? 'పక్షపాతరహిత నిబద్ధత' : 'Strict Neutrality'}
                    </h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-[#5D6675]">
                      {lang === 'te'
                        ? 'పార్టీలకు అతీతంగా స్వతంత్ర, గోప్యమైన సలహా.'
                        : 'Non-partisan research safeguarded by NDA protocols.'}
                    </p>
                  </SpotlightCard>
                </StaggerItem>
              </StaggerGroup>

              <ScrollReveal delay={0.14} y={14}>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    to={localePath('/about')}
                    className="inline-flex items-center gap-2 rounded-[7px] bg-[#0B1D3A] px-5 py-2.5 text-[13.5px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#142C52]"
                  >
                    <span>{lang === 'te' ? 'RISE గురించి తెలుసుకోండి' : 'About RISE'}</span>
                    <ArrowRight className="h-4 w-4 text-[#CFA962]" />
                  </Link>
                  <Link
                    to={localePath('/about#founder')}
                    className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0B1D3A] transition-colors hover:text-[#B8924A]"
                  >
                    <span>{lang === 'te' ? 'వ్యవస్థాపకుల ప్రొఫైల్' : 'Meet the Founder'}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </ScrollReveal>
            </div>

            {/* Right Quote & Word-Sweep Philosophy Card */}
            <div className="lg:col-span-6">
              <ScrollScaleFrame>
                <SpotlightCard
                  tone="dark"
                  className="rise-navy-grid rounded-2xl border border-[#1F3B68] bg-[#0B1D3A] p-8 text-white shadow-xl sm:p-10"
                >
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#CFA962]">
                    {lang === 'te' ? 'వ్యవస్థాపకుల తత్వం' : 'Founding Ethos'}
                  </p>
                  <ScrollWordReveal
                    text={`“${pick(FOUNDER_DATA.quote, lang)}”`}
                    className="mt-4 text-[22px] font-semibold leading-[1.45] text-white sm:text-[27px]"
                  />
                  <ScrollRuleDraw tone="light" className="my-6" />
                  <div className="flex items-center gap-4">
                    <img
                      src={FOUNDER_DATA.portraitSquare}
                      alt={pick(FOUNDER_DATA.name, lang)}
                      className="h-14 w-14 rounded-full border-2 border-[#CFA962] object-cover object-top"
                    />
                    <div>
                      <p className="text-[15px] font-bold text-white">
                        {pick(FOUNDER_DATA.name, lang)}
                      </p>
                      <p className="text-[12.5px] text-[#E3CFA4]">
                        {pick(FOUNDER_DATA.role, lang)}
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
              </ScrollScaleFrame>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FIVE KEY NUMBERS STRIP — Odometer Counting Metrics + Spotlight Cards */}
      <section className="border-b border-[#DFD0B2] bg-[#F7F6F3] py-14 lg:py-16">
        <div className="rise-container">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <SectionRule />
              <h2 className="text-[22px] font-bold tracking-tight text-[#0B1D3A] sm:text-[26px]">
                <MaskReveal>
                  {lang === 'te' ? 'ప్రభావవంతమైన గణాంకాలు' : 'Track Record at a Glance'}
                </MaskReveal>
              </h2>
            </div>
            <Link
              to={localePath('/track-record')}
              className="group inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0B1D3A] hover:text-[#B8924A]"
            >
              <span>{lang === 'te' ? 'పూర్తి ట్రాక్ రికార్డ్ చూడండి' : 'View full Track Record'}</span>
              <ArrowRight className="h-4 w-4 text-[#B8924A] transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <StaggerGroup className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5" stagger={0.07}>
            {KEY_METRICS.map((item) => (
              <StaggerItem key={item.id}>
                <SpotlightCard className="flex h-full flex-col justify-between rounded-xl border border-[#DCE1EA] bg-white p-5 rise-card-shadow rise-card-shadow-hover">
                  <div className="h-[2px] w-10 rounded-full bg-gradient-to-r from-[#B8924A] to-[#E5CB92]" />
                  <p className="mt-4 text-[32px] font-bold leading-none tracking-[-0.03em] text-[#0B1D3A] sm:text-[36px]">
                    <AnimatedMetric value={item.value} />
                    <VerificationMark active={item.needsVerification} />
                  </p>
                  <div className="mt-4">
                    <p className="text-[13.5px] font-bold text-[#1C1F24]">
                      {pick(item.label, lang)}
                    </p>
                    <p className="mt-1 text-[12px] leading-snug text-[#5D6675]">
                      {pick(item.sublabel, lang)}
                    </p>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <VerificationFootnote className="mt-5" />

          {/* 6-State Regional Footprint (AP, TS, KA core + TN, Delhi & Maharashtra advisory) */}
          <div className="mt-8">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <p className="text-[11.5px] font-bold uppercase tracking-[0.15em] text-[#B8924A]">
                {lang === 'te'
                  ? 'రాష్ట్రాల వారీ సేవలు (AP · TS · KA · TN · ఢిల్లీ · మహారాష్ట్ర)'
                  : 'Regional Footprint (AP · TS · KA · TN · Delhi · Maharashtra)'}
              </p>
              <span className="text-[12px] text-[#5D6675]">
                {lang === 'te'
                  ? '3 ప్రధాన ట్రాక్-రికార్డ్ రాష్ట్రాలు + తమిళనాడు, ఢిల్లీ & మహారాష్ట్ర విస్తరణ'
                  : '3 documented election states + TN, Delhi & Maharashtra coverage'}
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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

                    <h3 className="mt-3.5 text-[17.5px] font-bold text-[#0B1D3A]">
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

                  <Link
                    to={localePath(`/contact?scope=constituency-intelligence`)}
                    className="group mt-4 inline-flex items-center gap-1 border-t border-[#ECEFF4] pt-3 text-[12.5px] font-bold text-[#0B1D3A] hover:text-[#B8924A]"
                  >
                    <span>
                      {lang === 'te' ? `${item.code} గురించి సంప్రదించండి` : `Contact Us (${item.code})`}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#B8924A] transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Clean Public Verification Trust Strip */}
          <div className="mt-6 flex flex-col justify-between gap-3 rounded-xl border border-[#DFD0B2] bg-white px-5 py-3.5 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#0B1D3A]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#B8924A]" />
                {lang === 'te' ? 'పబ్లిక్ ఆధారాలు:' : 'Verified Public Records:'}
              </span>
              <VerificationPill
                compact
                tier="official"
                label="ECI 2024 AP Report"
                url="https://www.eci.gov.in/eci-backend/public/all_files/AE-2024-statistical-report-AP/8-Constituency-Data-Summery-Report.pdf"
              />
              <VerificationPill
                compact
                tier="press"
                label="Deccan Chronicle"
                url="https://www.deccanchronicle.com/news/politics/pawan-and-lokesh-in-top-10-majorities-jagan-in-20th-place-and-naidu-at-36th-slot-897877"
              />
              <VerificationPill
                compact
                tier="press"
                label="The Hans India"
                url="https://www.thehansindia.com/business/nivam-ayurvedic-wellness-centre-opened-in-gachibowli-941376"
              />
              <VerificationPill
                compact
                tier="press"
                label="HMTV · Srikakulam"
                url="https://www.hmtvlive.com/telugu-news/srikakulam/minister-atchannaidu-unveils-rise-global-campus-logo-in-ichchapuram-185828"
              />
            </div>
            <Link
              to={localePath('/verification')}
              className="group inline-flex shrink-0 items-center gap-1 text-[12.5px] font-bold text-[#0B1D3A] hover:text-[#B8924A]"
            >
              <span>{lang === 'te' ? 'ప్రజా రికార్డు' : 'Public Record'}</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#B8924A] transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. SIX INTEGRATED SERVICE CARDS — Choreographed Stagger + Gold Cursor Sheen */}
      <section className="relative overflow-hidden border-b border-[#E2E5EC] bg-white py-16 lg:py-24">
        <ScrollWatermarkDrift
          className="absolute -right-20 top-12 hidden opacity-[0.04] lg:block"
          rotateRange={[6, -12]}
          yRange={[-24, 30]}
        >
          <RiseWatermark className="h-72 w-72" stroke="#B8924A" strokeWidth={2} />
        </ScrollWatermarkDrift>

        <div className="rise-container relative">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5">
                <SectionRule />
                <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#B8924A]">
                  {lang === 'te' ? 'మా ప్రధాన సేవలు' : 'Core Areas of Work'}
                </span>
              </div>
              <h2 className="mt-3 text-[30px] font-bold tracking-[-0.02em] text-[#0B1D3A] sm:text-[36px]">
                <MaskReveal>
                  {lang === 'te'
                    ? 'మా ఆరు ముఖ్య సేవలు'
                    : 'Our six core services'}
                </MaskReveal>
              </h2>
            </div>

            <Link
              to={localePath('/services')}
              className="group inline-flex shrink-0 items-center gap-1.5 text-[14px] font-semibold text-[#0B1D3A] hover:text-[#B8924A]"
            >
              <span>{lang === 'te' ? 'అన్ని సేవలు వివరాలు' : 'Explore all six services'}</span>
              <ArrowRight className="h-4 w-4 text-[#B8924A] transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <ScrollRuleDraw className="mt-7" tone="gold" />

          <StaggerGroup className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3" stagger={0.075}>
            {SERVICE_MODULES.map((mod, idx) => {
              const Icon = SERVICE_ICONS[idx] ?? Layers;
              return (
                <StaggerItem key={mod.id}>
                  <SpotlightCard className="h-full overflow-hidden rounded-2xl border border-[#DCE1EA] bg-white rise-card-shadow rise-card-shadow-hover">
                    <Link
                      to={localePath(`/services#${mod.id}`)}
                      className="group flex h-full flex-col"
                    >
                      {/* Bespoke Executive Service Photography */}
                      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0B1D3A]">
                        <img
                          src={mod.image}
                          alt={pick(mod.title, lang)}
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          loading="lazy"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1D3A]/85 via-[#0B1D3A]/20 to-transparent"
                        />
                        <span className="absolute left-3.5 top-3.5 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#CFA962]/45 bg-[#0B1D3A]/85 text-[#E5CB92] backdrop-blur-xs transition-colors group-hover:bg-[#B8924A] group-hover:text-[#081428]">
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="absolute right-3.5 top-3.5 rounded-md border border-[#CFA962]/40 bg-[#071326]/85 px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#E5CB92] backdrop-blur-xs">
                          {mod.code}
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div>
                          <h3 className="text-[18px] font-bold leading-snug text-[#0B1D3A] transition-colors group-hover:text-[#142C52]">
                            {pick(mod.title, lang)}
                          </h3>
                          <p className="mt-2 text-[14px] leading-[1.65] text-[#5D6675]">
                            {pick(mod.shortDesc, lang)}
                          </p>
                        </div>
                        <div className="mt-5 inline-flex items-center gap-1.5 border-t border-[#E2E5EC] pt-4 text-[13px] font-semibold text-[#0B1D3A] group-hover:text-[#B8924A]">
                          <span>{lang === 'te' ? 'వివరాలు & డెలివరబుల్స్' : 'View deliverables'}</span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1.5" />
                        </div>
                      </div>
                    </Link>
                  </SpotlightCard>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* 4B. ENGAGEMENT MODES — Four Simple Ways to Start With RISE */}
      <section className="rise-navy-grid relative overflow-hidden border-b border-[#1F3B68] bg-[#0B1D3A] py-16 text-white lg:py-20">
        <div className="rise-container relative">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5">
                <span className="h-[2px] w-7 rounded-full bg-[#CFA962]" />
                <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#CFA962]">
                  {lang === 'te' ? 'పనిచేసే విధానాలు' : 'How to Engage RISE'}
                </span>
              </div>
              <h2 className="mt-3 text-[28px] font-bold tracking-[-0.02em] text-white sm:text-[36px]">
                <MaskReveal>
                  {lang === 'te'
                    ? 'మీ అవసరానికి తగ్గ నాలుగు సేవా నమూనాలు'
                    : 'Four clear ways to engage our team'}
                </MaskReveal>
              </h2>
            </div>
            <Link
              to={localePath('/services#engagement-modes')}
              className="group inline-flex shrink-0 items-center gap-1.5 text-[13.5px] font-semibold text-[#E5CB92] hover:text-white"
            >
              <span>{lang === 'te' ? 'సేవలతో పోల్చండి' : 'Compare with services'}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <StaggerGroup className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" stagger={0.07}>
            {ENGAGEMENT_MODES_DATA.map((mode) => (
              <StaggerItem key={mode.id}>
                <SpotlightCard
                  tone="dark"
                  className="h-full rounded-2xl border border-[#CFA962]/28 bg-[#071326]/85 p-6 transition-colors hover:border-[#CFA962]/65"
                >
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[13px] font-bold text-[#CFA962]">
                          {mode.code}
                        </span>
                        <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[10.5px] font-semibold text-[#E3CFA4]">
                          {pick(mode.cadence, lang)}
                        </span>
                      </div>
                      <h3 className="mt-4 text-[20px] font-bold text-white">
                        {pick(mode.title, lang)}
                      </h3>
                      <p className="mt-2.5 text-[13.5px] leading-[1.68] text-white/78">
                        {pick(mode.summary, lang)}
                      </p>
                      <p className="mt-4 border-t border-white/12 pt-3 text-[12px] leading-relaxed text-[#E3CFA4]">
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
                      <span>{lang === 'te' ? 'ఈ మోడ్ ఎంచుకోండి' : 'Discuss this mode'}</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerGroup>

          {/* Compact Integrated Strategy Formula Strip */}
          <div className="mt-8 rounded-xl border border-[#CFA962]/28 bg-[#08152B]/90 px-5 py-4">
            <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#CFA962]">
              {lang === 'te' ? 'సమగ్ర వ్యూహ సమీకరణం' : 'The RISE Integrated Strategy Formula'}
            </p>
            <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[12.5px] font-medium text-white/88">
              {INTEGRATED_STRATEGY_EQUATION.inputs.map((inp, idx) => (
                <React.Fragment key={inp.en}>
                  <span className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1">
                    {pick(inp, lang)}
                  </span>
                  {idx < INTEGRATED_STRATEGY_EQUATION.inputs.length - 1 && (
                    <span className="font-bold text-[#CFA962]">+</span>
                  )}
                </React.Fragment>
              ))}
              <span className="font-bold text-[#CFA962]">=</span>
              <span className="rounded-md border border-[#CFA962]/55 bg-[#B8924A]/20 px-3 py-1 font-bold text-[#F0D9A3]">
                {pick(INTEGRATED_STRATEGY_EQUATION.result, lang)}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. ACHIEVEMENTS & RECOGNITION PREVIEW — Shutter ClipReveal + Parallax Images */}
      <section className="border-b border-[#E2E5EC] bg-[#F7F6F3] py-16 lg:py-24">
        <div className="rise-container">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5">
                <SectionRule />
                <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#B8924A]">
                  {lang === 'te' ? 'పురస్కారాలు & గుర్తింపు' : 'Verified Recognition'}
                </span>
              </div>
              <h2 className="mt-3 text-[30px] font-bold tracking-[-0.02em] text-[#0B1D3A] sm:text-[36px]">
                <MaskReveal>
                  {lang === 'te'
                    ? 'జాతీయ & అంతర్జాతీయ గౌరవాలు'
                    : 'Recognised for electoral research excellence'}
                </MaskReveal>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                to={localePath('/track-record#case-studies')}
                className="group inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0B1D3A] hover:text-[#B8924A]"
              >
                <span>{lang === 'te' ? 'కేస్ స్టడీస్' : 'Case Studies'}</span>
                <ArrowRight className="h-4 w-4 text-[#B8924A] transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to={localePath('/media')}
                className="group inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0B1D3A] hover:text-[#B8924A]"
              >
                <span>{lang === 'te' ? 'అన్ని పురస్కారాలు & మీడియా' : 'All Awards & Media'}</span>
                <ArrowRight className="h-4 w-4 text-[#B8924A] transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <ScrollRuleDraw className="mt-7" tone="gold" />

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {featuredAwards.map((award, idx) => (
              <ClipReveal key={award.id} delay={idx * 0.1}>
                <SpotlightCard className="h-full rounded-2xl border border-[#DCE1EA] bg-white rise-card-shadow rise-card-shadow-hover">
                  <Link
                    to={localePath('/media')}
                    className="group flex h-full flex-col overflow-hidden"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0B1D3A]">
                      <ParallaxDepth offset={8} className="absolute inset-0 h-full w-full">
                        <img
                          src={award.image}
                          alt={pick(award.caption, lang)}
                          className={`h-full w-full transition-transform duration-700 ease-out group-hover:scale-105 ${
                            award.contain ? 'object-contain p-3' : 'object-cover object-top'
                          }`}
                          loading="lazy"
                        />
                      </ParallaxDepth>
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#B8924A]">
                          <Award className="h-3.5 w-3.5" />
                          {award.date}
                        </span>
                        <p className="mt-2 text-[15px] font-bold leading-snug text-[#0B1D3A]">
                          {pick(award.caption, lang)}
                        </p>
                        <p className="mt-2 text-[13px] leading-[1.6] text-[#5D6675]">
                          {pick(award.description, lang)}
                        </p>
                      </div>
                      <p className="mt-3 border-t border-[#ECEFF4] pt-2.5 text-[12px] font-medium text-[#5D6675]">
                        {pick(award.location, lang)}
                      </p>
                    </div>
                  </Link>
                </SpotlightCard>
              </ClipReveal>
            ))}
          </div>

          {!SITE_FLAGS.showUnverifiedMediaBadges && (
            <p className="mt-6 text-[12px] text-[#5D6675]">
              {lang === 'te'
                ? 'గమనిక: RISE అధికారిక పురస్కార వేడుకల ఫోటో ఆర్కైవ్ మాత్రమే ఇక్కడ ప్రదర్శించబడింది.'
                : 'Displaying RISE’s official ceremony and recognition archive.'}
            </p>
          )}
        </div>
      </section>

      {/* 6. FINAL CTA BAND — Architectural Scale Arrival */}
      <section className="rise-navy-grid relative overflow-hidden bg-[#0B1D3A] py-16 text-white lg:py-20">
        <ScrollWatermarkDrift
          className="absolute -right-12 -bottom-10 hidden opacity-[0.07] lg:block"
          rotateRange={[-6, 14]}
          yRange={[20, -24]}
        >
          <RiseWatermark className="h-64 w-64" stroke="#CFA962" strokeWidth={2.2} />
        </ScrollWatermarkDrift>

        <div className="rise-container relative">
          <ScrollScaleFrame>
            <SpotlightCard
              tone="dark"
              className="rounded-2xl border border-[#CFA962]/35 bg-[#071326]/88 p-8 shadow-2xl sm:p-12"
            >
              <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#CFA962]">
                    {lang === 'te' ? 'మమ్మల్ని సంప్రదించండి' : 'Get in Touch'}
                  </p>
                  <h2 className="mt-3 text-[28px] font-bold leading-tight tracking-[-0.02em] text-white sm:text-[36px]">
                    {lang === 'te'
                      ? 'మీ నియోజకవర్గ పరిశోధన లేదా ప్రచార ప్రణాళిక కోసం మాట్లాడండి'
                      : 'Let’s discuss your constituency or campaign needs'}
                  </h2>
                  <p className="mt-3 text-[15.5px] leading-relaxed text-white/75">
                    {lang === 'te'
                      ? 'అన్ని చర్చలు మరియు నివేదికలు పూర్తిగా గోప్యంగా ఉంచబడతాయి.'
                      : 'All discussions, reports, and constituency details are kept private and confidential.'}
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-3.5">
                  <Link
                    to={localePath('/contact')}
                    className="inline-flex items-center gap-2 rounded-[8px] bg-[#B8924A] px-6 py-3.5 text-[14px] font-bold text-[#081428] shadow-lg transition-all hover:-translate-y-0.5 hover:bg-[#CFA962]"
                  >
                    <span>
                      {lang === 'te' ? 'సంప్రదించండి' : 'Contact Us'}
                    </span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to={localePath('/services')}
                    className="inline-flex items-center gap-1.5 rounded-[8px] border border-white/25 px-5 py-3.5 text-[14px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-[#CFA962]"
                  >
                    <span>{lang === 'te' ? 'మా సేవలు' : 'Our Services'}</span>
                  </Link>
                </div>
              </div>
            </SpotlightCard>
          </ScrollScaleFrame>
        </div>
      </section>
    </div>
  );
};
