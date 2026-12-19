import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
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

const SectionHeading: React.FC<{
  title: string;
  linkTo: string;
  linkLabel: string;
  extra?: React.ReactNode;
}> = ({ title, linkTo, linkLabel, extra }) => (
  <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex items-center gap-2.5">
        <span className="h-[21px] w-[4px] rounded-[1px] bg-[#E85404]" aria-hidden="true" />
        <h2 className="text-[20px] font-extrabold tracking-[-0.02em] text-[#111111] sm:text-[22px]">
          {title}
        </h2>
      </div>
      {extra}
    </div>
    <Link
      to={linkTo}
      className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#DF5205] transition-colors hover:text-[#B84000] whitespace-nowrap"
    >
      {linkLabel}
      <ArrowRight className="h-3.5 w-3.5" />
    </Link>
  </div>
);

export const HomePage: React.FC = () => {
  const { lang, t } = useLanguage();
  const navigate = useNavigate();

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
  // Distinct ranking order for "Most viewed" tab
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

  // Compact regional highlights underneath the AP map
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
      {/* 1. HERO SECTION (Exact RISE diagonal orange ribbon + interactive multi-slide AP field carousel) */}
      <section
        className="relative overflow-hidden border-b border-[#EFE9E2] bg-[#FDF8F6]"
        onMouseEnter={() => setHeroPaused(true)}
        onMouseLeave={() => setHeroPaused(false)}
        aria-roledescription="carousel"
        aria-label="RISE field highlights"
      >
        {/* Right-side full-bleed carousel photo with crisp diagonal cut + orange slash on desktop */}
        <div
          className="relative hidden lg:block lg:absolute lg:inset-y-0 lg:right-0 lg:w-[63%]"
        >
          {/* Solid diagonal orange accent ribbon right along the cut */}
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#F48A18] via-[#EE630D] to-[#DF4D05]"
            style={{ clipPath: 'polygon(16.6% 0, 100% 0, 100% 100%, 2.1% 100%)' }}
            aria-hidden="true"
          />
          {/* Carousel slide container */}
          <div
            className="absolute inset-0 overflow-hidden bg-gradient-to-br from-[#F7EFE6] via-[#EFE0CE] to-[#DFC8AF]"
            style={{ clipPath: 'polygon(18.1% 0, 100% 0, 100% 100%, 3.6% 100%)' }}
          >
            {HERO_SLIDES.map((slide, idx) =>
              slide.isPortrait ? (
                <div
                  key={slide.id}
                  className={`absolute inset-0 transition-opacity duration-700 ${
                    idx === slideIdx ? 'opacity-100' : 'opacity-0 pointer-events-none'
                  }`}
                >
                  {/* Warm sunlit Andhra Pradesh community backdrop gently softened behind the founder portrait */}
                  {slide.backdropImage && (
                    <img
                      src={slide.backdropImage}
                      alt=""
                      aria-hidden="true"
                      className="absolute inset-0 h-full w-full scale-[1.04] object-cover object-right opacity-[0.22] blur-[2px] saturate-[0.9]"
                    />
                  )}
                  <div
                    className="absolute inset-0 bg-gradient-to-r from-[#F9F0E6]/92 via-[#F3E3D1]/65 to-[#E5C6A7]/48"
                    aria-hidden="true"
                  />
                  {/* Soft radial golden glow behind portrait */}
                  <div
                    className="absolute right-[16%] top-[44%] h-[340px] w-[340px] -translate-y-1/2 rounded-full bg-[#FFF7ED]/75 blur-2xl"
                    aria-hidden="true"
                  />
                  {/* Subtle RISE brand watermark accent */}
                  <RiseWatermark
                    stroke="#E86A1C"
                    strokeWidth={3.5}
                    className="pointer-events-none absolute right-[8%] top-[10%] h-[190px] w-[190px] opacity-[0.14]"
                  />
                  {/* High-resolution authentic client portrait cutout (1412×1418 native PNG, zero distortion) */}
                  <img
                    src={slide.image}
                    alt={pickText(slide.alt, lang)}
                    className="absolute bottom-0 right-[12%] h-[96%] w-auto max-w-[68%] object-contain object-bottom drop-shadow-[0_14px_30px_rgba(32,18,8,0.22)] xl:right-[15%]"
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
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/22 via-transparent to-transparent" />
          </div>

          {/* Subtle carousel controls: bottom-left pill dots + prev/next inside image */}
          <div className="absolute bottom-4 left-[14%] z-20 flex items-center gap-2 rounded-full bg-black/35 px-2.5 py-1.5 backdrop-blur-xs">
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

          {/* Bottom-right live location pill synced with active carousel slide */}
          <div className="absolute bottom-4 right-5 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/60 bg-white/92 px-3 py-1 text-[11.5px] font-semibold text-[#1E1C1B] shadow-sm backdrop-blur-sm">
            <MapPin className="h-3.5 w-3.5 text-[#E85404]" strokeWidth={2.2} />
            <span>{pickText(currentSlide.location, lang)}</span>
          </div>
        </div>

        {/* Left Cream Copy Panel (pointer-events-none on full-width wrapper so Hero carousel controls remain clickable) */}
        <div className="rise-container pointer-events-none relative z-10">
          <div className="pointer-events-auto relative flex flex-col justify-center py-11 sm:py-12 lg:min-h-[415px] lg:w-[44%] lg:py-12 lg:pr-6">
            <RiseWatermark
              stroke="#E79355"
              strokeWidth={4}
              className="pointer-events-none absolute -right-10 top-[48%] hidden h-[165px] w-[165px] -translate-y-1/2 opacity-[0.16] lg:block"
            />

            <p className="relative text-[11.5px] font-bold uppercase tracking-[0.13em] text-[#E0580B] sm:text-[12px]">
              {t.hero.eyebrow}
            </p>

            <h1 className="relative mt-3.5 text-[38px] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#111111] sm:text-[46px] lg:text-[47px]">
              <span className="block">{t.hero.titleLine1}</span>
              <span className="block">{t.hero.titleLine2}</span>
              <span className="block">
                {t.hero.titleLine3Prefix}
                <span className="text-[#E85404]">{t.hero.titleLine3Highlight}</span>
              </span>
            </h1>

            <p className="relative mt-4 max-w-[400px] text-[14.5px] leading-[1.6] text-[#3F3A37]">
              {t.hero.description}
            </p>

            <div className="relative mt-6 flex flex-wrap items-center gap-3">
              <Link
                to="/work"
                className="inline-flex items-center gap-2 rounded-[7px] bg-[#E85404] px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-xs transition-all duration-150 hover:bg-[#CF4700] hover:shadow-md"
              >
                <span>{t.hero.ctaPrimary}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center rounded-[7px] border border-[#C8C2BA] bg-white px-5 py-2.5 text-[13.5px] font-semibold text-[#181615] transition-all duration-150 hover:border-[#181615] hover:bg-[#FAF7F4]"
              >
                {t.hero.ctaSecondary}
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile / Tablet stacked hero carousel */}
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
      </section>

      {/* 2. LATEST ANNOUNCEMENT TICKER (Seamless RISE-styled orange marquee pausing on hover) */}
      <section
        className="rise-ticker-wrap flex items-stretch overflow-hidden border-b border-[#D24A03] bg-[#E85404] text-white"
        aria-label="Latest RISE announcements"
      >
        <div className="z-10 flex shrink-0 items-center gap-2 bg-white px-4 py-2 text-[12px] font-extrabold text-[#141214] shadow-xs sm:px-5">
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

      {/* 3. "What RISE works on" HORIZONTAL STRIP */}
      <section className="border-b border-[#EAE5DE] bg-white">
        <div className="rise-container py-6">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-[0.68fr_1fr_1fr_1fr] lg:items-center lg:gap-0">
            <div className="lg:pr-5">
              <h2 className="text-[20px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#141214]">
                <span className="block">{t.pillars.headingLine1}</span>
                <span className="block">{t.pillars.headingLine2}</span>
              </h2>
            </div>

            {[
              {
                to: '/work?pillar=research',
                icon: <PillarResearchIcon className="h-11 w-11 shrink-0" />,
                title: t.pillars.research.title,
                desc: t.pillars.research.desc,
              },
              {
                to: '/work?pillar=consulting',
                icon: <PillarConsultingIcon className="h-11 w-11 shrink-0" />,
                title: t.pillars.consulting.title,
                desc: t.pillars.consulting.desc,
              },
              {
                to: '/work?pillar=management',
                icon: <PillarManagementIcon className="h-11 w-11 shrink-0" />,
                title: t.pillars.management.title,
                desc: t.pillars.management.desc,
              },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="group flex items-start gap-3.5 transition-colors lg:border-l lg:border-[#E5C1A3] lg:px-6"
              >
                <div className="transition-transform duration-200 group-hover:scale-105">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-[16px] font-bold text-[#141214] transition-colors group-hover:text-[#E85404]">
                    {item.title}
                  </h3>
                  <p className="mt-1 max-w-[200px] text-[12px] leading-[1.45] text-[#4E4946]">
                    {item.desc}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. "Latest from RISE" WITH "Latest" / "Most viewed" TABS */}
      <section className="rise-container py-9 sm:py-10">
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
                className={`cursor-pointer rounded-full px-3 py-1 transition-colors ${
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
                className={`cursor-pointer rounded-full px-3 py-1 transition-colors ${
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

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.06fr_1fr]">
          {/* Left Featured Card */}
          <article
            onClick={() => setSelectedArticle(featuredUpdate)}
            className="rise-card-shadow rise-card-shadow-hover group flex cursor-pointer flex-col overflow-hidden rounded-[12px] border border-[#E6E2DC] bg-white"
          >
            <div className="relative aspect-[16/9.2] w-full overflow-hidden bg-[#F2ECE4]">
              <img
                src={featuredUpdate.image}
                alt={pickText(featuredUpdate.title, lang)}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute bottom-3 left-4 rounded-[5px] bg-white px-3 py-1 text-[11.5px] font-bold text-[#DF5205] shadow-sm">
                {lang === 'te' ? featuredUpdate.categoryTe : featuredUpdate.category}
              </span>
            </div>

            <div className="flex flex-1 items-end justify-between gap-4 px-5 py-4">
              <div>
                <h3 className="text-[20px] font-extrabold leading-[1.2] tracking-[-0.015em] text-[#141214] transition-colors group-hover:text-[#E85404] sm:text-[21px]">
                  {pickText(featuredUpdate.title, lang)}
                </h3>
                <p className="mt-1.5 max-w-[390px] text-[13.5px] leading-[1.5] text-[#4C4744]">
                  {pickText(featuredUpdate.summary, lang)}
                </p>
              </div>
              <CircleArrow className="mb-0.5" />
            </div>
          </article>

          {/* Right 3 Stacked Compact Cards (reorders cleanly on tab switch) */}
          <div className="flex flex-col justify-between gap-4">
            {visibleSecondary.map((item) => (
              <article
                key={item.id}
                onClick={() => setSelectedArticle(item)}
                className="rise-card-shadow rise-card-shadow-hover group flex flex-1 cursor-pointer items-center gap-4 overflow-hidden rounded-[12px] border border-[#E6E2DC] bg-white p-2.5 pr-4"
              >
                <div
                  className={`h-[92px] w-[132px] shrink-0 overflow-hidden rounded-[8px] border border-[#ECE7E0] sm:h-[98px] sm:w-[152px] ${
                    item.image.includes('hmtv_sompeta') ? 'bg-white' : 'bg-[#F2ECE4]'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={pickText(item.title, lang)}
                    className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.04] ${
                      item.image.includes('hmtv_sompeta') ? 'object-contain p-1' : 'object-cover object-top'
                    }`}
                  />
                </div>

                <div className="min-w-0 flex-1 py-1">
                  <div className="flex flex-wrap items-center gap-1.5 text-[11.5px]">
                    <span className="font-bold text-[#DF5205]">
                      {lang === 'te' ? item.categoryTe : item.category}
                    </span>
                    <span className="text-[#9E9790]">·</span>
                    <span className="text-[#5C5652]">
                      {lang === 'te' ? item.dateTe : item.date}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-[15px] font-bold leading-[1.3] text-[#141214] transition-colors group-hover:text-[#E85404] sm:text-[16px]">
                    {pickText(item.title, lang)}
                  </h3>
                </div>

                <CircleArrow />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. "Research & publications" DARK CHARCOAL BANNER */}
      <section className="rise-container pb-9 sm:pb-10">
        <div className="relative overflow-hidden rounded-[16px] bg-gradient-to-r from-[#232322] via-[#272726] to-[#1D1D1C] px-6 py-7 text-white shadow-lg sm:px-10 lg:px-11 lg:py-0">
          <RiseWatermark
            stroke="#D96B1F"
            strokeWidth={4.5}
            className="pointer-events-none absolute -right-6 -top-4 h-[190px] w-[190px] opacity-[0.14]"
          />

          <div className="relative grid grid-cols-1 items-center gap-7 lg:min-h-[205px] lg:grid-cols-[295px_1fr_auto] lg:gap-8">
            <div className="flex justify-center pt-1 lg:justify-start lg:self-end lg:pt-2">
              <ResearchReportStack />
            </div>

            <div className="lg:py-8">
              <div className="flex items-center gap-3">
                <span className="h-[3px] w-7 rounded-full bg-[#EB6A1B]" aria-hidden="true" />
                <h2 className="text-[24px] font-extrabold tracking-[-0.02em] text-white sm:text-[27px]">
                  {t.publications.heading}
                </h2>
              </div>
              <p className="mt-2 max-w-[430px] text-[13.5px] leading-[1.55] text-[#DCD7D1]">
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
                    className="inline-flex items-center gap-2 rounded-[6px] border border-white/45 bg-white/[0.04] px-4 py-1.5 text-[12.5px] font-semibold text-white transition-all duration-150 hover:border-[#F26A1B] hover:bg-[#E85404]/25"
                  >
                    {chip.icon}
                    <span>{chip.label}</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="flex lg:items-center lg:border-l lg:border-white/15 lg:pl-8">
              <Link
                to="/research"
                className="inline-flex items-center gap-2 rounded-[7px] bg-[#E85404] px-5 py-2.5 text-[13px] font-bold text-white shadow-sm transition-all duration-150 hover:bg-[#CF4700] whitespace-nowrap"
              >
                <span>{t.publications.cta}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. "In the field" SECTION */}
      <section className="rise-container pb-9 sm:pb-10">
        <SectionHeading
          title={t.inTheField.heading}
          linkTo="/media?tab=field"
          linkLabel={t.inTheField.viewAll}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-[1.58fr_1fr_1fr]">
          {FIELD_ACTIVITIES.map((act) => (
            <Link
              key={act.id}
              to={`/media?tab=field&region=${act.region}`}
              className="group relative aspect-[16/8.2] overflow-hidden rounded-[12px] bg-[#E9E2D8] shadow-xs lg:aspect-auto lg:h-[174px]"
            >
              <img
                src={act.image}
                alt={pickText(act.label, lang)}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/72 via-black/15 to-transparent" />
              <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-2">
                <span className="text-[15.5px] font-bold text-white drop-shadow-xs">
                  {pickText(act.label, lang)}
                </span>
                <span className="translate-x-1 text-white/0 transition-all duration-200 group-hover:translate-x-0 group-hover:text-white">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 7. "Media Coverage" PRESS CLIPPINGS BAND (RISE warm cream aesthetic + interactive ClippingModal) */}
      <section className="border-y border-[#EFE4D8] bg-[#FDF6EF] py-9 sm:py-10">
        <div className="rise-container">
          <div className="grid grid-cols-1 gap-7 lg:grid-cols-[270px_1fr] lg:items-start lg:gap-10">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#E0580B]">
                {lang === 'te' ? 'పత్రికల్లో RISE' : 'IN THE PRESS'}
              </p>
              <h2 className="mt-2 text-[28px] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#111111]">
                {lang === 'te' ? 'మీడియా కవరేజ్' : 'Media Coverage'}
              </h2>
              <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[#4E4844]">
                {lang === 'te'
                  ? 'RISE సర్వేలు మరియు ప్రజా కార్యక్రమాలపై పత్రికలు, ఛానెళ్లు ప్రచురించిన అసలు కథనాలను వీక్షించండి.'
                  : 'Click any press clipping to preview the verified news report, date, and original source link.'}
              </p>
              <Link
                to="/newsroom"
                className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-bold text-[#DF5205] hover:text-[#B84000]"
              >
                <span>{lang === 'te' ? 'అన్ని కథనాలు చూడండి' : 'View all coverage'}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {MEDIA_CLIPPINGS.map((clip, idx) => (
                <button
                  key={clip.id}
                  type="button"
                  onClick={() => setClippingIndex(idx)}
                  aria-label={`Open clipping from ${clip.outlet}: ${pickText(clip.title, lang)}`}
                  className="rise-card-shadow rise-card-shadow-hover group flex cursor-pointer items-center gap-3.5 overflow-hidden rounded-[12px] border border-[#E9DFD4] bg-white p-3 text-left"
                >
                  <div
                    className={`h-[78px] w-[108px] shrink-0 overflow-hidden rounded-[7px] border border-[#ECE7E0] ${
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
                      className={`h-full w-full transition-transform duration-300 group-hover:scale-105 ${
                        clip.imageTone === 'default'
                          ? 'object-cover object-top'
                          : 'object-contain p-0.5'
                      }`}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-wider text-[#DF5205]">
                      <span className="h-1.5 w-1.5 rounded-[1px] bg-[#E85404]" />
                      <span className="truncate">{clip.outlet}</span>
                    </div>
                    <h3 className="mt-1 line-clamp-2 text-[13.5px] font-bold leading-[1.3] text-[#141214] group-hover:text-[#E85404]">
                      {pickText(clip.title, lang)}
                    </h3>
                    <p className="mt-1 text-[11px] text-[#6B645E]">
                      {lang === 'te' ? clip.dateTe : clip.date}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. COMPACT LEADERSHIP STRIP — Dr. Praveen Pullata */}
      <section className="rise-container pt-9 sm:pt-10">
        <div className="flex flex-col items-start gap-6 rounded-[14px] border border-[#E6E2DC] bg-white p-5 rise-card-shadow sm:flex-row sm:items-center sm:p-6">
          <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-[#E6DDD2] bg-[#E3E3E3] sm:h-[108px] sm:w-[108px]">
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
            <h2 className="mt-1 text-[20px] font-extrabold text-[#111111]">
              {pickText(FOUNDER_PROFILE.name, lang)}
            </h2>
            <p className="mt-1 line-clamp-2 max-w-2xl text-[13.5px] leading-[1.55] text-[#4C4744]">
              {pickText(FOUNDER_PROFILE.bio[0], lang)}
            </p>
            <div className="mt-2.5 flex flex-wrap items-center gap-3 text-[12px] font-semibold">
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
            className="inline-flex shrink-0 items-center gap-1.5 rounded-[7px] border border-[#E68A4A] bg-white px-4 py-2 text-[12.5px] font-bold text-[#DF5205] transition-colors hover:bg-[#E85404] hover:border-[#E85404] hover:text-white whitespace-nowrap"
          >
            <span>{lang === 'te' ? 'పూర్తి ప్రొఫైల్' : 'Read full profile'}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      {/* 9. "Newsroom" (Left) + "Photo gallery" (Right) */}
      <section className="rise-container py-9 sm:py-10">
        <div className="grid grid-cols-1 gap-9 lg:grid-cols-[0.98fr_1.02fr] lg:gap-10">
          <div>
            <SectionHeading
              title={t.newsroom.heading}
              linkTo="/newsroom"
              linkLabel={t.newsroom.viewAll}
            />

            <div className="divide-y divide-[#ECE7E0] border-t border-b border-[#ECE7E0]">
              {NEWSROOM_ITEMS.map((news) => (
                <article
                  key={news.id}
                  onClick={() => setSelectedArticle(news)}
                  className="group flex cursor-pointer items-center gap-3.5 py-3 transition-colors hover:bg-[#FCF9F6]"
                >
                  <div
                    className={`h-[58px] w-[96px] shrink-0 overflow-hidden rounded-[6px] border border-[#ECE7E0] ${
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
                      className={`h-full w-full transition-transform duration-300 group-hover:scale-105 ${
                        news.image.includes('/client/praveen-pullata') ||
                        news.image.includes('oktelugu')
                          ? 'object-contain'
                          : 'object-cover object-top'
                      }`}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[14px] font-bold leading-[1.3] text-[#141214] transition-colors group-hover:text-[#E85404] sm:text-[14.5px]">
                      {pickText(news.title, lang)}
                    </h3>
                    <p className="mt-1 text-[11.5px] text-[#5D5752]">
                      <span>{lang === 'te' ? news.typeTe : news.type}</span>
                      <span className="mx-1.5 text-[#A59D96]">·</span>
                      <span>{lang === 'te' ? news.dateTe : news.date}</span>
                    </p>
                  </div>
                  <CircleArrow />
                </article>
              ))}
            </div>
          </div>

          <div>
            <SectionHeading
              title={t.gallery.heading}
              linkTo="/media?tab=gallery"
              linkLabel={t.gallery.viewAll}
            />

            <div className="grid grid-cols-3 gap-3.5">
              {GALLERY_PHOTOS.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={pickText(photo.caption, lang)}
                  className="group relative aspect-[4/3.6] cursor-pointer overflow-hidden rounded-[10px] bg-[#ECE6DE] focus:outline-none focus:ring-2 focus:ring-[#E85404]"
                >
                  <img
                    src={photo.image}
                    alt={pickText(photo.caption, lang)}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
                  <span className="absolute bottom-2 left-2.5 right-2.5 truncate text-left text-[11px] font-semibold text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    {pickText(photo.location, lang)}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. "Where we work" REGIONAL BANNER + AP MAP + DISTRICT UPDATES */}
      <section className="rise-container pb-9 sm:pb-10">
        <div className="rounded-[14px] border border-[#EDE3D6] bg-[#F7F1EA] px-6 py-7 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-[200px_1fr_1.1fr_auto] lg:gap-6">
            <div className="lg:border-r lg:border-[#E2D6C7] lg:pr-6">
              <h2 className="text-[22px] font-extrabold tracking-[-0.02em] text-[#141214]">
                {t.regions.heading}
              </h2>
              <p className="mt-2 text-[13px] leading-[1.55] text-[#4C4744]">
                {t.regions.description}
              </p>
            </div>

            <div className="flex justify-center">
              <AndhraPradeshMap
                activeRegion={activeRegion}
                onHoverRegion={setActiveRegion}
                onSelectRegion={(r) => navigate(`/regions?region=${r}`)}
                className="w-full max-w-[235px]"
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
                    className={`group flex w-full cursor-pointer items-start gap-2.5 rounded-lg px-2 py-1 text-left transition-colors ${
                      isActive ? 'bg-white/75' : 'hover:bg-white/55'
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
                      <div className="text-[14px] font-bold text-[#141214] group-hover:text-[#E85404]">
                        {reg.name}
                      </div>
                      <div className="text-[11.5px] text-[#554F4A]">{reg.desc}</div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex lg:justify-end">
              <Link
                to="/regions"
                className="inline-flex items-center gap-2 rounded-[7px] border border-[#E68A4A] bg-white px-5 py-2.5 text-[12.5px] font-bold text-[#DF5205] shadow-2xs transition-all duration-150 hover:border-[#E85404] hover:bg-[#E85404] hover:text-white whitespace-nowrap"
              >
                <span>{t.regions.cta}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* District-by-district dated update row (inspired by reference site's "Across the state") */}
          <div className="mt-6 grid grid-cols-1 gap-3 border-t border-[#E6DACB] pt-5 md:grid-cols-3">
            {regionHighlights.map((rh) => {
              const info = REGIONS.find((r) => r.key === rh.key)!;
              return (
                <button
                  key={rh.key}
                  type="button"
                  onMouseEnter={() => setActiveRegion(rh.key)}
                  onMouseLeave={() => setActiveRegion(null)}
                  onClick={() => setSelectedArticle(rh.update)}
                  className="group cursor-pointer rounded-lg border border-[#E9DDD0] bg-white/85 px-4 py-3 text-left transition-all hover:border-[#E85404] hover:bg-white"
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-[#DF5205]">
                    <span>{pickText(info.name, lang)}</span>
                    <span className="font-medium text-[#6C645D]">{rh.date}</span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-[12.5px] font-semibold leading-[1.4] text-[#1A1816] group-hover:text-[#E85404]">
                    {rh.title}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 11. COMPACT "BE PART OF THE MISSION" & "GET UPDATES" CTA BANNER */}
      <section className="rise-container pb-11 sm:pb-12">
        <div className="grid grid-cols-1 overflow-hidden rounded-[14px] border border-[#E6E2DC] bg-white rise-card-shadow md:grid-cols-[0.9fr_1.1fr]">
          <div className="flex flex-col justify-center bg-[#E85404] px-7 py-6 text-white">
            <h2 className="text-[21px] font-extrabold tracking-[-0.015em]">
              {lang === 'te' ? 'ఈ ప్రయాణంలో భాగస్వాములు అవ్వండి' : 'Be part of the mission'}
            </h2>
            <p className="mt-1.5 text-[13px] leading-[1.55] text-white/90">
              {lang === 'te'
                ? 'వాలంటీర్‌గా చేరండి లేదా మీ జిల్లాలోని కార్యక్రమాలకు మద్దతు ఇవ్వండి.'
                : 'Volunteer across Andhra Pradesh, contribute to research, or support local outreach camps.'}
            </p>
            <div className="mt-4">
              <Link
                to="/get-involved"
                className="inline-flex items-center gap-2 rounded-[7px] bg-white px-4 py-2 text-[13px] font-bold text-[#D94F04] transition-transform hover:scale-[1.02]"
              >
                <span>{lang === 'te' ? 'వాలంటీర్‌గా చేరండి' : 'Join / Volunteer'}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="flex flex-col justify-center bg-[#FCF9F6] px-7 py-6">
            <h3 className="text-[17px] font-extrabold text-[#141214]">
              {lang === 'te' ? 'తాజా సర్వేలు & అప్‌డేట్‌లు పొందండి' : 'Get updates on surveys & events'}
            </h3>
            <p className="mt-1 text-[13px] text-[#554F4A]">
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
                  className="min-w-0 flex-1 rounded-[7px] border border-[#D8D0C6] bg-white px-3.5 py-2 text-[13.5px] focus:border-[#E85404] focus:outline-none focus:ring-2 focus:ring-[#E85404]/15"
                />
                <button
                  type="submit"
                  className="cursor-pointer rounded-[7px] bg-[#242423] px-5 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#E85404] whitespace-nowrap"
                >
                  {lang === 'te' ? 'సబ్‌స్క్రైబ్' : 'Get updates'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Modals */}
      <ArticleModal item={selectedArticle} onClose={() => setSelectedArticle(null)} />
      <LightboxModal
        photos={GALLERY_PHOTOS}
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
