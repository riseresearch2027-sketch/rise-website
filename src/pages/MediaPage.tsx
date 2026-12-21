import React, { useState } from 'react';
import { Award, ExternalLink, Quote } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { ClippingModal } from '../components/ClippingModal';
import { LightboxModal } from '../components/Modals';
import { TierBadge } from '../components/VerificationPill';
import {
  ClipReveal,
  MaskReveal,
  ScrollRuleDraw,
  SectionRule,
  SpotlightCard,
  StaggerGroup,
  StaggerItem,
} from '../components/MotionPrimitives';
import {
  AWARDS_GALLERY,
  PRESS_STATEMENTS,
  TESTIMONIALS_LIST,
  VERIFIED_PRESS,
  pick,
} from '../data/blueprintData';
import { useLanguage } from '../context/LanguageContext';
import { SITE_FLAGS } from '../config/siteFlags';

export const MediaPage: React.FC = () => {
  const { lang } = useLanguage();
  const [pressIdx, setPressIdx] = useState<number | null>(null);
  const [awardIdx, setAwardIdx] = useState<number | null>(null);

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow={lang === 'te' ? 'మీడియా & గుర్తింపు' : 'Media & Recognition'}
        title={
          lang === 'te'
            ? 'ధృవీకరించిన ప్రెస్ కవరేజ్ & పురస్కారాలు'
            : 'Verified Press & Awards Archive'
        }
        description={
          lang === 'te'
            ? 'ప్రచురించబడిన మీడియా కథనాలు, జాతీయ మరియు అంతర్జాతీయ పురస్కార వేడుకల ఫోటో ఆర్కైవ్.'
            : 'Published press features and authentic ceremony records documenting RISE’s electoral research recognition.'
        }
        breadcrumb={lang === 'te' ? 'మీడియా & పురస్కారాలు' : 'Media & Awards'}
      />

      {/* Featured Key Statements from Client-Verified Press Reports */}
      <section className="border-b border-[#E2E5EC] bg-[#F7F6F3] py-16 lg:py-20">
        <div className="rise-container">
          <div className="flex items-center gap-2.5">
            <SectionRule />
            <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#B8924A]">
              {lang === 'te' ? 'ప్రముఖ మీడియా ప్రకటనలు' : 'Featured Press Statements'}
            </span>
          </div>
          <h2 className="mt-3 text-[28px] font-bold tracking-tight text-[#0B1D3A]">
            <MaskReveal>
              {lang === 'te'
                ? 'డా. ప్రవీణ్ పుల్లట & RISE కీలక మీడియా ప్రస్తావనలు'
                : 'Selected Public Statements & Survey Reports'}
            </MaskReveal>
          </h2>

          <ScrollRuleDraw className="mt-6" tone="gold" />

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {PRESS_STATEMENTS.map((stmt) => (
              <SpotlightCard
                key={stmt.id}
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#DCE1EA] bg-white rise-card-shadow rise-card-shadow-hover"
              >
                <div className="aspect-[16/9] w-full overflow-hidden border-b border-[#E2E5EC] bg-[#0B1D3A]">
                  <img
                    src={stmt.image}
                    alt={pick(stmt.headline, lang)}
                    className="h-full w-full object-cover object-top"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <TierBadge tier={stmt.tier} />
                      <span className="font-mono text-[11px] text-[#5D6675]">{stmt.date}</span>
                    </div>
                    <p className="mt-3 text-[11px] font-bold uppercase tracking-wider text-[#B8924A]">
                      {stmt.outlet} · {pick(stmt.tag, lang)}
                    </p>
                    <h3 className="mt-1.5 text-[16.5px] font-bold leading-snug text-[#0B1D3A]">
                      {pick(stmt.headline, lang)}
                    </h3>
                    <blockquote className="mt-3 border-l-2 border-[#B8924A] pl-3.5 text-[13.5px] italic leading-[1.68] text-[#3C434F]">
                      {pick(stmt.quote, lang)}
                    </blockquote>
                    {stmt.note && (
                      <p className="mt-3 rounded-lg bg-[#F7F6F3] px-3 py-2 text-[11.5px] text-[#5D6675]">
                        {pick(stmt.note, lang)}
                      </p>
                    )}
                  </div>
                  <a
                    href={stmt.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 border-t border-[#E2E5EC] pt-4 text-[13px] font-semibold text-[#0B1D3A] hover:text-[#B8924A]"
                  >
                    <span>{lang === 'te' ? 'అసలు కథనం తెరవండి' : 'Read original article'}</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#B8924A]" />
                  </a>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Press Coverage */}
      <section className="border-b border-[#E2E5EC] py-16 lg:py-20">
        <div className="rise-container">
          <div className="flex items-center gap-2.5">
            <SectionRule />
            <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#B8924A]">
              {lang === 'te' ? 'ప్రచురించిన కథనాలు' : 'Verified Press Coverage'}
            </span>
          </div>
          <h2 className="mt-3 text-[28px] font-bold tracking-tight text-[#0B1D3A]">
            <MaskReveal>
              {lang === 'te' ? 'మీడియా కథనాలు & ఫీచర్లు' : 'Press Features & Clippings'}
            </MaskReveal>
          </h2>

          <ScrollRuleDraw className="mt-6" tone="gold" />

          <StaggerGroup className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4" stagger={0.065}>
            {VERIFIED_PRESS.map((item, idx) => (
              <StaggerItem key={item.id}>
                <SpotlightCard className="h-full rounded-2xl border border-[#DCE1EA] bg-white rise-card-shadow rise-card-shadow-hover">
                  <button
                    type="button"
                    onClick={() => setPressIdx(idx)}
                    className="group flex h-full w-full cursor-pointer flex-col overflow-hidden text-left"
                  >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#0B1D3A]">
                    <img
                      src={item.image}
                      alt={pick(item.title, lang)}
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#B8924A]">
                        {item.outlet} · {lang === 'te' ? item.dateTe : item.date}
                      </p>
                      <h3 className="mt-2 text-[15px] font-bold leading-snug text-[#0B1D3A]">
                        {pick(item.title, lang)}
                      </h3>
                      <p className="mt-2 text-[13px] leading-relaxed text-[#5D6675]">
                        {pick(item.summary, lang)}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#0B1D3A] group-hover:text-[#B8924A]">
                      <span>{lang === 'te' ? 'క్లిప్పింగ్ తెరవండి' : 'View details & link'}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </button>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerGroup>

          {!SITE_FLAGS.showUnverifiedMediaBadges && (
            <p className="mt-6 text-[12.5px] text-[#5D6675]">
              {lang === 'te'
                ? 'గమనిక: ప్రత్యక్ష లింకులు మరియు అధికారిక వేడుకల ఫోటో ఆధారాలు ఉన్న మీడియా కవరేజ్ మాత్రమే ఇక్కడ ప్రదర్శించబడింది.'
                : 'Displaying published coverage with live reference URLs and official ceremony photography.'}
            </p>
          )}
        </div>
      </section>

      {/* Awards & Honours Photo Gallery */}
      <section className="bg-[#F7F6F3] py-16 lg:py-20">
        <div className="rise-container">
          <div className="flex items-center gap-2.5">
            <SectionRule />
            <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#B8924A]">
              {lang === 'te' ? 'ఫోటో ఆర్కైవ్' : 'Awards & Honours'}
            </span>
          </div>
          <h2 className="mt-3 text-[28px] font-bold tracking-tight text-[#0B1D3A]">
            <MaskReveal>
              {lang === 'te' ? 'అధికారిక వేడుకల చిత్రాలు' : 'Official Ceremony Photography'}
            </MaskReveal>
          </h2>

          <ScrollRuleDraw className="mt-6" tone="gold" />

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {AWARDS_GALLERY.map((photo, idx) => (
              <ClipReveal key={photo.id} delay={idx * 0.06}>
                <SpotlightCard className="h-full rounded-2xl border border-[#DCE1EA] bg-white rise-card-shadow rise-card-shadow-hover">
                  <button
                    type="button"
                    onClick={() => setAwardIdx(idx)}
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
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#B8924A]">
                        <Award className="h-3.5 w-3.5" />
                        {photo.date}
                      </span>
                      <p className="mt-1.5 text-[14.5px] font-bold leading-snug text-[#0B1D3A]">
                        {pick(photo.caption, lang)}
                      </p>
                      <p className="mt-1.5 text-[12.5px] leading-[1.58] text-[#5D6675]">
                        {pick(photo.description, lang)}
                      </p>
                    </div>
                    <p className="mt-3 flex items-center justify-between border-t border-[#ECEFF4] pt-2.5 text-[12px] font-medium text-[#5D6675]">
                      <span>{pick(photo.location, lang)}</span>
                      <span className="font-bold text-[#0B1D3A] group-hover:text-[#B8924A]">
                        {lang === 'te' ? 'వివరాలు →' : 'View →'}
                      </span>
                    </p>
                  </div>
                </button>
                </SpotlightCard>
              </ClipReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section — Strictly hidden while SITE_FLAGS.showTestimonials is false */}
      {SITE_FLAGS.showTestimonials && TESTIMONIALS_LIST.length > 0 && (
        <section className="border-t border-[#E2E5EC] bg-white py-16 lg:py-20">
          <div className="rise-container">
            <div className="flex items-center gap-2.5">
              <SectionRule />
              <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#B8924A]">
                {lang === 'te' ? 'అభిప్రాయాలు' : 'Client Endorsements'}
              </span>
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {TESTIMONIALS_LIST.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-[#DFD0B2] bg-[#F5EFE3]/60 p-6"
                >
                  <Quote className="h-6 w-6 text-[#B8924A]" />
                  <p className="mt-3 text-[15px] leading-[1.7] text-[#0B1D3A]">
                    “{pick(item.quote, lang)}”
                  </p>
                  <div className="mt-4 border-t border-[#DFD0B2] pt-3">
                    <p className="text-[13.5px] font-bold text-[#0B1D3A]">
                      {pick(item.author, lang)}
                    </p>
                    <p className="text-[12px] text-[#5D6675]">{pick(item.role, lang)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <ClippingModal
        clippings={VERIFIED_PRESS}
        activeIndex={pressIdx}
        onChangeIndex={setPressIdx}
      />
      <LightboxModal
        photos={AWARDS_GALLERY}
        activeIndex={awardIdx}
        onChangeIndex={setAwardIdx}
      />
    </div>
  );
};
