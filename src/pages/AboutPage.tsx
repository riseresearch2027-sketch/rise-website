import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Building2,
  Compass,
  ExternalLink,
  Eye,
  Landmark,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { LightboxModal } from '../components/Modals';
import { useLanguage } from '../context/LanguageContext';
import {
  AWARDS_PHOTOS,
  CORPORATE_ENTITIES,
  FOUNDER_PROFILE,
  pickText,
  SOCIAL_LINKS,
} from '../data/content';

export const AboutPage: React.FC = () => {
  const { lang } = useLanguage();
  const [awardLightboxIdx, setAwardLightboxIdx] = useState<number | null>(null);

  const values = [
    {
      icon: <Users className="h-5 w-5 text-[#E85404]" />,
      title: lang === 'te' ? 'ప్రజలకే ప్రాధాన్యత' : 'People-First Listening',
      desc:
        lang === 'te'
          ? 'ప్రతి అధ్యయనం మరియు నిర్ణయానికి ముందు క్షేత్రస్థాయి ప్రజల గొంతును వినడం మా ప్రధాన సూత్రం.'
          : 'Every engagement begins directly in the community — hearing residents, seniors, women, and youth without filters.',
    },
    {
      icon: <Eye className="h-5 w-5 text-[#E85404]" />,
      title: lang === 'te' ? 'ఆధారిత విశ్లేషణ' : 'Evidence & Clarity',
      desc:
        lang === 'te'
          ? 'ఊహాగానాలకు దూరంగా, వాస్తవ గణాంకాలు మరియు ధృవీకరించబడిన క్షేత్ర సమాచారంతో విశ్లేషణ.'
          : 'We replace assumptions with structured household data, transparent field methodology, and verified local indicators.',
    },
    {
      icon: <Compass className="h-5 w-5 text-[#E85404]" />,
      title: lang === 'te' ? 'ఆచరణాత్మక పరిష్కారాలు' : 'Actionable Strategy',
      desc:
        lang === 'te'
          ? 'నివేదికలకు పరిమితం కాకుండా, అమలు చేయగల స్పష్టమైన ప్రణాళికలను రూపొందించడం.'
          : 'Our work bridges research desks and on-ground execution so insights translate into measurable public outcomes.',
    },
    {
      icon: <ShieldCheck className="h-5 w-5 text-[#E85404]" />,
      title: lang === 'te' ? 'నైతిక బాధ్యత & గోప్యత' : 'Ethics & Accountability',
      desc:
        lang === 'te'
          ? 'పాల్గొన్న ప్రతి పౌరుడి గోప్యతను కాపాడుతూ, నిష్పాక్షికంగా పనిచేయడం.'
          : 'Strict consent, anonymized reporting, and open feedback loops guide all field surveys and consultations.',
    },
  ];

  const stats = [
    { value: '15+', label: lang === 'te' ? 'సంవత్సరాల అనుభవం' : 'Years in Political Strategy' },
    { value: '3', label: lang === 'te' ? 'నమోదిత RISE సంస్థలు' : 'MCA-Registered Entities' },
    { value: '3', label: lang === 'te' ? 'ఏపీ ప్రధాన ప్రాంతాలు' : 'Andhra Pradesh Regions' },
    { value: '2023', label: lang === 'te' ? 'RYT రైజ్ స్థాపన' : 'RYT Rise Incorporated' },
  ];

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow={lang === 'te' ? 'మా గురించి' : 'ABOUT RISE'}
        breadcrumb={lang === 'te' ? 'మా గురించి' : 'About'}
        title={
          lang === 'te'
            ? 'ప్రజల ఆలోచనలు, ఆధారాల బలం, సమర్థవంతమైన ప్రజా చర్య'
            : 'Grounded in communities. Guided by rigorous evidence.'
        }
        description={
          lang === 'te'
            ? 'ఆంధ్రప్రదేశ్ వ్యాప్తంగా పరిశోధన, కన్సల్టింగ్ మరియు కార్యక్రమ నిర్వహణ రంగాలలో పనిచేస్తున్న ప్రజా కేంద్రిత సంస్థ RISE.'
            : 'RISE (Research | Consulting | Management) connects political research, constituency analytics, and grassroots community engagement across Andhra Pradesh.'
        }
      />

      {/* Leadership Section — Dr. Praveen Pullata */}
      <section id="leadership" className="rise-container py-12">
        <div className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-[#EDE3D6] bg-[#FDF8F6] p-6 sm:p-9 lg:grid-cols-[310px_1fr] lg:gap-10">
          <div className="mx-auto w-full max-w-[300px] overflow-hidden rounded-2xl border border-[#E6DDD2] bg-[#ECECEC] shadow-sm">
            <img
              src={FOUNDER_PROFILE.portrait}
              alt={pickText(FOUNDER_PROFILE.name, lang)}
              className="aspect-square w-full object-cover object-top"
            />
          </div>

          <div>
            <p className="text-[11.5px] font-bold uppercase tracking-[0.13em] text-[#E85404]">
              {lang === 'te' ? 'నాయకత్వం' : 'LEADERSHIP'}
            </p>
            <h2 className="mt-2 text-[28px] font-extrabold tracking-[-0.02em] text-[#111111] sm:text-[32px]">
              {pickText(FOUNDER_PROFILE.name, lang)}
            </h2>
            <p className="mt-1 text-[14.5px] font-semibold text-[#5C5550]">
              {pickText(FOUNDER_PROFILE.role, lang)}
            </p>

            <div className="mt-4 space-y-3 text-[14.5px] leading-[1.7] text-[#45403D]">
              {FOUNDER_PROFILE.bio.map((p, i) => (
                <p key={i}>{pickText(p, lang)}</p>
              ))}
            </div>

            {/* Public Profile & Magazine Reference Links */}
            <div className="mt-5 flex flex-wrap gap-2">
              {FOUNDER_PROFILE.profileLinks.map((pl) => (
                <a
                  key={pl.url}
                  href={pl.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-[7px] border border-[#DDD4C9] bg-white px-3.5 py-1.5 text-[12.5px] font-semibold text-[#2B2724] transition-colors hover:border-[#E85404] hover:text-[#E85404]"
                >
                  <span>{pl.label}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Verified Recognitions */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FOUNDER_PROFILE.recognitions.map((rec) => {
            const isInternal = rec.url.startsWith('#');
            return (
              <a
                key={rec.title.en}
                href={rec.url}
                target={isInternal ? undefined : '_blank'}
                rel={isInternal ? undefined : 'noreferrer'}
                className="rise-card-shadow rise-card-shadow-hover group rounded-xl border border-[#E6E2DC] bg-white p-5"
              >
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#FDF0E6] text-[#E85404]">
                  <Award className="h-4 w-4" />
                </div>
                <h3 className="mt-3 text-[14.5px] font-bold leading-snug text-[#141214] group-hover:text-[#E85404]">
                  {pickText(rec.title, lang)}
                </h3>
                <p className="mt-2 inline-flex items-center gap-1 text-[11.5px] text-[#6B645E]">
                  <span>{rec.source}</span>
                  {!isInternal && <ExternalLink className="h-3 w-3" />}
                </p>
              </a>
            );
          })}
        </div>

        {/* Authentic Client Awards & Honours Photo Gallery */}
        <div id="awards-gallery" className="mt-12">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="h-[21px] w-[4px] rounded-[1px] bg-[#E85404]" />
                <h3 className="text-[22px] font-extrabold tracking-[-0.02em] text-[#111111]">
                  {lang === 'te' ? 'పురస్కారాలు & సత్కారాలు' : 'Awards & Honours'}
                </h3>
              </div>
              <p className="mt-1.5 text-[13.5px] text-[#5C5550]">
                {lang === 'te'
                  ? 'డా. ప్రవీణ్ పుల్లట అందుకున్న జాతీయ, అంతర్జాతీయ పురస్కారాల అసలు చిత్రాలు (క్లిక్ చేసి పూర్తి సైజులో చూడండి).'
                  : 'Authentic ceremony photographs from World Book of Records (Dubai 2025), ET Leadership Excellence Awards 2025, Bharat Vibhushan Puraskar, and ET NOW.'}
              </p>
            </div>
            <Link
              to="/media?tab=gallery"
              className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#DF5205] hover:text-[#B84000]"
            >
              {lang === 'te' ? 'పూర్తి గ్యాలరీ' : 'Open full gallery'}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {AWARDS_PHOTOS.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setAwardLightboxIdx(idx)}
                className="rise-card-shadow rise-card-shadow-hover group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-[#E6E2DC] bg-white text-left"
              >
                <div
                  className={`aspect-[4/3] w-full overflow-hidden ${
                    photo.id === 'award-wbr-cert' ? 'bg-[#101C36]' : 'bg-[#1F1D1C]'
                  }`}
                >
                  <img
                    src={photo.image}
                    alt={pickText(photo.caption, lang)}
                    className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.04] ${
                      photo.id === 'award-wbr-cert'
                        ? 'object-contain'
                        : 'object-cover object-top'
                    }`}
                  />
                </div>
                <div className="p-4">
                  <p className="text-[13.5px] font-bold leading-snug text-[#141214] group-hover:text-[#E85404]">
                    {pickText(photo.caption, lang)}
                  </p>
                  <p className="mt-1 text-[11.5px] text-[#6B645E]">
                    {pickText(photo.location, lang)} · {photo.date}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Metrics Strip */}
      <section className="border-y border-[#EAE5DE] bg-[#F7F1EA]">
        <div className="rise-container grid grid-cols-2 gap-6 py-10 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center lg:text-left">
              <div className="text-[30px] font-extrabold tracking-tight text-[#E85404] sm:text-[34px]">
                {s.value}
              </div>
              <div className="mt-1 text-[13px] font-semibold text-[#3C3734]">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Guiding Principles */}
      <section className="rise-container py-12">
        <div className="mb-6 flex items-center gap-2.5">
          <span className="h-[22px] w-[4px] rounded-[1px] bg-[#E85404]" />
          <h2 className="text-[24px] font-extrabold tracking-[-0.02em] text-[#111111]">
            {lang === 'te' ? 'మా మూల విలువలు' : 'Guiding Principles'}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {values.map((v) => (
            <div
              key={v.title}
              className="rise-card-shadow rounded-xl border border-[#E6E2DC] bg-white p-6"
            >
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#FDF0E6]">
                {v.icon}
              </div>
              <h3 className="mt-4 text-[17px] font-bold text-[#141214]">{v.title}</h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-[#4C4744]">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Official Corporate Records & Verification Portals */}
      <section id="records" className="border-t border-[#EAE5DE] bg-[#FAF8F5] py-12">
        <div className="rise-container">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="h-[22px] w-[4px] rounded-[1px] bg-[#E85404]" />
                <h2 className="text-[24px] font-extrabold tracking-[-0.02em] text-[#111111]">
                  {lang === 'te'
                    ? 'సంస్థాగత రికార్డులు & అధికారిక ధృవీకరణ'
                    : 'Corporate Records & Official Verification'}
                </h2>
              </div>
              <p className="mt-2 text-[14px] text-[#5C5550]">
                {lang === 'te'
                  ? 'భారత ప్రభుత్వ MCA రికార్డులు మరియు పబ్లిక్ డైరెక్టరీల ద్వారా ధృవీకరించబడిన RISE అనుబంధ సంస్థలు.'
                  : 'Publicly registered entities listed under the Ministry of Corporate Affairs (MCA), India.'}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href={SOCIAL_LINKS.mca}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-[7px] border border-[#D8D0C6] bg-white px-4 py-2 text-[12.5px] font-semibold text-[#181615] hover:border-[#E85404] hover:text-[#E85404]"
              >
                <Landmark className="h-3.5 w-3.5 text-[#E85404]" />
                <span>MCA Official Portal</span>
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={SOCIAL_LINKS.eci}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-[7px] border border-[#D8D0C6] bg-white px-4 py-2 text-[12.5px] font-semibold text-[#181615] hover:border-[#E85404] hover:text-[#E85404]"
              >
                <Landmark className="h-3.5 w-3.5 text-[#E85404]" />
                <span>Election Commission of India</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {CORPORATE_ENTITIES.map((ent) => (
              <div
                key={ent.cin}
                className="rise-card-shadow flex flex-col justify-between rounded-xl border border-[#E6E2DC] bg-white p-6"
              >
                <div>
                  <div className="flex items-start gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FDF0E6] text-[#E85404]">
                      <Building2 className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="text-[16px] font-bold leading-snug text-[#141214]">
                        {ent.name}
                      </h3>
                      <p className="mt-0.5 text-[11.5px] font-medium text-[#6B645E]">
                        {ent.roc}
                      </p>
                    </div>
                  </div>

                  <dl className="mt-4 space-y-2 border-t border-[#F0EAE2] pt-4 text-[12.5px]">
                    <div className="flex justify-between gap-2">
                      <dt className="text-[#6F6862]">CIN</dt>
                      <dd className="font-mono font-semibold text-[#1E1C1B]">{ent.cin}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-[#6F6862]">
                        {lang === 'te' ? 'స్థాపన తేదీ' : 'Incorporated'}
                      </dt>
                      <dd className="font-semibold text-[#1E1C1B]">{ent.incorporated}</dd>
                    </div>
                    <div className="pt-1 text-[12px] leading-[1.5] text-[#554F4A]">
                      {ent.address}
                    </div>
                  </dl>
                </div>

                <div className="mt-4 flex flex-wrap gap-2 pt-2">
                  {ent.links.map((lk) => (
                    <a
                      key={lk.url}
                      href={lk.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-md border border-[#E5D7C9] bg-[#FDF8F3] px-3 py-1.5 text-[11.5px] font-semibold text-[#D94F04] hover:border-[#E85404] hover:bg-[#E85404] hover:text-white"
                    >
                      <span>{lk.label}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/research"
              className="inline-flex items-center gap-2 rounded-[7px] bg-[#E85404] px-5 py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#CF4700]"
            >
              {lang === 'te' ? 'సర్వే నివేదికలు చూడండి' : 'Explore RISE surveys & research'}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center rounded-[7px] border border-[#C8C2BA] bg-white px-5 py-2.5 text-[13.5px] font-semibold text-[#181615] hover:border-[#181615]"
            >
              {lang === 'te' ? 'సంప్రదించండి' : 'Contact desk'}
            </Link>
          </div>
        </div>
      </section>

      <LightboxModal
        photos={AWARDS_PHOTOS}
        activeIndex={awardLightboxIdx}
        onChangeIndex={setAwardLightboxIdx}
      />
    </div>
  );
};
