import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Award, Building2, ExternalLink, Linkedin } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { VerificationPill } from '../components/VerificationPill';
import { FacebookIcon, InstagramIcon, XSocialIcon, YouTubeIcon } from '../components/BrandIcons';
import { LightboxModal } from '../components/Modals';
import {
  ClipReveal,
  MaskReveal,
  ScrollRuleDraw,
  SectionRule,
  SpotlightCard,
} from '../components/MotionPrimitives';
import { AWARDS_GALLERY, FOUNDER_DATA, pick } from '../data/blueprintData';
import { useLanguage } from '../context/LanguageContext';
import { SITE_CONFIG } from '../config/siteFlags';

export const FounderPage: React.FC = () => {
  const { lang, localePath } = useLanguage();
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow={lang === 'te' ? 'వ్యవస్థాపకుల ప్రొఫైల్' : 'Founder & Leadership'}
        title={pick(FOUNDER_DATA.name, lang)}
        description={pick(FOUNDER_DATA.role, lang)}
        breadcrumb={lang === 'te' ? 'వ్యవస్థాపకులు' : 'Founder'}
        ctaLabel={lang === 'te' ? 'వ్యవస్థాపకుల బ్రీఫింగ్ కోరండి' : 'Request Founder Briefing'}
        ctaTo="/contact?scope=founder-briefing"
      />

      {/* Executive Profile Spread */}
      <section className="border-b border-[#E2E5EC] py-16 lg:py-20">
        <div className="rise-container">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            {/* Portrait Card */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#DFD0B2] bg-[#0B1D3A] p-3 shadow-xl">
                <img
                  src={FOUNDER_DATA.portraitSquare}
                  alt={pick(FOUNDER_DATA.name, lang)}
                  className="aspect-square w-full rounded-xl object-cover object-top"
                />
                <div className="p-4 text-white">
                  <p className="text-[18px] font-bold">{pick(FOUNDER_DATA.name, lang)}</p>
                  <p className="mt-1 text-[13px] text-[#E3CFA4]">{pick(FOUNDER_DATA.role, lang)}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/15 pt-4">
                    <a
                      href={SITE_CONFIG.contact.socials.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-white/20 px-2.5 py-1.5 text-[11.5px] font-semibold text-white hover:border-[#CFA962] hover:text-[#CFA962]"
                    >
                      <FacebookIcon className="h-3.5 w-3.5" />
                      Facebook
                    </a>
                    <a
                      href={SITE_CONFIG.contact.socials.x}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-white/20 px-2.5 py-1.5 text-[11.5px] font-semibold text-white hover:border-[#CFA962] hover:text-[#CFA962]"
                    >
                      <XSocialIcon className="h-3 w-3" />
                      X
                    </a>
                    <a
                      href={SITE_CONFIG.contact.socials.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-white/20 px-2.5 py-1.5 text-[11.5px] font-semibold text-white hover:border-[#CFA962] hover:text-[#CFA962]"
                    >
                      <InstagramIcon className="h-3.5 w-3.5" />
                      Instagram
                    </a>
                    <a
                      href={SITE_CONFIG.contact.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-white/20 px-2.5 py-1.5 text-[11.5px] font-semibold text-white hover:border-[#CFA962] hover:text-[#CFA962]"
                    >
                      <Linkedin className="h-3.5 w-3.5" />
                      LinkedIn
                    </a>
                    <a
                      href={SITE_CONFIG.contact.socials.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-white/20 px-2.5 py-1.5 text-[11.5px] font-semibold text-white hover:border-[#CFA962] hover:text-[#CFA962]"
                    >
                      <YouTubeIcon className="h-3.5 w-3.5" />
                      YouTube
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Bio & Guiding Philosophy */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2.5">
                <SectionRule />
                <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#B8924A]">
                  {lang === 'te' ? 'ప్రస్థానం & దృష్టికోణం' : 'Executive Biography'}
                </span>
              </div>

              <blockquote className="mt-5 rounded-xl border-l-4 border-[#B8924A] bg-[#F5EFE3]/60 px-6 py-5 text-[20px] font-semibold leading-snug text-[#0B1D3A] sm:text-[23px]">
                “{pick(FOUNDER_DATA.quote, lang)}”
              </blockquote>

              <div className="mt-6 space-y-4 text-[16px] leading-[1.78] text-[#3C434F]">
                {FOUNDER_DATA.bio.map((p, idx) => (
                  <p key={idx}>{pick(p, lang)}</p>
                ))}
              </div>

              {/* Four Core Values */}
              <div className="mt-8 grid grid-cols-2 gap-3.5">
                {FOUNDER_DATA.coreValues.map((val, idx) => (
                  <div
                    key={val.en}
                    className="rounded-xl border border-[#DCE1EA] bg-[#F7F6F3] px-4 py-3.5"
                  >
                    <span className="font-mono text-[11px] font-bold text-[#B8924A]">
                      0{idx + 1}
                    </span>
                    <p className="mt-1 text-[14px] font-bold text-[#0B1D3A]">
                      {pick(val, lang)}
                    </p>
                  </div>
                ))}
              </div>

              {/* Verified Non-Partisan Civic Statement (OneIndia Telugu, 23 Oct 2025) */}
              <div className="mt-8 flex flex-col gap-4 overflow-hidden rounded-2xl border border-[#DFD0B2] bg-[#FAF7F0] p-5 sm:flex-row sm:items-center">
                <img
                  src="/images/media/oneindia_tuni.webp"
                  alt="OneIndia Telugu civic safety report featuring Dr. Praveen Pullata"
                  className="h-24 w-full shrink-0 rounded-xl object-cover object-top sm:h-24 sm:w-36"
                  loading="lazy"
                />
                <div>
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#B8924A]">
                    OneIndia Telugu · 23 Oct 2025
                  </p>
                  <p className="mt-1 text-[13.5px] italic leading-relaxed text-[#0B1D3A]">
                    {lang === 'te'
                      ? '“రాజకీయాలకు అతీతంగా పరిశీలించండి. ఆంధ్రప్రదేశ్ పౌరునిగా స్పందించాల్సిన సమయం ఇదే.”'
                      : '“Non-Political and a Responsible Post — please examine this beyond party lines.”'}
                  </p>
                  <a
                    href="https://telugu.oneindia.com/news/andhra-pradesh/survey-expert-praveen-pullata-key-suggestion-to-cm-chandrababu-on-tuni-kandukuru-incidents-457153.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-[12px] font-semibold text-[#0B1D3A] hover:text-[#B8924A]"
                  >
                    <span>{lang === 'te' ? 'పూర్తి కథనం చదవండి' : 'Read OneIndia report'}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>

              <div className="mt-8">
                <Link
                  to={localePath('/contact?scope=founder-briefing')}
                  className="inline-flex items-center gap-2 rounded-[8px] bg-[#0B1D3A] px-6 py-3.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#142C52]"
                >
                  <span>
                    {lang === 'te'
                      ? 'గోప్యమైన వ్యవస్థాపకుల బ్రీఫింగ్ కోరండి'
                      : 'Request Confidential Founder Briefing'}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#CFA962]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Awards & Honours Archive */}
      <section className="border-b border-[#E2E5EC] bg-[#F7F6F3] py-16 lg:py-20">
        <div className="rise-container">
          <div className="flex items-center gap-2.5">
            <SectionRule />
            <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#B8924A]">
              {lang === 'te' ? 'పురస్కారాలు & సత్కారాలు' : 'Awards & Honours'}
            </span>
          </div>
          <h2 className="mt-3 text-[28px] font-bold tracking-tight text-[#0B1D3A]">
            <MaskReveal>
              {lang === 'te'
                ? 'అధికారిక వేడుకల ఫోటో ఆర్కైవ్'
                : 'Verified Ceremony Archive'}
            </MaskReveal>
          </h2>
          <p className="mt-2 text-[14.5px] text-[#5D6675]">
            {lang === 'te'
              ? 'పూర్తి చిత్రాన్ని చూడటానికి ఏదైనా ఫోటోపై క్లిక్ చేయండి.'
              : 'Select any photograph to inspect full ceremony details.'}
          </p>

          <ScrollRuleDraw className="mt-6" tone="gold" />

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {AWARDS_GALLERY.map((photo, idx) => (
              <ClipReveal key={photo.id} delay={idx * 0.06}>
                <SpotlightCard className="h-full rounded-2xl border border-[#DCE1EA] bg-white rise-card-shadow rise-card-shadow-hover">
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    className="group flex h-full w-full cursor-pointer flex-col overflow-hidden text-left"
                  >
                  <div
                    className={`aspect-[4/3] w-full overflow-hidden bg-[#0B1D3A] ${
                      photo.contain ? 'p-3' : ''
                    }`}
                  >
                    <img
                      src={photo.image}
                      alt={pick(photo.caption, lang)}
                      className={`h-full w-full transition-transform duration-300 group-hover:scale-105 ${
                        photo.contain ? 'object-contain' : 'object-cover object-top'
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
                      <p className="mt-1.5 text-[14px] font-semibold leading-snug text-[#0B1D3A]">
                        {pick(photo.caption, lang)}
                      </p>
                    </div>
                    <p className="mt-2 text-[12px] text-[#5D6675]">{pick(photo.location, lang)}</p>
                  </div>
                  </button>
                </SpotlightCard>
              </ClipReveal>
            ))}
          </div>
        </div>
      </section>

      {/* RISE Group Footprint */}
      <section className="py-16 lg:py-20">
        <div className="rise-container">
          <div className="flex items-center gap-2.5">
            <SectionRule />
            <h2 className="text-[26px] font-bold tracking-tight text-[#0B1D3A]">
              {lang === 'te' ? 'RISE గ్రూప్ కార్యకలాపాలు' : 'RISE Group Footprint'}
            </h2>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {FOUNDER_DATA.riseGroupFootprint.map((item) => (
              <div key={item.title.en} className="flex flex-col justify-between rounded-xl border border-[#DCE1EA] bg-[#F7F6F3] p-6">
                <div>
                  <Building2 className="h-5 w-5 text-[#B8924A]" />
                  <h3 className="mt-3 text-[16px] font-bold text-[#0B1D3A]">
                    {pick(item.title, lang)}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#5D6675]">
                    {pick(item.desc, lang)}
                  </p>
                </div>
                {item.sources && item.sources.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#E2E5EC] pt-3">
                    {item.sources.map((src) => (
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
              </div>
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
