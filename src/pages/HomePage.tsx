import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  ExternalLink,
  FileBarChart2,
  FileText,
  MapPin,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  AWARDS_PHOTOS,
  FIELD_ACTIVITIES,
  FOUNDER_PROFILE,
  GALLERY_PHOTOS,
  HERO_SLIDES,
  LATEST_UPDATES,
  MEDIA_CLIPPINGS,
  NEWSROOM_ITEMS,
  pickText,
  REGIONS,
  SOCIAL_LINKS,
  TICKER_ITEMS,
  type NewsItem,
  type RegionKey,
  type UpdateItem,
} from '../data/content';
import {
  CircleArrow,
  PillarConsultingIcon,
  PillarManagementIcon,
  PillarResearchIcon,
} from '../components/BrandIcons';
import { RiseWatermark } from '../components/RiseLogo';
import { ResearchReportStack } from '../components/ResearchReportStack';
import { AndhraPradeshMap } from '../components/AndhraPradeshMap';
import { ArticleModal, LightboxModal } from '../components/Modals';
import { ClippingModal } from '../components/ClippingModal';
import { FeaturedReelCard } from '../components/FeaturedReelCard';
import {
  ClipReveal,
  MaskReveal,
  ParallaxDepth,
  RISE_EASE,
  ScrollReveal,
  ScrollScaleFrame,
  SectionRule,
} from '../components/MotionPrimitives';

const SectionHeading: React.FC<{
  title: string;
  linkTo: string;
  linkLabel: string;
  extra?: React.ReactNode;
}> = ({ title, linkTo, linkLabel, extra }) => (
  <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex items-center gap-2.5">
        <SectionRule />
        <h2 className="text-[21px] font-extrabold tracking-[-0.02em] text-[#111111] sm:text-[23px] xl:text-[25px]">
          <MaskReveal>{title}</MaskReveal>
        </h2>
      </div>
      {extra}
    </div>
    <Link
      to={linkTo}
      className="group/link inline-flex items-center gap-1.5 text-[13px] font-bold text-[#DF5205] transition-colors hover:text-[#B84000] whitespace-nowrap"
    >
      <span>{linkLabel}</span>
      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-1" />
    </Link>
  </div>
);

export const HomePage: React.FC = () => {
  const { lang, t } = useLanguage();
  const navigate = useNavigate();

  // Scrubbed Hero parallax refs
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroMediaY = useTransform(heroScroll, [0, 1], [0, 56]);
  const heroMediaScale = useTransform(heroScroll, [0, 1], [1, 1.055]);
  const heroWatermarkY = useTransform(heroScroll, [0, 1], [0, -34]);

  // Interactive Hero Carousel
  const [slideIdx, setSlideIdx] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);

  // Latest vs Most Viewed Tab
  const [updatesTab, setUpdatesTab] = useState<'latest' | 'most-viewed'>('latest');

  // Modals & Interactive States
  const [selectedArticle, setSelectedArticle] = useState<UpdateItem | NewsItem | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [clippingIndex, setClippingIndex] = useState<number | null>(null);
  const [activeRegion, setActiveRegion] = useState<RegionKey | null>(null);

  // Inline Updates Subscription
  const [notifyEmail, setNotifyEmail] = useState('');
  const [notified, setNotified] = useState(false);

  useEffect(() => {
    if (heroPaused) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [heroPaused]);

  const currentSlide = HERO_SLIDES[slideIdx];
  const featuredUpdate = LATEST_UPDATES[0];
  const secondaryLatest = LATEST_UPDATES.slice(1, 4);
  const secondaryMostViewed = [LATEST_UPDATES[2], LATEST_UPDATES[1], LATEST_UPDATES[3]];
  const visibleSecondary = updatesTab === 'latest' ? secondaryLatest : secondaryMostViewed;

  const regionRows: { key: RegionKey; name: string; desc: string }[] = [
    {
      key: 'north-andhra',
      name: t.regions.northAndhra.name,
      desc: t.regions.northAndhra.desc,
    },
    {
      key: 'coastal-andhra',
      name: t.regions.coastalAndhra.name,
      desc: t.regions.coastalAndhra.desc,
    },
    {
      key: 'rayalaseema',
      name: t.regions.rayalaseema.name,
      desc: t.regions.rayalaseema.desc,
    },
  ];

  const regionHighlights: { key: RegionKey; title: string; date: string; update: UpdateItem }[] = [
    {
      key: 'north-andhra',
      title: lang === 'te' ? LATEST_UPDATES[2].title.te : LATEST_UPDATES[2].title.en,
      date: lang === 'te' ? LATEST_UPDATES[2].dateTe : LATEST_UPDATES[2].date,
      update: LATEST_UPDATES[2],
    },
    {
      key: 'coastal-andhra',
      title: lang === 'te' ? LATEST_UPDATES[1].title.te : LATEST_UPDATES[1].title.en,
      date: lang === 'te' ? LATEST_UPDATES[1].dateTe : LATEST_UPDATES[1].date,
      update: LATEST_UPDATES[1],
    },
    {
      key: 'rayalaseema',
      title: lang === 'te' ? LATEST_UPDATES[3].title.te : LATEST_UPDATES[3].title.en,
      date: lang === 'te' ? LATEST_UPDATES[3].dateTe : LATEST_UPDATES[3].date,
      update: LATEST_UPDATES[3],
    },
  ];

  return (
    <div className="bg-white">
      {/* 1. FULL-BLEED 3-ZONE HERO: Copy Panel | Diagonal Carousel | Compact Vertical Video Reel */}
      <section
        ref={heroRef}
        className="relative overflow-hidden border-b border-[#EFE9E2] bg-[#FDF8F6]"
        onMouseEnter={() => setHeroPaused(true)}
        onMouseLeave={() => setHeroPaused(false)}
        aria-roledescription="carousel"
        aria-label="RISE field highlights"
      >
        <div className="relative grid grid-cols-1 lg:min-h-[455px] lg:grid-cols-[minmax(360px,38%)_1fr_220px] xl:min-h-[500px] xl:grid-cols-[minmax(440px,37%)_1fr_248px] 2xl:min-h-[545px] 2xl:grid-cols-[minmax(520px,36%)_1fr_276px]">
          {/* Col 1: Left Cream Copy Panel */}
          <div className="relative z-10 flex flex-col justify-center py-10 pl-[clamp(1.25rem,3vw,3.5rem)] pr-6 sm:py-12 lg:py-12 lg:pr-4">
            <motion.div
              style={{ y: heroWatermarkY }}
              className="pointer-events-none absolute -right-10 top-[48%] hidden -translate-y-1/2 lg:block"
              aria-hidden="true"
            >
              <RiseWatermark
                stroke="#E79355"
                strokeWidth={4}
                className="h-[170px] w-[170px] opacity-[0.16] xl:h-[200px] xl:w-[200px]"
              />
            </motion.div>

            <ScrollReveal onMount y={14} delay={0.04}>
              <p className="relative text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#E0580B] sm:text-[12px]">
                {t.hero.eyebrow}
              </p>
            </ScrollReveal>

            <h1 className="relative mt-3.5 text-[38px] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#111111] sm:text-[46px] lg:text-[42px] xl:text-[50px] 2xl:text-[58px]">
              <MaskReveal onMount delay={0.1}>
                {t.hero.titleLine1}
              </MaskReveal>
              <MaskReveal onMount delay={0.19}>
                {t.hero.titleLine2}
              </MaskReveal>
              <MaskReveal onMount delay={0.28}>
                {t.hero.titleLine3Prefix}
                <span className="text-[#E85404]">{t.hero.titleLine3Highlight}</span>
              </MaskReveal>
            </h1>

            <ScrollReveal onMount delay={0.36} y={18}>
              <p className="relative mt-4 max-w-[440px] text-[14.5px] leading-[1.6] text-[#3F3A37] xl:text-[15.5px]">
                {t.hero.description}
              </p>
            </ScrollReveal>

            <ScrollReveal onMount delay={0.44} y={16}>
              <div className="relative mt-6 flex flex-wrap items-center gap-3">
                <Link
                  to="/work"
                  className="group/cta inline-flex items-center gap-2 rounded-[7px] bg-[#E85404] px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-xs transition-all duration-200 hover:bg-[#CF4700] hover:shadow-md xl:px-6 xl:py-3 xl:text-[14px]"
                >
                  <span>{t.hero.ctaPrimary}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/cta:translate-x-1" />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center rounded-[7px] border border-[#C8C2BA] bg-white px-5 py-2.5 text-[13.5px] font-semibold text-[#181615] transition-all duration-200 hover:border-[#181615] hover:bg-[#FAF7F4] xl:px-6 xl:py-3 xl:text-[14px]"
                >
                  {t.hero.ctaSecondary}
                </Link>
              </div>
            </ScrollReveal>
          </div>

          {/* Col 2: Center Diagonal Orange Slash + Carousel Slides (desktop) */}
          <div className="relative hidden lg:block lg:-ml-10">
            <div
              className="absolute inset-0 bg-gradient-to-b from-[#F48A18] via-[#EE630D] to-[#DF4D05]"
              style={{ clipPath: 'polygon(11.5% 0, 100% 0, 100% 100%, 0% 100%)' }}
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 overflow-hidden bg-gradient-to-br from-[#F7EFE6] via-[#EFE0CE] to-[#DFC8AF]"
              style={{ clipPath: 'polygon(13.2% 0, 100% 0, 100% 100%, 1.7% 100%)' }}
            >
              <motion.div
                style={{ y: heroMediaY, scale: heroMediaScale }}
                className="relative h-full w-full will-change-transform"
              >
                {HERO_SLIDES.map((slide, idx) =>
                  slide.isPortrait ? (
                    <div
                      key={slide.id}
                      className={`absolute inset-0 transition-opacity duration-700 ${
                        idx === slideIdx ? 'opacity-100' : 'opacity-0 pointer-events-none'
                      }`}
                    >
                      {slide.backdropImage && (
                        <img
                          src={slide.backdropImage}
                          alt=""
                          aria-hidden="true"
                          className="absolute inset-0 h-full w-full scale-[1.04] object-cover object-center opacity-[0.22] blur-[2px] saturate-[0.9]"
                        />
                      )}
                      <div
                        className="absolute inset-0 bg-gradient-to-r from-[#F9F0E6]/92 via-[#F3E3D1]/65 to-[#E5C6A7]/48"
                        aria-hidden="true"
                      />
                      <div
                        className="absolute left-1/2 top-[46%] h-[340px] w-[340px] -translate-x-[40%] -translate-y-1/2 rounded-full bg-[#FFF7ED]/78 blur-2xl"
                        aria-hidden="true"
                      />
                      <RiseWatermark
                        stroke="#E86A1C"
                        strokeWidth={3.5}
                        className="pointer-events-none absolute right-[6%] top-[8%] h-[180px] w-[180px] opacity-[0.15]"
                      />
                      <img
                        src={slide.image}
                        alt={pickText(slide.alt, lang)}
                        className="absolute bottom-0 left-1/2 h-[96%] w-auto max-w-[82%] -translate-x-[44%] object-contain object-bottom drop-shadow-[0_14px_30px_rgba(32,18,8,0.22)]"
                      />
                      <div
                        className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/14 to-transparent"
                        aria-hidden="true"
                      />
                    </div>
                  ) : (
                    <img
                      key={slide.id}
                      src={slide.image}
                      alt={pickText(slide.alt, lang)}
                      className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                        slide.objectPosition || 'object-center'
                      } ${idx === slideIdx ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                    />
                  )
                )}
              </motion.div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/22 via-transparent to-transparent" />
            </div>

            {/* Unoccluded carousel controls */}
            <div className="absolute bottom-4 left-[6%] z-20 flex items-center gap-2 rounded-full bg-black/42 px-2.5 py-1.5 backdrop-blur-xs">
              <button
                type="button"
                onClick={() => setSlideIdx((slideIdx - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
                aria-label="Previous slide"
                className="inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-full text-white/90 hover:bg-white/20"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <div className="flex items-center gap-1.5" role="tablist" aria-label="Choose hero slide">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === slideIdx}
                    aria-label={`Slide ${idx + 1}`}
                    onClick={() => setSlideIdx(idx)}
                    className={`h-1.5 cursor-pointer rounded-full transition-all duration-200 ${
                      idx === slideIdx ? 'w-5 bg-[#F4821A]' : 'w-1.5 bg-white/65 hover:bg-white'
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => setSlideIdx((slideIdx + 1) % HERO_SLIDES.length)}
                aria-label="Next slide"
                className="inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-full text-white/90 hover:bg-white/20"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Synced live location pill */}
            <div className="absolute bottom-4 right-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/60 bg-white/92 px-3 py-1 text-[11px] font-semibold text-[#1E1C1B] shadow-sm backdrop-blur-sm xl:text-[11.5px]">
              <MapPin className="h-3.5 w-3.5 text-[#E85404]" strokeWidth={2.2} />
              <span className="whitespace-nowrap">{pickText(currentSlide.location, lang)}</span>
            </div>
          </div>

          {/* Col 3: Compact Featured Video Reel Rail (desktop) */}
          <div className="hidden lg:block">
            <FeaturedReelCard variant="rail" />
          </div>
        </div>

        {/* Mobile / Tablet stacked hero carousel + compact reel card */}
        <div className="relative h-[290px] w-full overflow-hidden border-t-4 border-[#E85404] bg-gradient-to-br from-[#F7EFE6] via-[#EFE0CE] to-[#DFC8AF] sm:h-[340px] lg:hidden">
          {currentSlide.isPortrait ? (
            <>
              {currentSlide.backdropImage && (
                <img
                  src={currentSlide.backdropImage}
                  alt=""
                  aria-hidden="true"
                  className="h-full w-full object-cover object-center opacity-[0.24] blur-[2px]"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#E6CEB4]/55 via-transparent to-[#F8F0E7]/45" />
              <img
                src={currentSlide.image}
                alt={pickText(currentSlide.alt, lang)}
                className="absolute bottom-0 left-1/2 h-[96%] w-auto -translate-x-1/2 object-contain object-bottom drop-shadow-[0_10px_22px_rgba(32,18,8,0.2)]"
              />
            </>
          ) : (
            <img
              src={currentSlide.image}
              alt={pickText(currentSlide.alt, lang)}
              className={`h-full w-full object-cover ${currentSlide.objectPosition || 'object-center'}`}
            />
          )}
          <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-black/40 px-2.5 py-1">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Slide ${idx + 1}`}
                onClick={() => setSlideIdx(idx)}
                className={`h-1.5 rounded-full ${
                  idx === slideIdx ? 'w-4 bg-[#F4821A]' : 'w-1.5 bg-white/70'
                }`}
              />
            ))}
          </div>
          <div className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#1E1C1B] shadow">
            <MapPin className="h-3.5 w-3.5 text-[#E85404]" />
            <span>{pickText(currentSlide.location, lang)}</span>
          </div>
        </div>
        <div className="lg:hidden">
          <FeaturedReelCard variant="compact" />
        </div>
      </section>

      {/* 2. LATEST ANNOUNCEMENT TICKER */}
      <section
        className="rise-ticker-wrap flex items-stretch overflow-hidden border-b border-[#D24A03] bg-[#E85404] text-white"
        aria-label="Latest RISE announcements"
      >
        <div className="z-10 flex shrink-0 items-center gap-2 bg-white px-4 py-2 text-[12px] font-extrabold text-[#141214] shadow-xs sm:px-6">
          <span className="h-2 w-2 rounded-full bg-[#E85404]" aria-hidden="true" />
          <span>{lang === 'te' ? 'తాజావి' : 'Latest'}</span>
        </div>
        <div className="relative flex-1 overflow-hidden py-2">
          <div className="rise-ticker-track items-center text-[12.5px] font-semibold">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
              <span
                key={`${item.id}-${idx}`}
                className="inline-flex items-center gap-3 pr-8"
                aria-hidden={idx >= TICKER_ITEMS.length}
              >
                <Link
                  to={item.href}
                  tabIndex={idx >= TICKER_ITEMS.length ? -1 : 0}
                  className="inline-flex items-center gap-2 transition-opacity hover:underline hover:opacity-90"
                >
                  <span className="font-normal text-white/85">
                    {pickText(item.date, lang)}
                  </span>
                  <span>{pickText(item.title, lang)}</span>
                </Link>
                <span className="h-1.5 w-1.5 shrink-0 bg-[#1B1612]/55" aria-hidden="true" />
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 3. "What RISE works on" FULL-WIDTH STRIP (Staggered scroll reveal) */}
      <section className="border-b border-[#EAE5DE] bg-white">
        <div className="rise-container py-7 xl:py-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-[0.65fr_1fr_1fr_1fr] lg:items-center lg:gap-0">
            <ScrollReveal y={16} delay={0}>
              <div className="lg:pr-6">
                <h2 className="text-[21px] font-extrabold leading-[1.14] tracking-[-0.02em] text-[#141214] xl:text-[23px]">
                  <span className="block">{t.pillars.headingLine1}</span>
                  <span className="block">{t.pillars.headingLine2}</span>
                </h2>
              </div>
            </ScrollReveal>

            {[
              {
                to: '/work?pillar=research',
                icon: <PillarResearchIcon className="h-11 w-11 shrink-0 xl:h-12 xl:w-12" />,
                title: t.pillars.research.title,
                desc: t.pillars.research.desc,
              },
              {
                to: '/work?pillar=consulting',
                icon: <PillarConsultingIcon className="h-11 w-11 shrink-0 xl:h-12 xl:w-12" />,
                title: t.pillars.consulting.title,
                desc: t.pillars.consulting.desc,
              },
              {
                to: '/work?pillar=management',
                icon: <PillarManagementIcon className="h-11 w-11 shrink-0 xl:h-12 xl:w-12" />,
                title: t.pillars.management.title,
                desc: t.pillars.management.desc,
              },
            ].map((item, idx) => (
              <ScrollReveal key={item.to} delay={0.08 * (idx + 1)} y={18}>
                <Link
                  to={item.to}
                  className="group flex items-start gap-4 transition-colors lg:border-l lg:border-[#E5C1A3] lg:px-7 xl:px-9"
                >
                  <div className="transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-105">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-[16.5px] font-bold text-[#141214] transition-colors group-hover:text-[#E85404] xl:text-[18px]">
                      {item.title}
                    </h3>
                    <p className="mt-1 max-w-[260px] text-[12.5px] leading-[1.48] text-[#4E4946] xl:text-[13px]">
                      {item.desc}
                    </p>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. "Latest from RISE" (Full-width asymmetric grid + clip-path curtain reveal + tabs) */}
      <section className="rise-container py-10 sm:py-12 xl:py-14">
        <SectionHeading
          title={t.latest.heading}
          linkTo="/newsroom"
          linkLabel={t.latest.viewAll}
          extra={
            <div
              className="inline-flex rounded-full border border-[#E6DFD6] bg-[#FAF6F1] p-0.5 text-[11.5px] font-bold"
              role="tablist"
              aria-label="Sort updates"
            >
              <button
                type="button"
                role="tab"
                aria-selected={updatesTab === 'latest'}
                onClick={() => setUpdatesTab('latest')}
                className={`cursor-pointer rounded-full px-3.5 py-1 transition-colors ${
                  updatesTab === 'latest'
                    ? 'bg-[#E85404] text-white'
                    : 'text-[#554F4A] hover:text-[#141214]'
                }`}
              >
                {lang === 'te' ? 'తాజావి' : 'Latest'}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={updatesTab === 'most-viewed'}
                onClick={() => setUpdatesTab('most-viewed')}
                className={`cursor-pointer rounded-full px-3.5 py-1 transition-colors ${
                  updatesTab === 'most-viewed'
                    ? 'bg-[#E85404] text-white'
                    : 'text-[#554F4A] hover:text-[#141214]'
                }`}
              >
                {lang === 'te' ? 'ఎక్కువగా చూసినవి' : 'Most viewed'}
              </button>
            </div>
          }
        />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.08fr_1fr] xl:gap-6">
          <ClipReveal className="h-full">
            <article
              onClick={() => setSelectedArticle(featuredUpdate)}
              className="rise-card-shadow rise-card-shadow-hover group flex h-full cursor-pointer flex-col overflow-hidden rounded-[12px] border border-[#E6E2DC] bg-white"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F2ECE4]">
                <img
                  src={featuredUpdate.image}
                  alt={pickText(featuredUpdate.title, lang)}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <span className="absolute bottom-3 left-4 rounded-[5px] bg-white px-3 py-1 text-[11.5px] font-bold text-[#DF5205] shadow-sm">
                  {lang === 'te' ? featuredUpdate.categoryTe : featuredUpdate.category}
                </span>
              </div>

              <div className="flex flex-1 items-end justify-between gap-4 px-5 py-4 xl:px-6 xl:py-5">
                <div>
                  <h3 className="text-[20px] font-extrabold leading-[1.2] tracking-[-0.015em] text-[#141214] transition-colors group-hover:text-[#E85404] sm:text-[22px] xl:text-[24px]">
                    {pickText(featuredUpdate.title, lang)}
                  </h3>
                  <p className="mt-1.5 max-w-[520px] text-[13.5px] leading-[1.52] text-[#4C4744] xl:text-[14.5px]">
                    {pickText(featuredUpdate.summary, lang)}
                  </p>
                </div>
                <CircleArrow className="mb-0.5" />
              </div>
            </article>
          </ClipReveal>

          <div className="flex flex-col justify-between gap-4">
            {visibleSecondary.map((item, idx) => (
              <ScrollReveal key={`${updatesTab}-${item.id}`} delay={0.08 * idx} y={20} className="flex flex-1">
                <article
                  onClick={() => setSelectedArticle(item)}
                  className="rise-card-shadow rise-card-shadow-hover group flex flex-1 cursor-pointer items-center gap-4 overflow-hidden rounded-[12px] border border-[#E6E2DC] bg-white p-3 pr-5 xl:gap-5"
                >
                  <div
                    className={`h-[96px] w-[140px] shrink-0 overflow-hidden rounded-[8px] border border-[#ECE7E0] sm:h-[108px] sm:w-[172px] xl:h-[120px] xl:w-[196px] ${
                      item.image.includes('hmtv_sompeta') ? 'bg-white' : 'bg-[#F2ECE4]'
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={pickText(item.title, lang)}
                      className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.05] ${
                        item.image.includes('hmtv_sompeta') ? 'object-contain p-1' : 'object-cover object-top'
                      }`}
                    />
                  </div>

                  <div className="min-w-0 flex-1 py-1">
                    <div className="flex flex-wrap items-center gap-1.5 text-[11.5px] xl:text-[12px]">
                      <span className="font-bold text-[#DF5205]">
                        {lang === 'te' ? item.categoryTe : item.category}
                      </span>
                      <span className="text-[#9E9790]">·</span>
                      <span className="text-[#5C5652]">
                        {lang === 'te' ? item.dateTe : item.date}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-[15.5px] font-bold leading-[1.3] text-[#141214] transition-colors group-hover:text-[#E85404] sm:text-[17px] xl:text-[18px]">
                      {pickText(item.title, lang)}
                    </h3>
                  </div>

                  <CircleArrow />
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. "Research & publications" DARK BANNER (Scrubbed Scale-Settle + Parallax Report Stack) */}
      <section className="rise-container pb-10 sm:pb-12 xl:pb-14">
        <ScrollScaleFrame>
          <div className="relative overflow-hidden rounded-[18px] bg-gradient-to-r from-[#232322] via-[#272726] to-[#1D1D1C] px-6 py-8 text-white shadow-xl sm:px-10 lg:px-12 lg:py-0 xl:px-16">
            <ParallaxDepth
              offset={-24}
              className="pointer-events-none absolute -right-4 -top-6"
            >
              <RiseWatermark
                stroke="#D96B1F"
                strokeWidth={4.5}
                className="h-[220px] w-[220px] opacity-[0.15]"
              />
            </ParallaxDepth>

            <div className="relative grid grid-cols-1 items-center gap-7 lg:min-h-[225px] lg:grid-cols-[310px_1fr_auto] lg:gap-10 xl:min-h-[245px] xl:grid-cols-[340px_1fr_auto]">
              <ParallaxDepth offset={18} className="flex justify-center pt-1 lg:justify-start lg:self-end lg:pt-2">
                <ResearchReportStack />
              </ParallaxDepth>

              <div className="lg:py-9">
                <div className="flex items-center gap-3">
                  <motion.span
                    aria-hidden="true"
                    className="h-[3px] w-8 origin-left rounded-full bg-[#EB6A1B]"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, ease: RISE_EASE }}
                  />
                  <h2 className="text-[25px] font-extrabold tracking-[-0.02em] text-white sm:text-[29px] xl:text-[32px] lg:whitespace-nowrap">
                    {t.publications.heading}
                  </h2>
                </div>
                <p className="mt-2.5 max-w-[560px] text-[14px] leading-[1.55] text-[#DCD7D1] xl:text-[15px]">
                  {t.publications.description}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  {[
                    {
                      to: '/research?kind=Reports',
                      icon: <FileText className="h-3.5 w-3.5 text-white/90" />,
                      label: t.publications.chips.reports,
                    },
                    {
                      to: '/research?kind=Studies',
                      icon: <FileBarChart2 className="h-3.5 w-3.5 text-white/90" />,
                      label: t.publications.chips.studies,
                    },
                    {
                      to: '/research?kind=Briefings',
                      icon: <ClipboardList className="h-3.5 w-3.5 text-white/90" />,
                      label: t.publications.chips.briefings,
                    },
                  ].map((chip) => (
                    <Link
                      key={chip.to}
                      to={chip.to}
                      className="inline-flex items-center gap-2 rounded-[6px] border border-white/45 bg-white/[0.04] px-4 py-1.5 text-[12.5px] font-semibold text-white transition-all duration-150 hover:border-[#F26A1B] hover:bg-[#E85404]/25 xl:px-5 xl:py-2 xl:text-[13px]"
                    >
                      {chip.icon}
                      <span>{chip.label}</span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="flex lg:items-center lg:border-l lg:border-white/15 lg:pl-10">
                <Link
                  to="/research"
                  className="group/pub inline-flex items-center gap-2 rounded-[7px] bg-[#E85404] px-6 py-3 text-[13.5px] font-bold text-white shadow-sm transition-all duration-150 hover:bg-[#CF4700] whitespace-nowrap"
                >
                  <span>{t.publications.cta}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover/pub:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </ScrollScaleFrame>
      </section>

      {/* 6. "In the field" FULL-WIDTH SHOWCASE (Staggered ClipReveal curtains) */}
      <section className="rise-container pb-10 sm:pb-12 xl:pb-14">
        <SectionHeading
          title={t.inTheField.heading}
          linkTo="/media?tab=field"
          linkLabel={t.inTheField.viewAll}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-[1.58fr_1fr_1fr] xl:gap-5">
          {FIELD_ACTIVITIES.map((act, idx) => (
            <ClipReveal key={act.id} delay={0.1 * idx}>
              <Link
                to={`/media?tab=field&region=${act.region}`}
                className="group relative block aspect-[16/8.2] overflow-hidden rounded-[12px] bg-[#E9E2D8] shadow-xs lg:aspect-auto lg:h-[196px] xl:h-[225px] 2xl:h-[255px]"
              >
                <img
                  src={act.image}
                  alt={pickText(act.label, lang)}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/74 via-black/14 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-2">
                  <span className="text-[16px] font-bold text-white drop-shadow-xs xl:text-[18px]">
                    {pickText(act.label, lang)}
                  </span>
                  <span className="translate-x-1 text-white/0 transition-all duration-200 group-hover:translate-x-0 group-hover:text-white">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </ClipReveal>
          ))}
        </div>
      </section>

      {/* 7. "Media Coverage" FULL-BLEED WARM CREAM BAND */}
      <section className="border-y border-[#EFE4D8] bg-[#FDF6EF] py-10 sm:py-12 xl:py-14">
        <div className="rise-container">
          <div className="grid grid-cols-1 gap-7 lg:grid-cols-[310px_1fr] lg:items-start lg:gap-12 xl:grid-cols-[360px_1fr]">
            <div>
              <ScrollReveal y={14}>
                <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#E0580B]">
                  {lang === 'te' ? 'పత్రికల్లో RISE' : 'IN THE PRESS'}
                </p>
              </ScrollReveal>
              <h2 className="mt-2 text-[29px] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#111111] xl:text-[34px]">
                <MaskReveal delay={0.05}>
                  {lang === 'te' ? 'మీడియా కవరేజ్' : 'Media Coverage'}
                </MaskReveal>
              </h2>
              <ScrollReveal delay={0.14} y={16}>
                <p className="mt-3 text-[14px] leading-[1.62] text-[#4E4844]">
                  {lang === 'te'
                    ? 'RISE సర్వేలు మరియు ప్రజా కార్యక్రమాలపై పత్రికలు, ఛానెళ్లు ప్రచురించిన అసలు కథనాలను వీక్షించండి.'
                    : 'Click any press clipping to preview the verified news report, date, and original source link.'}
                </p>
                <Link
                  to="/newsroom"
                  className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#DF5205] hover:text-[#B84000]"
                >
                  <span>{lang === 'te' ? 'అన్ని కథనాలు చూడండి' : 'View all coverage'}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </ScrollReveal>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:gap-5">
              {MEDIA_CLIPPINGS.map((clip, idx) => (
                <ScrollReveal key={clip.id} delay={0.07 * idx} y={20}>
                  <button
                    type="button"
                    onClick={() => setClippingIndex(idx)}
                    aria-label={`Open clipping from ${clip.outlet}: ${pickText(clip.title, lang)}`}
                    className="rise-card-shadow rise-card-shadow-hover group flex w-full cursor-pointer items-center gap-4 overflow-hidden rounded-[12px] border border-[#E9DFD4] bg-white p-3.5 text-left xl:p-4"
                  >
                    <div
                      className={`h-[82px] w-[116px] shrink-0 overflow-hidden rounded-[7px] border border-[#ECE7E0] xl:h-[94px] xl:w-[136px] ${
                        clip.imageTone === 'gray'
                          ? 'bg-[#E3E3E3]'
                          : clip.imageTone === 'white'
                          ? 'bg-white'
                          : 'bg-[#F2ECE4]'
                      }`}
                    >
                      <img
                        src={clip.image}
                        alt={clip.outlet}
                        className={`h-full w-full transition-transform duration-400 group-hover:scale-105 ${
                          clip.imageTone === 'default'
                            ? 'object-cover object-top'
                            : 'object-contain p-0.5'
                        }`}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-wider text-[#DF5205] xl:text-[11px]">
                        <span className="h-1.5 w-1.5 rounded-[1px] bg-[#E85404]" />
                        <span className="truncate">{clip.outlet}</span>
                      </div>
                      <h3 className="mt-1 line-clamp-2 text-[14px] font-bold leading-[1.32] text-[#141214] group-hover:text-[#E85404] xl:text-[15.5px]">
                        {pickText(clip.title, lang)}
                      </h3>
                      <p className="mt-1 text-[11.5px] text-[#6B645E]">
                        {lang === 'te' ? clip.dateTe : clip.date}
                      </p>
                    </div>
                  </button>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. COMPACT LEADERSHIP STRIP — Dr. Praveen Pullata */}
      <section className="rise-container pt-10 sm:pt-12 xl:pt-14">
        <ScrollScaleFrame>
          <div className="flex flex-col items-start gap-6 rounded-[14px] border border-[#E6E2DC] bg-white p-6 rise-card-shadow sm:flex-row sm:items-center xl:gap-8 xl:p-7">
            <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-[#E6DDD2] bg-[#E3E3E3] sm:h-[116px] sm:w-[116px] xl:h-[128px] xl:w-[128px]">
              <img
                src={FOUNDER_PROFILE.portrait}
                alt={pickText(FOUNDER_PROFILE.name, lang)}
                className="h-full w-full object-cover object-top"
              />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#E0580B]">
                  {lang === 'te' ? 'నాయకత్వం' : 'LEADERSHIP'}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FDF0E6] px-2.5 py-0.5 text-[10.5px] font-bold text-[#C84500]">
                  <Award className="h-3 w-3" />
                  {lang === 'te' ? 'వరల్డ్ బుక్ ఆఫ్ రికార్డ్స్ (UK)' : 'World Book of Records (UK)'}
                </span>
              </div>
              <h2 className="mt-1.5 text-[21px] font-extrabold text-[#111111] xl:text-[24px]">
                {pickText(FOUNDER_PROFILE.name, lang)}
              </h2>
              <p className="mt-1 line-clamp-2 max-w-4xl text-[14px] leading-[1.58] text-[#4C4744]">
                {pickText(FOUNDER_PROFILE.bio[0], lang)}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-4 text-[12.5px] font-semibold">
                <a
                  href={SOCIAL_LINKS.x}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[#2E2A27] hover:text-[#E85404]"
                >
                  X Profile <ExternalLink className="h-3 w-3" />
                </a>
                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[#2E2A27] hover:text-[#E85404]"
                >
                  LinkedIn <ExternalLink className="h-3 w-3" />
                </a>
                <a
                  href={SOCIAL_LINKS.teapaw}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[#2E2A27] hover:text-[#E85404]"
                >
                  Post Archive <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>

            <Link
              to="/about#leadership"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-[7px] border border-[#E68A4A] bg-white px-5 py-2.5 text-[13px] font-bold text-[#DF5205] transition-colors hover:border-[#E85404] hover:bg-[#E85404] hover:text-white whitespace-nowrap"
            >
              <span>{lang === 'te' ? 'పూర్తి ప్రొఫైల్' : 'Read full profile'}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </ScrollScaleFrame>
      </section>

      {/* 9. "Newsroom" (Left) + "Photo gallery" (Right) */}
      <section className="rise-container py-10 sm:py-12 xl:py-14">
        <div className="grid grid-cols-1 gap-9 lg:grid-cols-[0.98fr_1.02fr] lg:gap-12">
          <div>
            <SectionHeading
              title={t.newsroom.heading}
              linkTo="/newsroom"
              linkLabel={t.newsroom.viewAll}
            />

            <div className="divide-y divide-[#ECE7E0] border-t border-b border-[#ECE7E0]">
              {NEWSROOM_ITEMS.map((news, idx) => (
                <ScrollReveal key={news.id} delay={0.08 * idx} y={16}>
                  <article
                    onClick={() => setSelectedArticle(news)}
                    className="group flex cursor-pointer items-center gap-4 py-3.5 transition-colors hover:bg-[#FCF9F6] xl:py-4"
                  >
                    <div
                      className={`h-[62px] w-[104px] shrink-0 overflow-hidden rounded-[6px] border border-[#ECE7E0] xl:h-[72px] xl:w-[122px] ${
                        news.image.includes('/client/praveen-pullata')
                          ? 'bg-[#E3E3E3]'
                          : news.image.includes('oktelugu')
                          ? 'bg-white'
                          : 'bg-[#ECE8E2]'
                      }`}
                    >
                      <img
                        src={news.image}
                        alt={pickText(news.title, lang)}
                        className={`h-full w-full transition-transform duration-400 group-hover:scale-105 ${
                          news.image.includes('/client/praveen-pullata') ||
                          news.image.includes('oktelugu')
                            ? 'object-contain'
                            : 'object-cover object-top'
                        }`}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-[14.5px] font-bold leading-[1.3] text-[#141214] transition-colors group-hover:text-[#E85404] xl:text-[16px]">
                        {pickText(news.title, lang)}
                      </h3>
                      <p className="mt-1 text-[11.5px] text-[#5D5752] xl:text-[12px]">
                        <span>{lang === 'te' ? news.typeTe : news.type}</span>
                        <span className="mx-1.5 text-[#A59D96]">·</span>
                        <span>{lang === 'te' ? news.dateTe : news.date}</span>
                      </p>
                    </div>
                    <CircleArrow />
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>

          <div>
            <SectionHeading
              title={t.gallery.heading}
              linkTo="/media?tab=gallery"
              linkLabel={t.gallery.viewAll}
            />

            <div className="grid grid-cols-3 gap-3.5 xl:gap-4">
              {AWARDS_PHOTOS.slice(1, 4).map((photo, idx) => (
                <ClipReveal key={photo.id} delay={0.09 * idx} radius="10px">
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={pickText(photo.caption, lang)}
                    className="group relative block aspect-[4/3.6] w-full cursor-pointer overflow-hidden rounded-[10px] bg-[#201E1D] focus:outline-none focus:ring-2 focus:ring-[#E85404]"
                  >
                    <img
                      src={photo.image}
                      alt={pickText(photo.caption, lang)}
                      className="h-full w-full object-cover object-top transition-transform duration-600 ease-out group-hover:scale-[1.06]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/68 via-transparent to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
                    <span className="absolute bottom-2.5 left-3 right-3 truncate text-left text-[11px] font-semibold text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      {pickText(photo.caption, lang)}
                    </span>
                  </button>
                </ClipReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. "Where we work" AP MAP BANNER (Scrubbed scale-settle) */}
      <section className="rise-container pb-10 sm:pb-12 xl:pb-14">
        <ScrollScaleFrame>
          <div className="rounded-[16px] border border-[#EDE3D6] bg-[#F7F1EA] px-6 py-8 sm:px-9 xl:px-12 xl:py-9">
            <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-[240px_1fr_1.15fr_auto] lg:gap-8">
              <div className="lg:border-r lg:border-[#E2D6C7] lg:pr-7">
                <h2 className="text-[24px] font-extrabold tracking-[-0.02em] text-[#141214] xl:text-[26px]">
                  {t.regions.heading}
                </h2>
                <p className="mt-2 text-[13.5px] leading-[1.58] text-[#4C4744]">
                  {t.regions.description}
                </p>
              </div>

              <div className="flex justify-center">
                <AndhraPradeshMap
                  activeRegion={activeRegion}
                  onHoverRegion={setActiveRegion}
                  onSelectRegion={(r) => navigate(`/regions?region=${r}`)}
                  className="w-full max-w-[270px] xl:max-w-[300px]"
                />
              </div>

              <div className="space-y-3">
                {regionRows.map((reg) => {
                  const isActive = activeRegion === reg.key;
                  return (
                    <button
                      key={reg.key}
                      type="button"
                      onMouseEnter={() => setActiveRegion(reg.key)}
                      onMouseLeave={() => setActiveRegion(null)}
                      onClick={() => navigate(`/regions?region=${reg.key}`)}
                      className={`group flex w-full cursor-pointer items-start gap-2.5 rounded-lg px-2.5 py-1.5 text-left transition-colors ${
                        isActive ? 'bg-white/80' : 'hover:bg-white/55'
                      }`}
                    >
                      <MapPin
                        className={`mt-0.5 h-[19px] w-[19px] shrink-0 transition-transform ${
                          isActive ? 'scale-110 text-[#DF4D05]' : 'text-[#EA7B2A]'
                        }`}
                        strokeWidth={2}
                        fill={isActive ? '#FDE4D2' : '#FCE9D8'}
                      />
                      <div>
                        <div className="text-[14.5px] font-bold text-[#141214] group-hover:text-[#E85404] xl:text-[15.5px]">
                          {reg.name}
                        </div>
                        <div className="text-[12px] text-[#554F4A]">{reg.desc}</div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="flex lg:justify-end">
                <Link
                  to="/regions"
                  className="inline-flex items-center gap-2 rounded-[7px] border border-[#E68A4A] bg-white px-5 py-2.5 text-[13px] font-bold text-[#DF5205] shadow-2xs transition-all duration-150 hover:border-[#E85404] hover:bg-[#E85404] hover:text-white whitespace-nowrap"
                >
                  <span>{t.regions.cta}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-3.5 border-t border-[#E6DACB] pt-5 md:grid-cols-3 xl:gap-4">
              {regionHighlights.map((rh, idx) => {
                const info = REGIONS.find((r) => r.key === rh.key)!;
                return (
                  <ScrollReveal key={rh.key} delay={0.07 * idx} y={14}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveRegion(rh.key)}
                      onMouseLeave={() => setActiveRegion(null)}
                      onClick={() => setSelectedArticle(rh.update)}
                      className="group w-full cursor-pointer rounded-lg border border-[#E9DDD0] bg-white/90 px-4 py-3.5 text-left transition-all hover:border-[#E85404] hover:bg-white"
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-[#DF5205]">
                        <span>{pickText(info.name, lang)}</span>
                        <span className="font-medium text-[#6C645D]">{rh.date}</span>
                      </div>
                      <p className="mt-1 line-clamp-2 text-[13px] font-semibold leading-[1.4] text-[#1A1816] group-hover:text-[#E85404]">
                        {rh.title}
                      </p>
                    </button>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </ScrollScaleFrame>
      </section>

      {/* 11. "Be part of the mission" / "Get updates" BANNER */}
      <section className="rise-container pb-12 sm:pb-14">
        <ScrollScaleFrame>
          <div className="grid grid-cols-1 overflow-hidden rounded-[16px] border border-[#E6E2DC] bg-white rise-card-shadow md:grid-cols-[0.88fr_1.12fr]">
            <div className="flex flex-col justify-center bg-[#E85404] px-8 py-7 text-white xl:px-10 xl:py-8">
              <h2 className="text-[22px] font-extrabold tracking-[-0.015em] xl:text-[25px]">
                {lang === 'te' ? 'ఈ ప్రయాణంలో భాగస్వాములు అవ్వండి' : 'Be part of the mission'}
              </h2>
              <p className="mt-2 max-w-md text-[13.5px] leading-[1.58] text-white/90">
                {lang === 'te'
                  ? 'వాలంటీర్‌గా చేరండి లేదా మీ జిల్లాలోని కార్యక్రమాలకు మద్దతు ఇవ్వండి.'
                  : 'Volunteer across Andhra Pradesh, contribute to research, or support local outreach camps.'}
              </p>
              <div className="mt-5">
                <Link
                  to="/get-involved"
                  className="inline-flex items-center gap-2 rounded-[7px] bg-white px-5 py-2.5 text-[13px] font-bold text-[#D94F04] transition-transform hover:scale-[1.02]"
                >
                  <span>{lang === 'te' ? 'వాలంటీర్‌గా చేరండి' : 'Join / Volunteer'}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="flex flex-col justify-center bg-[#FCF9F6] px-8 py-7 xl:px-10 xl:py-8">
              <h3 className="text-[18px] font-extrabold text-[#141214] xl:text-[20px]">
                {lang === 'te' ? 'తాజా సర్వేలు & అప్‌డేట్‌లు పొందండి' : 'Get updates on surveys & events'}
              </h3>
              <p className="mt-1.5 text-[13.5px] text-[#554F4A]">
                {lang === 'te'
                  ? 'కొత్త నివేదికలు, వైద్య శిబిరాలు మరియు ప్రజా సంభాషణల సమాచారం నేరుగా పొందండి.'
                  : 'Stay informed on upcoming community programmes, published briefings, and press releases.'}
              </p>
              {notified ? (
                <div className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#FDF0E6] px-3.5 py-2 text-[13px] font-semibold text-[#C84500]">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>
                    {lang === 'te'
                      ? `${notifyEmail} విజయవంతంగా నమోదైంది.`
                      : `Subscribed ${notifyEmail} for RISE updates.`}
                  </span>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (notifyEmail.trim()) setNotified(true);
                  }}
                  className="mt-4 flex flex-col gap-2.5 sm:flex-row"
                >
                  <input
                    type="email"
                    required
                    value={notifyEmail}
                    onChange={(e) => setNotifyEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="min-w-0 flex-1 rounded-[7px] border border-[#D8D0C6] bg-white px-4 py-2.5 text-[14px] focus:border-[#E85404] focus:outline-none focus:ring-2 focus:ring-[#E85404]/15"
                  />
                  <button
                    type="submit"
                    className="cursor-pointer rounded-[7px] bg-[#242423] px-6 py-2.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#E85404] whitespace-nowrap"
                  >
                    {lang === 'te' ? 'సబ్‌స్క్రైబ్' : 'Get updates'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </ScrollScaleFrame>
      </section>

      {/* Modals */}
      <ArticleModal item={selectedArticle} onClose={() => setSelectedArticle(null)} />
      <LightboxModal
        photos={[...AWARDS_PHOTOS.slice(1, 4), ...GALLERY_PHOTOS]}
        activeIndex={lightboxIndex}
        onChangeIndex={setLightboxIndex}
      />
      <ClippingModal
        clippings={MEDIA_CLIPPINGS}
        activeIndex={clippingIndex}
        onChangeIndex={setClippingIndex}
      />
    </div>
  );
};
