import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, ExternalLink, ShieldCheck } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { StrategicLensesGraphic } from '../components/StrategicLensesGraphic';
import { VerificationPill } from '../components/VerificationPill';
import {
  MaskReveal,
  ScrollRuleDraw,
  ScrollScaleFrame,
  SectionRule,
  SpotlightCard,
  StaggerGroup,
  StaggerItem,
} from '../components/MotionPrimitives';
import { FOUNDER_DATA, MCA_RECORDS, pick } from '../data/blueprintData';
import { useLanguage } from '../context/LanguageContext';
import { SITE_CONFIG } from '../config/siteFlags';

export const AboutPage: React.FC = () => {
  const { lang, localePath } = useLanguage();

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow={lang === 'te' ? 'RISE గురించి' : 'About RISE'}
        title={
          lang === 'te'
            ? 'ఆధునిక ఎన్నికల శాస్త్రంలో ఆధారిత ఖచ్చితత్వం'
            : 'Empirical Certainty in Modern Electoral Science'
        }
        description={
          lang === 'te'
            ? 'ఊహాగానాల నుండి నిరంతర డేటా-ఆధారిత నిర్ణయాల వైపు రాజకీయ వ్యూహాన్ని నడిపించే స్వతంత్ర సలహా సంస్థ.'
            : 'How RISE combines structured political research, GIS spatial science, and non-partisan advisory discipline to guide critical electoral decisions.'
        }
        breadcrumb={lang === 'te' ? 'RISE గురించి' : 'About RISE'}
        ctaLabel={lang === 'te' ? 'బ్రీఫింగ్ కోరండి' : 'Request Briefing'}
        ctaTo="/contact"
      />

      {/* The Industry Shift */}
      <section className="border-b border-[#E2E5EC] py-16 lg:py-20">
        <div className="rise-container">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2.5">
                <SectionRule />
                <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#B8924A]">
                  {lang === 'te' ? 'పరిశ్రమ మార్పు' : 'The Industry Shift'}
                </span>
              </div>
              <h2 className="mt-3 text-[28px] font-bold tracking-tight text-[#0B1D3A] sm:text-[34px]">
                {lang === 'te'
                  ? 'సాంప్రదాయ అంచనాల నుండి నిరంతర రాజకీయ నిఘా వైపు'
                  : 'Moving beyond point-in-time opinion polls'}
              </h2>
              <div className="mt-4 space-y-4 text-[15.5px] leading-[1.75] text-[#3C434F]">
                <p>
                  {lang === 'te'
                    ? 'గత దశాబ్దం వరకు రాజకీయ నిర్ణయాలు పాత సర్వే నివేదికలు, వ్యక్తిగత అభిప్రాయాలు లేదా అసంపూర్ణ క్షేత్ర సమాచారంపై ఆధారపడేవి. వేగంగా మారుతున్న ఓటర్ల ప్రాధాన్యతలు ఉన్న నేటి వాతావరణంలో ఆ విధానం సరిపోదు.'
                    : 'Indian elections evolve week by week across micro-communities, welfare delivery perceptions, and coalition realignments. Static polls capture yesterday’s headline—leaving campaigns reactive when local friction emerges.'}
                </p>
                <p>
                  {lang === 'te'
                    ? 'RISE పరిశోధన, కన్సల్టింగ్ మరియు క్షేత్ర నిర్వహణను ఒకే పారదర్శక నిర్మాణంలో కలిపి, నాయకులకు వాస్తవ స్థితిగతులను తక్షణమే అర్థం చేసుకునే శక్తిని ఇస్తుంది.'
                    : 'RISE replaces fragmented guesswork with a disciplined intelligence architecture: uniting baseline surveys, booth-level spatial mapping, leadership performance audits, and continuous command-centre tracking.'}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#DFD0B2] bg-[#F5EFE3]/65 p-7">
                <ShieldCheck className="h-7 w-7 text-[#0B1D3A]" />
                <h3 className="mt-3 text-[19px] font-bold text-[#0B1D3A]">
                  {lang === 'te' ? 'పక్షపాతరహిత నిబద్ధత' : 'Independent & Non-Partisan'}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.7] text-[#3C434F]">
                  {SITE_CONFIG.disclaimer[lang]}
                </p>
                <p className="mt-3 text-[13.5px] leading-[1.65] text-[#5D6675]">
                  {lang === 'te'
                    ? 'ప్రతి క్లయింట్ పరిశోధన, ఓటర్ డేటా మరియు వ్యూహాత్మక నివేదిక కఠిన గోప్యతా ఒప్పందం కింద క్లయింట్‌కే చెందుతుంది.'
                    : 'Every constituency dataset, acceptability index, and strategic memo belongs exclusively to the commissioning client under strict confidentiality protocols.'}
                </p>
                <div className="mt-5 flex flex-wrap gap-3 border-t border-[#DFD0B2] pt-4 text-[12.5px] font-bold">
                  <Link
                    to={localePath('/why-rise#governance')}
                    className="inline-flex items-center gap-1 text-[#0B1D3A] hover:text-[#B8924A]"
                  >
                    <span>{lang === 'te' ? 'నైతికత & DPDP చట్టం' : 'Ethics & DPDP Compliance'}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#B8924A]" />
                  </Link>
                  <Link
                    to={localePath('/process#methodology')}
                    className="inline-flex items-center gap-1 text-[#0B1D3A] hover:text-[#B8924A]"
                  >
                    <span>{lang === 'te' ? 'డేటా నాణ్యత పద్ధతి' : 'Methodology & QA'}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#B8924A]" />
                  </Link>
                </div>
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
            <Link
              to={localePath('/founder')}
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0B1D3A] hover:text-[#B8924A]"
            >
              <span>{lang === 'te' ? 'వ్యవస్థాపకుల ప్రొఫైల్' : 'View Founder Profile'}</span>
              <ArrowRight className="h-4 w-4 text-[#B8924A]" />
            </Link>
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
                  ? 'నిర్ధారణ కోసం బహిరంగ కార్పొరేట్ ఫైలింగ్‌లు (తుది గ్రూప్ ధృవీకరణ పెండింగ్).'
                  : 'Public Ministry of Corporate Affairs listings associated with the group (final legal structure confirmation pending from client).'}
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
