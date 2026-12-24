import React from 'react';
import { ArrowRight, ArrowUpRight, Building2, CheckCircle2, Compass, ExternalLink, Eye, Linkedin, ShieldCheck, Target } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { StrategicLensesGraphic } from '../components/StrategicLensesGraphic';
import { VerificationPill } from '../components/VerificationPill';
import { FacebookIcon, InstagramIcon, XSocialIcon, YouTubeIcon } from '../components/BrandIcons';
import {
  MaskReveal,
  ScrollRuleDraw,
  ScrollScaleFrame,
  SectionRule,
  SpotlightCard,
  StaggerGroup,
  StaggerItem,
} from '../components/MotionPrimitives';
import { FOUNDER_DATA, MCA_RECORDS, RISE_OFFICIAL_IDENTITY, pick } from '../data/blueprintData';
import { useLanguage } from '../context/LanguageContext';
import { SITE_CONFIG } from '../config/siteFlags';
import { Link } from 'react-router-dom';

export const AboutPage: React.FC = () => {
  const { lang, localePath } = useLanguage();

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow={pick(RISE_OFFICIAL_IDENTITY.pillarsLine, lang)}
        title={pick(RISE_OFFICIAL_IDENTITY.fullTitle, lang)}
        description={pick(RISE_OFFICIAL_IDENTITY.tagline, lang)}
        breadcrumb={lang === 'te' ? 'RISE గురించి' : 'About RISE'}
        ctaLabel={lang === 'te' ? 'సంప్రదించండి' : 'Contact Us'}
        ctaTo="/contact"
      />

      {/* Official Who We Are + Vision, Mission, Core Values & Philosophy */}
      <section className="border-b border-[#E2E5EC] py-16 lg:py-20">
        <div className="rise-container">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2.5">
                <SectionRule />
                <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#B8924A]">
                  {lang === 'te' ? 'మేము ఎవరు' : 'Who We Are'}
                </span>
              </div>
              <h2 className="mt-3 text-[28px] font-bold tracking-tight text-[#0B1D3A] sm:text-[34px]">
                {pick(RISE_OFFICIAL_IDENTITY.signatureQuote, lang)}
              </h2>
              <div className="mt-5 space-y-4 text-[15.5px] leading-[1.78] text-[#3C434F]">
                {RISE_OFFICIAL_IDENTITY.whoWeAre.map((p, idx) => (
                  <p key={idx}>{pick(p, lang)}</p>
                ))}
              </div>
            </div>

            <div className="space-y-5 lg:col-span-5">
              {/* Philosophy Card */}
              <div className="rounded-2xl border border-[#DFD0B2] bg-[#FAF7F0] p-7">
                <Compass className="h-6 w-6 text-[#EE3A21]" />
                <h3 className="mt-3 text-[19px] font-bold text-[#0B1D3A]">
                  {lang === 'te' ? 'మా తత్వం' : 'Our Philosophy'}
                </h3>
                <div className="mt-3 space-y-3 text-[14.5px] leading-[1.7] text-[#3C434F]">
                  {RISE_OFFICIAL_IDENTITY.philosophy.map((p, idx) => (
                    <p key={idx} className={idx === 0 ? 'font-semibold text-[#0B1D3A]' : ''}>
                      {pick(p, lang)}
                    </p>
                  ))}
                </div>
              </div>

              {/* Independent & Confidential Notice */}
              <div className="rounded-2xl border border-[#DCE1EA] bg-white p-6">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#0B1D3A]" />
                  <div>
                    <h3 className="text-[15.5px] font-bold text-[#0B1D3A]">
                      {lang === 'te' ? 'ప్రైవేట్ & గోప్యమైన పని విధానం' : 'Private & Confidential'}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-[1.65] text-[#5D6675]">
                      {SITE_CONFIG.disclaimer[lang]}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Vision & Mission Row */}
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-[#DCE1EA] bg-[#0B1D3A] p-7 text-white shadow-lg">
              <Eye className="h-6 w-6 text-[#F78F20]" />
              <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[#F78F20]">
                {lang === 'te' ? 'మా దార్శనికత' : 'Our Vision'}
              </p>
              <p className="mt-2.5 text-[15.5px] leading-[1.75] text-white/90">
                {pick(RISE_OFFICIAL_IDENTITY.vision, lang)}
              </p>
            </div>

            <div className="rounded-2xl border border-[#DCE1EA] bg-[#F7F6F3] p-7">
              <Target className="h-6 w-6 text-[#EE3A21]" />
              <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[#B8924A]">
                {lang === 'te' ? 'మా లక్ష్యం' : 'Our Mission'}
              </p>
              <p className="mt-2.5 text-[15.5px] leading-[1.75] text-[#0B1D3A]">
                {pick(RISE_OFFICIAL_IDENTITY.mission, lang)}
              </p>
            </div>
          </div>

          {/* 6 Official Core Values */}
          <div className="mt-12">
            <div className="flex items-center gap-2.5">
              <SectionRule />
              <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#B8924A]">
                {lang === 'te' ? 'మా మూల విలువలు' : 'Our Core Values'}
              </span>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {RISE_OFFICIAL_IDENTITY.coreValues.map((val, idx) => (
                <div
                  key={val.en}
                  className="flex items-center gap-3.5 rounded-xl border border-[#DCE1EA] bg-white px-5 py-4 shadow-2xs"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FFF4EC] font-mono text-[11.5px] font-bold text-[#EE3A21]">
                    0{idx + 1}
                  </span>
                  <span className="inline-flex items-center gap-2 text-[14.5px] font-bold text-[#0B1D3A]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F78F20]" />
                    {pick(val, lang)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Merged Founder Profile Section (#founder) */}
      <section id="founder" className="scroll-mt-28 border-b border-[#E2E5EC] bg-white py-16 lg:py-20">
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
                  {lang === 'te' ? 'వ్యవస్థాపకుల ప్రొఫైల్' : 'Founder & Leadership'}
                </span>
              </div>

              <h2 className="mt-3 text-[28px] font-bold tracking-tight text-[#0B1D3A] sm:text-[34px]">
                {pick(FOUNDER_DATA.name, lang)}
              </h2>

              <blockquote className="mt-5 rounded-xl border-l-4 border-[#B8924A] bg-[#F5EFE3]/60 px-6 py-5 text-[19px] font-semibold leading-snug text-[#0B1D3A] sm:text-[22px]">
                “{pick(FOUNDER_DATA.quote, lang)}”
              </blockquote>

              <div className="mt-6 space-y-4 text-[15.5px] leading-[1.75] text-[#3C434F]">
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

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to={localePath('/contact?scope=founder-briefing')}
                  className="inline-flex items-center gap-2 rounded-[8px] bg-[#0B1D3A] px-6 py-3.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#142C52]"
                >
                  <span>{lang === 'te' ? 'సంప్రదించండి' : 'Contact Us'}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#CFA962]" />
                </Link>
                <Link
                  to={localePath('/services#strategist-levels')}
                  className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#0B1D3A] hover:text-[#EE3A21]"
                >
                  <span>
                    {lang === 'te' ? '5-స్థాయి వ్యూహాత్మక సేవలు చూడండి' : 'See 5-Level Strategist Breakdown'}
                  </span>
                  <ArrowRight className="h-4 w-4 text-[#EE3A21]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 5 Strategic Lenses + 5-Tier Intelligence Stack */}
      <section className="border-b border-[#E2E5EC] bg-[#F7F6F3] py-16 lg:py-20">
        <div className="rise-container">
          <ScrollScaleFrame>
            <StrategicLensesGraphic />
          </ScrollScaleFrame>
        </div>
      </section>

      {/* RISE Group Footprint & Registered MCA Entities */}
      <section className="py-16 lg:py-20">
        <div className="rise-container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2.5">
                <SectionRule />
                <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#B8924A]">
                  {lang === 'te' ? 'సంస్థాగత నిర్మాణం' : 'RISE Group Footprint'}
                </span>
              </div>
              <h2 className="mt-3 text-[28px] font-bold tracking-tight text-[#0B1D3A]">
                <MaskReveal>
                  {lang === 'te' ? 'RISE గ్రూప్ & కార్పొరేట్ రికార్డులు' : 'Broader Group Initiatives & Corporate Filings'}
                </MaskReveal>
              </h2>
            </div>
          </div>

          <ScrollRuleDraw className="mt-6" tone="gold" />

          <StaggerGroup className="mt-7 grid gap-5 md:grid-cols-3" stagger={0.075}>
            {FOUNDER_DATA.riseGroupFootprint.map((item) => (
              <StaggerItem key={item.title.en}>
                <SpotlightCard className="flex h-full flex-col justify-between rounded-xl border border-[#DCE1EA] bg-[#F7F6F3] p-6 rise-card-shadow-hover">
                  <div>
                    <Building2 className="h-5 w-5 text-[#B8924A]" />
                    <h3 className="mt-3 text-[16.5px] font-bold text-[#0B1D3A]">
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
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerGroup>

          {/* Public MCA Registry Table */}
          <div className="mt-12 overflow-hidden rounded-2xl border border-[#DCE1EA] bg-white rise-card-shadow">
            <div className="border-b border-[#E2E5EC] bg-[#0B1D3A] px-6 py-4 text-white">
              <h3 className="text-[15px] font-bold">
                {lang === 'te'
                  ? 'పబ్లిక్ MCA కార్పొరేట్ రిజిస్ట్రేషన్ వివరాలు'
                  : 'Public MCA-Registered Corporate Entities'}
              </h3>
              <p className="mt-0.5 text-[12px] text-white/70">
                {lang === 'te'
                  ? 'RISE గ్రూప్‌కు అనుబంధంగా ఉన్న బహిరంగ కార్పొరేట్ నమోదు వివరాలు.'
                  : 'Public Ministry of Corporate Affairs (MCA) statutory registrations associated with the RISE Group.'}
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-[13.5px]">
                <thead className="border-b border-[#E2E5EC] bg-[#F7F6F3] text-[11.5px] uppercase tracking-wider text-[#5D6675]">
                  <tr>
                    <th className="px-6 py-3 font-semibold">{lang === 'te' ? 'సంస్థ పేరు' : 'Entity Name'}</th>
                    <th className="px-6 py-3 font-semibold">CIN</th>
                    <th className="px-6 py-3 font-semibold">{lang === 'te' ? 'నమోదు తేదీ' : 'Incorporated'}</th>
                    <th className="px-6 py-3 font-semibold">ROC</th>
                    <th className="px-6 py-3 font-semibold">{lang === 'te' ? 'మూలం' : 'Record'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E5EC]">
                  {MCA_RECORDS.map((rec) => (
                    <tr key={rec.cin} className="hover:bg-[#FAF8F4]">
                      <td className="px-6 py-3.5 font-semibold text-[#0B1D3A]">{rec.name}</td>
                      <td className="px-6 py-3.5 font-mono text-[12.5px] text-[#3C434F]">{rec.cin}</td>
                      <td className="px-6 py-3.5 text-[#3C434F]">{rec.incorporated}</td>
                      <td className="px-6 py-3.5 text-[#5D6675]">{rec.roc}</td>
                      <td className="px-6 py-3.5">
                        <a
                          href={rec.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-[#0B1D3A] hover:text-[#B8924A]"
                        >
                          <span>{lang === 'te' ? 'చూడండి' : 'View'}</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
