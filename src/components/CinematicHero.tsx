import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const ASSET = '/RISE_Hero_Asset_Pack';

interface SlideMeta {
  id: string;
  eyebrowEn: string;
  eyebrowTe: string;
  line1En: string;
  line1Te: string;
  accentEn: string;
  accentTe: string;
  line3En: string;
  line3Te: string;
  subEn: string;
  subTe: string;
  mapMode: 'both' | 'ap' | 'ts' | 'glow';
}

const SLIDES: SlideMeta[] = [
  {
    id: 'overview',
    eyebrowEn: 'Political Research · Strategy · Campaign Management',
    eyebrowTe: 'రాజకీయ పరిశోధన · వ్యూహం · ప్రచార నిర్వహణ',
    line1En: 'Turning',
    line1Te: 'ప్రజాభిప్రాయాన్ని',
    accentEn: 'People Insights',
    accentTe: 'వ్యూహాత్మక శక్తిగా',
    line3En: 'into Political Impact.',
    line3Te: 'మార్చే సంస్థ.',
    subEn:
      'Data-driven research, ground surveys and strategic campaigns that help political parties, leaders and candidates make the right decisions.',
    subTe:
      'రాజకీయ పార్టీలు, నాయకులు మరియు అభ్యర్థులు సరైన నిర్ణయాలు తీసుకునేలా క్షేత్రస్థాయి సర్వేలు, పరిశోధన మరియు సమర్థవంతమైన ప్రచార ప్రణాళిక.',
    mapMode: 'both',
  },
  {
    id: 'ap',
    eyebrowEn: 'Andhra Pradesh · Statewide Ground Research',
    eyebrowTe: 'ఆంధ్రప్రదేశ్ · రాష్ట్రవ్యాప్త క్షేత్ర పరిశోధన',
    line1En: 'Booth-Level',
    line1Te: 'బూత్ స్థాయి',
    accentEn: 'Andhra Pradesh',
    accentTe: 'ఆంధ్రప్రదేశ్',
    line3En: 'Electoral Strategy.',
    line3Te: 'ఎన్నికల వ్యూహం.',
    subEn:
      'Mandal-wise research, constituency profiling, leadership performance reviews and campaign coordination across Andhra Pradesh.',
    subTe:
      'ఆంధ్రప్రదేశ్ అంతటా మండల స్థాయి పరిశోధన, నియోజకవర్గ విశ్లేషణ, నాయకత్వ పనితీరు సమీక్షలు మరియు ప్రచార సమన్వయం.',
    mapMode: 'ap',
  },
  {
    id: 'ts',
    eyebrowEn: 'Telangana · Political Intelligence & Surveys',
    eyebrowTe: 'తెలంగాణ · రాజకీయ పరిశోధన & సర్వేలు',
    line1En: 'Deep Ground',
    line1Te: 'లోతైన క్షేత్ర',
    accentEn: 'Telangana',
    accentTe: 'తెలంగాణ',
    line3En: 'Voter Insights.',
    line3Te: 'ఓటర్ల విశ్లేషణ.',
    subEn:
      'Structured opinion studies, local issue mapping and historical margin analysis tailored to Telangana constituencies.',
    subTe:
      'తెలంగాణ నియోజకవర్గాలకు తగ్గ ప్రజాభిప్రాయ సర్వేలు, స్థానిక సమస్యల గుర్తింపు మరియు గత ఎన్నికల ఫలితాల విశ్లేషణ.',
    mapMode: 'ts',
  },
  {
    id: 'strategy',
    eyebrowEn: 'Research · Strategy · Execution',
    eyebrowTe: 'పరిశోధన · వ్యూహం · అమలు',
    line1En: 'Research That',
    line1Te: 'నిజాన్ని వెలికితీసే',
    accentEn: 'Reveals.',
    accentTe: 'పరిశోధన.',
    line3En: 'Strategy That Delivers.',
    line3Te: 'ఫలితమిచ్చే వ్యూహం.',
    subEn:
      'From state trends to booth classification and war-room management — turning public sentiment into strategic leadership.',
    subTe:
      'రాష్ట్ర స్థాయి ధోరణుల నుండి బూత్ వర్గీకరణ మరియు వార్-రూమ్ నిర్వహణ వరకు — ప్రజాభిప్రాయాన్ని వ్యూహాత్మక నాయకత్వంగా మార్చడం.',
    mapMode: 'glow',
  },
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
      setIndex((cur) => (cur + 1) % SLIDES.length);
    }, 3600);
    return () => window.clearInterval(t);
  }, [paused, reduced]);

  const active = SLIDES[index];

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

      {/* Decorative AP / TS glowing map outline layer (changes smoothly per slide) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-4 z-[1] hidden h-[460px] w-[520px] md:block lg:right-[1%] lg:top-8 lg:h-[520px] lg:w-[580px]"
      >
        {/* Telangana silhouette */}
        <motion.img
          src={`${ASSET}/03_telangana_map.svg`}
          alt=""
          animate={{
            opacity:
              active.mapMode === 'ts' ? 0.58 : active.mapMode === 'both' ? 0.34 : active.mapMode === 'glow' ? 0.16 : 0.08,
            scale: active.mapMode === 'ts' ? 1.05 : 1,
          }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="absolute right-[10%] top-[6%] w-[260px] select-none drop-shadow-[0_0_24px_rgba(255,106,0,0.45)] lg:w-[300px]"
        />
        {/* Andhra Pradesh silhouette */}
        <motion.img
          src={`${ASSET}/02_andhra_pradesh_map.svg`}
          alt=""
          animate={{
            opacity:
              active.mapMode === 'ap' ? 0.62 : active.mapMode === 'both' ? 0.36 : active.mapMode === 'glow' ? 0.16 : 0.08,
            scale: active.mapMode === 'ap' ? 1.05 : 1,
          }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="absolute -right-[4%] top-[18%] w-[340px] select-none drop-shadow-[0_0_26px_rgba(255,106,0,0.42)] lg:w-[390px]"
        />
      </div>

      {/* Main Hero Container */}
      <div className="rise-container relative z-[3] flex flex-col pt-8 sm:pt-12 lg:pt-12">
        {/* Top Row: Left Headline + Right Folded-Arms Portrait */}
        <div className="relative grid items-end gap-8 lg:min-h-[450px] lg:grid-cols-12 lg:gap-6">
          {/* Left Copy Column */}
          <div className="relative z-10 pb-2 lg:col-span-6 lg:pb-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Eyebrow with pack divider */}
                <div className="flex items-center gap-3">
                  <img
                    src={`${ASSET}/07_orange_divider.svg`}
                    alt=""
                    aria-hidden="true"
                    className="h-[3px] w-7 shrink-0"
                  />
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/85 sm:text-[12px]">
                    {lang === 'te' ? active.eyebrowTe : active.eyebrowEn}
                  </span>
                </div>

                {/* Bold Editorial Display Headline */}
                <h1 className="mt-4 text-[36px] font-extrabold leading-[1.06] tracking-[-0.028em] text-white sm:text-[50px] lg:text-[54px] xl:text-[60px]">
                  <span className="block">{lang === 'te' ? active.line1Te : active.line1En}</span>
                  <span className="block italic text-[#FF7A1A]">
                    {lang === 'te' ? active.accentTe : active.accentEn}
                  </span>
                  <span className="inline-block">
                    <span className="block">{lang === 'te' ? active.line3Te : active.line3En}</span>
                    <img
                      src={`${ASSET}/06_orange_swoosh.svg`}
                      alt=""
                      aria-hidden="true"
                      className="pointer-events-none -mt-1.5 block h-auto w-[190px] opacity-95 sm:w-[240px]"
                    />
                  </span>
                </h1>

                {/* Concise Subcopy */}
                <p className="mt-4 max-w-lg text-[15.5px] leading-[1.68] text-white/78 sm:text-[17px]">
                  {lang === 'te' ? active.subTe : active.subEn}
                </p>
              </motion.div>
            </AnimatePresence>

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

          {/* Right Portrait Column — Razor-Sharp Transparent Cutout (`Person_image.png`) */}
          <div className="relative flex justify-center lg:col-span-6 lg:justify-start">
            <img
              src={`${ASSET}/Person_image.png`}
              alt="Dr. Praveen Pullata — Founder & CMD, RISE Group"
              loading="eager"
              className="relative z-[2] -mb-6 w-[88%] max-w-[460px] select-none object-contain object-bottom drop-shadow-[0_24px_50px_rgba(0,0,0,0.65)] sm:w-[75%] lg:-mb-10 lg:-ml-6 lg:max-w-[500px] xl:max-w-[530px]"
            />

            {/* Signature Founder Nameplate on right edge (exact mockup placement) */}
            <div className="absolute bottom-6 right-0 z-[4] hidden border-l-[3px] border-[#FF6A00] pl-3.5 text-left sm:block lg:bottom-24 lg:right-2 xl:right-4">
              <p className="text-[17px] font-bold leading-tight text-white drop-shadow-sm xl:text-[18.5px]">
                {lang === 'te' ? 'డా. ప్రవీణ్ పుల్లట' : 'Dr. Praveen Pullata'}
              </p>
              <p className="mt-1 text-[12px] font-medium text-white/75 xl:text-[12.5px]">
                {lang === 'te' ? 'వ్యవస్థాపకులు & CMD, RISE గ్రూప్' : 'Founder & CMD, RISE Group'}
              </p>
              <img
                src={`${ASSET}/07_orange_divider.svg`}
                alt=""
                aria-hidden="true"
                className="mt-2.5 h-[3px] w-10"
              />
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
                  idx === STATS.length - 1 ? 'col-span-2 sm:col-span-1' : ''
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

          {/* Sleek Slide Indicators (padded clear of floating bottom-right WhatsApp button) */}
          <div className="flex shrink-0 items-center gap-2 lg:pr-16" role="tablist" aria-label="Hero slides">
            {SLIDES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Slide ${i + 1}`}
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
