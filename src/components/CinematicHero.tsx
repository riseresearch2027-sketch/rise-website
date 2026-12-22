import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { TeluguStatesMap } from './TeluguStatesMap';

const ASSET = '/RISE_Hero_Asset_Pack';

const MAP_MODES: Array<{ id: string; mode: 'both' | 'ap' | 'ts'; label: string }> = [
  { id: 'both', mode: 'both', label: 'AP & Telangana' },
  { id: 'ap', mode: 'ap', label: 'Andhra Pradesh' },
  { id: 'ts', mode: 'ts', label: 'Telangana' },
];

const STATS = [
  {
    icon: `${ASSET}/08_icon_people.svg`,
    value: '62+',
    labelEn: 'MLAs Supported',
    labelTe: 'మద్దతు ఇచ్చిన ఎమ్మెల్యేలు',
  },
  {
    icon: `${ASSET}/09_icon_landmark.svg`,
    value: '8+',
    labelEn: 'MPs Supported',
    labelTe: 'మద్దతు ఇచ్చిన ఎంపీలు',
  },
  {
    icon: `${ASSET}/10_icon_target.svg`,
    value: '90%',
    labelEn: 'AP 2024 Survey Accuracy',
    labelTe: 'AP 2024 సర్వే ఖచ్చితత్వం',
  },
  {
    icon: `${ASSET}/11_icon_chart.svg`,
    value: '100%',
    labelEn: 'TS 2023 Prediction',
    labelTe: 'TS 2023 అంచనా',
  },
  {
    icon: `${ASSET}/12_icon_trophy.svg`,
    value: '95,235',
    labelEn: 'Gajuwaka 2024 – Highest MLA Margin in AP',
    labelTe: 'గాజువాక 2024 – ఏపీ అత్యధిక మెజారిటీ',
  },
];

const PRESENCE_STATES = [
  { en: 'Andhra Pradesh', te: 'ఆంధ్రప్రదేశ్' },
  { en: 'Telangana', te: 'తెలంగాణ' },
  { en: 'Tamil Nadu', te: 'తమిళనాడు' },
  { en: 'Karnataka', te: 'కర్ణాటక' },
  { en: 'Delhi', te: 'ఢిల్లీ' },
  { en: 'Maharashtra', te: 'మహారాష్ట్ర' },
];

export const CinematicHero: React.FC = () => {
  const { lang, localePath } = useLanguage();
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || reduced) return;
    const t = window.setInterval(() => {
      setIndex((cur) => (cur + 1) % MAP_MODES.length);
    }, 3800);
    return () => window.clearInterval(t);
  }, [paused, reduced]);

  const activeMap = MAP_MODES[index];

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative isolate overflow-clip bg-[#0A0C10] text-white"
      style={{
        backgroundImage:
          'radial-gradient(ellipse 60% 70% at 68% 42%, rgba(243,107,19,0.28) 0%, rgba(180,68,8,0.12) 42%, rgba(10,12,16,0) 75%), linear-gradient(108deg, #080A0D 0%, #111318 46%, #1D140E 78%, #100E0C 100%)',
      }}
    >
      {/* Subtle data-dot texture in upper-right corner (hidden on mobile) */}
      <img
        src={`${ASSET}/05_data_dot_texture.svg`}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 z-0 hidden h-[420px] w-[520px] object-cover opacity-[0.22] lg:block"
      />

      {/* Ambient radial orange halo behind portrait */}
      <img
        src={`${ASSET}/04_orange_halo.svg`}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-[4%] z-0 h-[560px] w-[560px] max-w-[85vw] opacity-90 sm:h-[680px] sm:w-[680px] lg:right-[6%] lg:h-[780px] lg:w-[780px]"
      />

      {/* Solid warm burnt-orange semicircle backdrop behind Dr. Praveen's shoulders (matches mockup) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[6%] right-[12%] z-0 hidden h-[420px] w-[420px] rounded-full bg-gradient-to-br from-[#F36B13]/92 via-[#D85408]/80 to-[#6A2804]/40 blur-[0.5px] lg:block xl:right-[16%] xl:h-[460px] xl:w-[460px]"
      />

      {/* Soft warm crowd/stage glow along bottom-right horizon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-56 bg-[radial-gradient(ellipse_75%_90%_at_72%_100%,rgba(243,107,19,0.22)_0%,rgba(120,48,8,0.1)_48%,transparent_80%)]"
      />

      {/* Crisp Separated AP & Telangana Map with Glowing Research Dots (always bright) */}
      <TeluguStatesMap mode={activeMap.mode} lang={lang} />

      {/* Main Hero Container */}
      <div className="rise-container relative z-[3] flex flex-col pt-6 sm:pt-10 lg:pt-12">
        {/* ========== MOBILE LAYOUT (< lg): Exact Client Wireframe — RISE / Quote | Compact Photo ========== */}
        <div className="flex flex-col lg:hidden">
          {/* 1. Top RISE label */}
          <div className="flex items-center gap-2.5">
            <img
              src={`${ASSET}/07_orange_divider.svg`}
              alt=""
              aria-hidden="true"
              className="h-[3px] w-6 shrink-0"
            />
            <span className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-white/90 sm:text-[12px]">
              {lang === 'te'
                ? 'RISE – భారత రాజకీయ పరిశోధన & విశ్లేషణ'
                : 'RISE – Indian Political Research & Analysis'}
            </span>
          </div>

          {/* 2. Side-by-Side Row: Quote (Left) | Compact Photo (Right) */}
          <div className="mt-4 grid grid-cols-12 items-end gap-3 sm:gap-6">
            <div className="col-span-7 pb-2 sm:col-span-7 sm:pb-4">
              <h1 className="text-[22px] font-extrabold leading-[1.12] tracking-[-0.025em] text-white sm:text-[36px]">
                <span className="block">
                  {lang === 'te' ? 'నాయకత్వానికి దృష్టి అవసరం.' : 'Leadership Needs Vision.'}
                </span>
                <span className="mt-1 inline-block">
                  <span className="block italic text-[#FF7A1A]">
                    {lang === 'te' ? 'విజయానికి వ్యూహం అవసరం.' : 'Winning Needs Strategy.'}
                  </span>
                  <img
                    src={`${ASSET}/06_orange_swoosh.svg`}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none -mt-1 block h-auto w-[128px] opacity-95 sm:w-[190px]"
                  />
                </span>
              </h1>
              <p className="mt-2.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#FFA452] sm:text-[12px]">
                {lang === 'te' ? 'RISE వ్యూహం' : 'RISE Strategy'}
              </p>
              <p className="mt-0.5 text-[12px] font-medium leading-[1.48] text-white/82 sm:text-[15px]">
                {lang === 'te'
                  ? 'ప్రజాభిప్రాయాన్ని వ్యూహాత్మక నాయకత్వంగా మార్చడం.'
                  : 'Turning Public Sentiment into Strategic Leadership.'}
              </p>
            </div>

            {/* Compact right-side cutout portrait (NOT full-width big photo) */}
            <div className="relative col-span-5 flex items-end justify-end sm:col-span-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-1 right-0 h-[126px] w-[126px] rounded-full bg-gradient-to-br from-[#F36B13]/85 via-[#C44B07]/60 to-transparent blur-[1px] sm:h-[200px] sm:w-[200px]"
              />
              <img
                src={`${ASSET}/Person_image.png`}
                alt="Dr. Praveen Pullata — Chairman & Managing Director, RISE Group"
                loading="eager"
                className="relative z-[2] w-full max-w-[148px] select-none object-contain object-bottom drop-shadow-[0_14px_26px_rgba(0,0,0,0.65)] sm:max-w-[230px]"
              />
            </div>
          </div>

          {/* 3. Sleek Founder Details + Quote bar directly below */}
          <div className="relative z-[4] -mt-px rounded-xl border border-[#FF6A00]/40 bg-[#121010]/92 px-4 py-3 text-left backdrop-blur-md">
            <div className="border-l-[3px] border-[#FF6A00] pl-3">
              <p className="text-[11.5px] font-semibold italic leading-snug text-[#FFA452] sm:text-[13px]">
                {lang === 'te'
                  ? '“నిజాన్ని వెలికితీసే పరిశోధన. ఫలితమిచ్చే వ్యూహం.”'
                  : '“Research That Reveals. Strategy That Delivers.”'}
              </p>
              <p className="mt-1.5 border-t border-white/12 pt-1.5 text-[15px] font-bold leading-tight text-white sm:text-[17px]">
                {lang === 'te' ? 'డా. ప్రవీణ్ పుల్లట' : 'Dr. Praveen Pullata'}
              </p>
              <p className="mt-0.5 text-[11px] font-semibold leading-snug text-[#F7B277] sm:text-[12px]">
                {lang === 'te'
                  ? 'చైర్మన్ & మేనేజింగ్ డైరెక్టర్, RISE గ్రూప్'
                  : 'Chairman & Managing Director, RISE Group'}
              </p>
              <p className="mt-0.5 text-[10.5px] leading-snug text-white/75 sm:text-[11.5px]">
                {lang === 'te'
                  ? 'వ్యవస్థాపకులు, RISE రాజకీయ పరిశోధన & విశ్లేషణ'
                  : 'Founder, RISE Political Research & Analysis'}
              </p>
            </div>
          </div>

          {/* 4. Compact CTAs */}
          <div className="mt-4 mb-3 flex flex-wrap items-center gap-2.5">
            <Link
              to={localePath('/contact')}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-[8px] bg-gradient-to-r from-[#FF6A00] to-[#F36B13] px-4 py-2.5 text-[13px] font-bold text-white shadow-[0_10px_24px_-8px_rgba(255,106,0,0.65)]"
            >
              <span>{lang === 'te' ? 'సంప్రదించండి' : 'Partner With RISE'}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              to={localePath('/services')}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-[8px] border border-white/25 bg-white/[0.04] px-4 py-2.5 text-[13px] font-semibold text-white"
            >
              <span>{lang === 'te' ? 'మా సేవలు' : 'Explore Services'}</span>
            </Link>
          </div>
        </div>

        {/* ========== DESKTOP LAYOUT (>= lg): Full-Width Cinematic Hero ========== */}
        <div className="relative hidden items-end gap-6 lg:grid lg:min-h-[450px] lg:grid-cols-12">
          {/* Left Copy Column — Single Permanent PDF Headline & Quote */}
          <div className="relative z-10 pb-10 lg:col-span-6">
            {/* Eyebrow with pack divider */}
            <div className="flex items-center gap-3">
              <img
                src={`${ASSET}/07_orange_divider.svg`}
                alt=""
                aria-hidden="true"
                className="h-[3px] w-7 shrink-0"
              />
              <span className="text-[12px] font-bold uppercase tracking-[0.2em] text-white/85">
                {lang === 'te'
                  ? 'RISE – భారత రాజకీయ పరిశోధన & విశ్లేషణ'
                  : 'RISE – Indian Political Research & Analysis'}
              </span>
            </div>

            {/* Bold Fixed Headline — exact client statement */}
            <h1 className="mt-4 text-[54px] font-extrabold leading-[1.08] tracking-[-0.028em] text-white xl:text-[60px]">
              <span className="block">
                {lang === 'te' ? 'నాయకత్వానికి దృష్టి అవసరం.' : 'Leadership Needs Vision.'}
              </span>
              <span className="mt-1 inline-block">
                <span className="block italic text-[#FF7A1A]">
                  {lang === 'te' ? 'విజయానికి వ్యూహం అవసరం.' : 'Winning Needs Strategy.'}
                </span>
                <img
                  src={`${ASSET}/06_orange_swoosh.svg`}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none -mt-1.5 block h-auto w-[250px] opacity-95"
                />
              </span>
            </h1>

            {/* Exact RISE Strategy Tagline */}
            <div className="mt-4 max-w-lg">
              <p className="text-[12.5px] font-bold uppercase tracking-[0.14em] text-[#FFA452]">
                {lang === 'te' ? 'RISE వ్యూహం' : 'RISE Strategy'}
              </p>
              <p className="mt-1 text-[18px] font-medium leading-[1.6] text-white/85">
                {lang === 'te'
                  ? 'ప్రజాభిప్రాయాన్ని వ్యూహాత్మక నాయకత్వంగా మార్చడం.'
                  : 'Turning Public Sentiment into Strategic Leadership.'}
              </p>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                to={localePath('/contact')}
                className="inline-flex items-center gap-2 rounded-[9px] bg-gradient-to-r from-[#FF6A00] to-[#F36B13] px-6 py-3.5 text-[14.5px] font-bold text-white shadow-[0_14px_34px_-10px_rgba(255,106,0,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110"
              >
                <span>{lang === 'te' ? 'RISE తో భాగస్వామ్యం' : 'Partner With RISE'}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to={localePath('/services')}
                className="inline-flex items-center gap-2 rounded-[9px] border border-white/25 bg-white/[0.04] px-6 py-3.5 text-[14.5px] font-semibold text-white backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF7A1A]/70 hover:bg-white/[0.08]"
              >
                <span>{lang === 'te' ? 'మా సేవలు చూడండి' : 'Explore Services'}</span>
              </Link>
            </div>
          </div>

          {/* Right Portrait Column — Razor-Sharp Transparent Cutout (`Person_image.png`) + Full Details */}
          <div className="relative flex flex-row items-end justify-start lg:col-span-6">
            <img
              src={`${ASSET}/Person_image.png`}
              alt="Dr. Praveen Pullata — Chairman & Managing Director, RISE Group"
              loading="eager"
              className="relative z-[2] -mb-10 -ml-14 w-[88%] max-w-[480px] select-none object-contain object-bottom drop-shadow-[0_24px_50px_rgba(0,0,0,0.65)] xl:-ml-10 xl:max-w-[515px]"
            />

            {/* Signature Founder Nameplate on desktop right edge (sleek dark pill card + quote) */}
            <div className="absolute bottom-24 right-0 z-[4] rounded-xl border border-[#FF6A00]/35 bg-[#0C0C0F]/88 px-4 py-3 text-left shadow-[0_12px_32px_-12px_rgba(0,0,0,0.75)] backdrop-blur-md">
              <div className="border-l-[3px] border-[#FF6A00] pl-3">
                <p className="whitespace-nowrap text-[11.5px] font-semibold italic leading-snug text-[#FFA452] xl:text-[12px]">
                  {lang === 'te'
                    ? '“నిజాన్ని వెలికితీసే పరిశోధన. ఫలితమిచ్చే వ్యూహం.”'
                    : '“Research That Reveals. Strategy That Delivers.”'}
                </p>
                <p className="mt-1.5 whitespace-nowrap border-t border-white/12 pt-1.5 text-[16.5px] font-bold leading-tight text-white xl:text-[18px]">
                  {lang === 'te' ? 'డా. ప్రవీణ్ పుల్లట' : 'Dr. Praveen Pullata'}
                </p>
                <p className="mt-0.5 whitespace-nowrap text-[11.5px] font-semibold leading-snug text-[#F7B277] xl:text-[12px]">
                  {lang === 'te'
                    ? 'చైర్మన్ & మేనేజింగ్ డైరెక్టర్, RISE గ్రూప్'
                    : 'Chairman & Managing Director, RISE Group'}
                </p>
                <p className="mt-0.5 whitespace-nowrap text-[11px] leading-snug text-white/80 xl:text-[11.5px]">
                  {lang === 'te'
                    ? 'వ్యవస్థాపకులు, RISE రాజకీయ పరిశోధన & విశ్లేషణ'
                    : 'Founder, RISE Political Research & Analysis'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Glassmorphic 5-Metric Bar with Glowing Orange Outline (Exact Mockup Match) */}
        <div
          className="relative z-[5] mt-2 rounded-2xl border border-[#FF6A00]/45 bg-[#121010]/78 p-4 shadow-[0_0_40px_-14px_rgba(255,106,0,0.45),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md sm:p-5 lg:mt-0"
        >
          <div className="grid grid-cols-2 gap-y-4 divide-white/12 sm:grid-cols-3 lg:grid-cols-5 lg:divide-x">
            {STATS.map((st, idx) => (
              <div
                key={st.value}
                className={`flex items-start gap-3 px-2 sm:px-4 ${
                  idx === STATS.length - 1 ? 'col-span-2 pr-12 sm:col-span-1 sm:pr-4' : ''
                }`}
              >
                <img
                  src={st.icon}
                  alt=""
                  aria-hidden="true"
                  className="mt-0.5 h-8 w-8 shrink-0 object-contain opacity-95 sm:h-9 sm:w-9"
                />
                <div className="min-w-0">
                  <p className="text-[22px] font-extrabold leading-none tracking-tight text-white sm:text-[26px]">
                    {st.value}
                  </p>
                  <p className="mt-1.5 text-[11.5px] font-medium leading-snug text-white/75 sm:text-[12px]">
                    {lang === 'te' ? st.labelTe : st.labelEn}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom "Our Presence" Strip + Carousel Controls */}
        <div className="relative z-[5] flex flex-col items-start justify-between gap-4 py-5 sm:flex-row sm:items-center lg:py-6">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5 text-[12.5px] font-semibold text-white/88 sm:text-[13px]">
            <span className="inline-flex items-center gap-2.5 font-bold text-white">
              <span>{lang === 'te' ? 'మా సేవా ప్రాంతాలు' : 'Our Presence'}</span>
              <img
                src={`${ASSET}/07_orange_divider.svg`}
                alt=""
                aria-hidden="true"
                className="h-[2.5px] w-5"
              />
            </span>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              {PRESENCE_STATES.map((st, idx) => (
                <React.Fragment key={st.en}>
                  <span className="inline-flex items-center gap-1.5">
                    <img
                      src={`${ASSET}/13_icon_pin.svg`}
                      alt=""
                      aria-hidden="true"
                      className="h-3.5 w-3.5 shrink-0"
                    />
                    <span>{lang === 'te' ? st.te : st.en}</span>
                  </span>
                  {idx < PRESENCE_STATES.length - 1 && (
                    <span aria-hidden="true" className="hidden h-3 w-px bg-white/18 sm:inline-block" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Sleek Map Focus Indicators (well clear of floating bottom-right WhatsApp button) */}
          <div className="flex shrink-0 items-center gap-2 lg:pr-24" role="tablist" aria-label="Map focus">
            {MAP_MODES.map((m, i) => (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={m.label}
                onClick={() => setIndex(i)}
                className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                  i === index ? 'w-6 bg-[#FF6A00]' : 'w-2 bg-white/35 hover:bg-white/65'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
