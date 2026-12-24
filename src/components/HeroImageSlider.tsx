import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { FOUNDER_DATA } from '../data/blueprintData';
import { useLanguage } from '../context/LanguageContext';

interface HeroSlide {
  src: string;
  tagEn: string;
  tagTe: string;
  titleEn: string;
  titleTe: string;
  isPortrait?: boolean;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    src: FOUNDER_DATA.portraitSquare,
    tagEn: 'Founder & CMD · RISE Group',
    tagTe: 'వ్యవస్థాపకులు & CMD · RISE గ్రూప్',
    titleEn: 'Dr. Praveen Pullata — Political Research & Strategy',
    titleTe: 'డా. ప్రవీణ్ పుల్లట — రాజకీయ పరిశోధన & వ్యూహం',
    isPortrait: true,
  },
  {
    src: '/images/services/public-opinion.webp',
    tagEn: 'Political Research',
    tagTe: 'రాజకీయ పరిశోధన',
    titleEn: 'Ground Opinion Surveys & Research',
    titleTe: 'క్షేత్ర స్థాయి ప్రజాభిప్రాయ సర్వేలు & పరిశోధన',
  },
  {
    src: '/images/services/constituency-gis.webp',
    tagEn: 'Psephology & Data',
    tagTe: 'డేటా & ఎన్నికల విశ్లేషణ',
    titleEn: 'Constituency & Booth-Level Mapping',
    titleTe: 'నియోజకవర్గ & బూత్ స్థాయి విశ్లేషణ',
  },
  {
    src: '/images/services/leadership-audit.webp',
    tagEn: 'Leadership Assessment',
    tagTe: 'నాయకత్వ అంచనా',
    titleEn: 'MLA & MP Performance Reports',
    titleTe: 'ఎమ్మెల్యే & ఎంపీ పనితీరు నివేదికలు',
  },
  {
    src: '/images/services/strategic-comms.webp',
    tagEn: 'Campaign Strategy',
    tagTe: 'ప్రచార వ్యూహం',
    titleEn: 'Constituency-Specific Messaging',
    titleTe: 'నియోజకవర్గ ఆధారిత ప్రచార సందేశాలు',
  },
  {
    src: '/images/services/war-room.webp',
    tagEn: 'Campaign Management',
    tagTe: 'ప్రచార నిర్వహణ',
    titleEn: 'Election War-Room & Daily Monitoring',
    titleTe: 'ఎన్నికల వార్-రూమ్ & రోజువారీ పర్యవేక్షణ',
  },
];

const AUTO_INTERVAL_MS = 4500;

export const HeroImageSlider: React.FC = () => {
  const { lang } = useLanguage();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setIndex((cur) => (cur + 1) % HERO_SLIDES.length);
    }, AUTO_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [paused]);

  const active = HERO_SLIDES[index];
  const goPrev = () => setIndex((cur) => (cur - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const goNext = () => setIndex((cur) => (cur + 1) % HERO_SLIDES.length);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="group overflow-hidden rounded-3xl border border-[#E2E6EE] bg-white shadow-[0_30px_70px_-24px_rgba(11,29,58,0.24)]"
    >
      {/* Official brand top accent line */}
      <div className="h-[3.5px] w-full bg-gradient-to-r from-[#EE3A21] via-[#F78F20] to-[#0B1D3A]" />

      {/* Big, clean image viewport */}
      <div className="relative aspect-[16/10.5] w-full overflow-hidden bg-[#0B1D3A] sm:aspect-[16/10]">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.src}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.99 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className={`absolute inset-0 ${
              active.isPortrait ? 'bg-gradient-to-b from-[#ECEEF1] to-[#DDE0E4]' : 'bg-[#0B1D3A]'
            }`}
          >
            <img
              src={active.src}
              alt={lang === 'te' ? active.titleTe : active.titleEn}
              className={`h-full w-full ${
                active.isPortrait
                  ? 'object-contain object-bottom pt-3'
                  : 'object-cover object-center'
              }`}
              loading={index === 0 ? 'eager' : 'lazy'}
            />
          </motion.div>
        </AnimatePresence>

        {/* Subtle bottom caption gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#071326]/88 via-[#071326]/45 to-transparent"
        />

        {/* Caption + Slide Dots */}
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 px-5 pb-4 pt-6 sm:px-6">
          <div className="min-w-0">
            <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#F78F20]">
              {lang === 'te' ? active.tagTe : active.tagEn}
            </p>
            <p className="mt-0.5 truncate text-[15px] font-bold text-white sm:text-[17px]">
              {lang === 'te' ? active.titleTe : active.titleEn}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-1.5" role="tablist" aria-label="Hero slides">
            {HERO_SLIDES.map((slide, i) => (
              <button
                key={slide.src}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Slide ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                  i === index
                    ? 'w-6 bg-[#F78F20]'
                    : 'w-1.5 bg-white/55 hover:bg-white'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Clean prev/next arrows (visible softly on hover / touch) */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous slide"
          className="absolute left-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#0B1D3A]/60 text-white opacity-0 backdrop-blur-xs transition-all duration-200 hover:bg-[#0B1D3A] group-hover:opacity-100"
        >
          <ChevronLeft className="h-4.5 w-4.5" />
        </button>
        <button
          type="button"
          onClick={goNext}
          aria-label="Next slide"
          className="absolute right-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#0B1D3A]/60 text-white opacity-0 backdrop-blur-xs transition-all duration-200 hover:bg-[#0B1D3A] group-hover:opacity-100"
        >
          <ChevronRight className="h-4.5 w-4.5" />
        </button>
      </div>

      {/* Single Clean Real Track Record Bar */}
      <div className="grid grid-cols-4 divide-x divide-white/12 bg-[#0B1D3A] px-2 py-4 text-center text-white">
        <div>
          <p className="text-[18px] font-extrabold leading-none text-[#F78F20] sm:text-[21px]">
            62+
          </p>
          <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-white/75">
            {lang === 'te' ? 'ఎమ్మెల్యేలు' : 'MLAs'}
          </p>
        </div>
        <div>
          <p className="text-[18px] font-extrabold leading-none text-white sm:text-[21px]">
            8+
          </p>
          <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-white/75">
            {lang === 'te' ? 'ఎంపీలు' : 'MPs'}
          </p>
        </div>
        <div>
          <p className="text-[18px] font-extrabold leading-none text-[#F78F20] sm:text-[21px]">
            95,235
          </p>
          <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-white/75">
            {lang === 'te' ? 'మెజారిటీ' : 'Top Margin'}
          </p>
        </div>
        <div>
          <p className="text-[18px] font-extrabold leading-none text-white sm:text-[21px]">
            6
          </p>
          <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-white/75">
            {lang === 'te' ? 'రాష్ట్రాలు' : 'States'}
          </p>
        </div>
      </div>
    </div>
  );
};
