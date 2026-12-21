import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Info, Mail } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { DecisionProductMockup } from '../components/DecisionProductMockups';
import { ClippingModal } from '../components/ClippingModal';
import {
  MaskReveal,
  ScrollRuleDraw,
  SectionRule,
  SpotlightCard,
  StaggerGroup,
  StaggerItem,
} from '../components/MotionPrimitives';
import { DECISION_PRODUCTS, VERIFIED_PRESS, pick } from '../data/blueprintData';
import { useLanguage } from '../context/LanguageContext';

export const InsightsPage: React.FC = () => {
  const { lang, localePath } = useLanguage();
  const [pressIdx, setPressIdx] = useState<number | null>(null);
  const [email, setEmail] = useState('');
  const [subNotice, setSubNotice] = useState(false);

  const handleBriefingSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubNotice(true);
    setEmail('');
  };

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow={lang === 'te' ? 'నిర్ణయ ఉత్పత్తులు & పరిశోధనలు' : 'Insights & Publications'}
        title={
          lang === 'te'
            ? 'కార్యనిర్వాహక నిర్ణయ ఉత్పత్తులు & మీడియా విశ్లేషణలు'
            : 'Five Executive Decision Products'
        }
        description={
          lang === 'te'
            ? 'నియోజకవర్గ నివేదికల నుండి రోజువారీ వ్యూహాత్మక మెమోల వరకు క్లయింట్లకు అందే ఖచ్చితమైన అవుట్‌పుట్‌లు.'
            : 'How raw field data is distilled into concise, actionable formats designed for senior leadership and campaign command desks.'
        }
        breadcrumb={lang === 'te' ? 'పరిశోధనలు' : 'Insights'}
        ctaLabel={lang === 'te' ? 'నమూనా బ్రీఫ్ కోరండి' : 'Request Sample Brief'}
        ctaTo="/contact?scope=evidence-pack"
      />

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
                ? 'ప్రతి వ్యూహాత్మక దశకు ప్రత్యేక నివేదికలు'
                : 'Outputs tailored for rapid executive action'}
            </MaskReveal>
          </h2>

          <ScrollRuleDraw className="mt-6" tone="gold" />

          <StaggerGroup className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3" stagger={0.07}>
            {DECISION_PRODUCTS.map((prod) => (
              <StaggerItem key={prod.id}>
                <SpotlightCard className="flex h-full flex-col justify-between rounded-2xl border border-[#DCE1EA] bg-white p-5 rise-card-shadow rise-card-shadow-hover">
                  <div>
                    <DecisionProductMockup type={prod.visualType} />
                    <div className="mt-5 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider">
                      <span className="font-mono text-[#B8924A]">{prod.code}</span>
                      <span className="rounded-full bg-[#F5EFE3] px-2.5 py-0.5 text-[#0B1D3A]">
                        {pick(prod.cadence, lang)}
                      </span>
                    </div>
                    <h3 className="mt-2.5 text-[18px] font-bold leading-snug text-[#0B1D3A]">
                      {pick(prod.title, lang)}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.65] text-[#5D6675]">
                      {pick(prod.desc, lang)}
                    </p>
                  </div>
                  <Link
                    to={localePath('/contact?scope=evidence-pack')}
                    className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0B1D3A] hover:text-[#B8924A]"
                  >
                    <span>{lang === 'te' ? 'నమూనా ఫార్మాట్ కోరండి' : 'Request redacted sample'}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#B8924A]" />
                  </Link>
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
                  className="w-full cursor-pointer rounded-lg bg-[#B8924A] px-4 py-2.5 text-[13.5px] font-bold text-[#081428] transition-colors hover:bg-[#CFA962]"
                >
                  {lang === 'te' ? 'అప్‌డేట్లకు నమోదు చేసుకోండి' : 'Register Interest'}
                </button>

                {subNotice && (
                  <p className="flex items-start gap-2 rounded-lg border border-[#CFA962]/30 bg-[#071326]/80 p-3 text-[12px] leading-snug text-[#E5CB92]">
                    <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    <span>
                      {lang === 'te'
                        ? 'ప్రివ్యూ మోడ్: అధికారిక ఇమెయిల్ లిస్ట్ కనెక్ట్ అయిన తర్వాత ఈ ఫారమ్ యాక్టివేట్ అవుతుంది.'
                        : 'Preview notice: live mailing-list delivery awaits official CRM credentials from RISE.'}
                    </span>
                  </p>
                )}
              </form>
              </SpotlightCard>
            </StaggerItem>
          </StaggerGroup>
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
    </div>
  );
};
