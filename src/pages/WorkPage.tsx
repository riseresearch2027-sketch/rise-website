import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import {
  PillarConsultingIcon,
  PillarManagementIcon,
  PillarResearchIcon,
} from '../components/BrandIcons';
import { useLanguage } from '../context/LanguageContext';

type PillarKey = 'research' | 'consulting' | 'management';

export const WorkPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const [params, setParams] = useSearchParams();
  const rawParam = params.get('pillar');
  const activeParam: PillarKey | 'all' =
    rawParam === 'research' || rawParam === 'consulting' || rawParam === 'management'
      ? rawParam
      : 'all';

  const pillars: {
    key: PillarKey;
    icon: React.ReactNode;
    title: string;
    subtitle: string;
    image: string;
    bullets: string[];
  }[] = [
    {
      key: 'research',
      icon: <PillarResearchIcon className="h-11 w-11" />,
      title: t.pillars.research.title,
      subtitle:
        lang === 'te'
          ? 'క్షేత్రస్థాయి సర్వేలు, విధాన విశ్లేషణ మరియు డేటా ఆధారిత అంతర్దృష్టుల ద్వారా సమస్యల మూలాన్ని తెలుసుకోవడం.'
          : 'Structured field surveys, policy analysis, and mixed-method evaluations revealing real household priorities across Andhra Pradesh.',
      image: '/images/latest-research.jpg',
      bullets:
        lang === 'te'
          ? [
              'నియోజకవర్గ మరియు మండల స్థాయి ప్రాధాన్యతల సర్వేలు',
              'ప్రాథమిక ఆరోగ్యం, నీరు మరియు విద్య సేవల సమీక్ష',
              'తెలుగు & ఆంగ్ల ద్విభాషా పరిశోధనా నివేదికలు',
            ]
          : [
              'Constituency and mandal-level priority baseline studies',
              'Service-delivery audits across water, health, and schooling',
              'Bilingual qualitative & quantitative research synthesis',
            ],
    },
    {
      key: 'consulting',
      icon: <PillarConsultingIcon className="h-11 w-11" />,
      title: t.pillars.consulting.title,
      subtitle:
        lang === 'te'
          ? 'స్పష్టమైన లక్ష్యాలు, భాగస్వాముల సమన్వయం మరియు స్థానిక అవసరాలకు తగిన కార్యక్రమ రూపకల్పన.'
          : 'Strategic advisory translating local insights into clear stakeholder engagement plans and effective programme design.',
      image: '/images/hero-speaker.jpg',
      bullets:
        lang === 'te'
          ? [
              'స్థానిక నాయకులు మరియు పౌర సంఘాలతో వ్యూహాత్మక సంప్రదింపులు',
              'ప్రాంతీయ అభివృద్ధి రోడ్‌మ్యాప్ మరియు కమ్యూనికేషన్ ప్రణాళిక',
              'ప్రజా స్పందన సేకరణ మరియు విధాన సంక్షిప్తాల రూపకల్పన',
            ]
          : [
              'Stakeholder dialogue facilitation and outreach architecture',
              'Regional planning frameworks and evidence briefs',
              'Feedback loop design for ongoing citizen consultation',
            ],
    },
    {
      key: 'management',
      icon: <PillarManagementIcon className="h-11 w-11" />,
      title: t.pillars.management.title,
      subtitle:
        lang === 'te'
          ? 'ఆలోచనల నుండి క్షేత్రస్థాయి అమలు వరకు సమన్వయం, నాణ్యత తనిఖీ మరియు ఫలితాల పర్యవేక్షణ.'
          : 'End-to-end execution, field team coordination, milestone tracking, and transparent impact measurement on the ground.',
      image: '/images/field-saplings.jpg',
      bullets:
        lang === 'te'
          ? [
              'ఆరోగ్య శిబిరాలు మరియు సామాజిక కార్యక్రమాల అమలు',
              'క్షేత్రస్థాయి వాలంటీర్లు మరియు బృందాల సమన్వయం',
              'నెలవారీ పురోగతి మరియు ప్రభావ సమీక్షలు',
            ]
          : [
              'Community outreach camps and district initiative rollout',
              'Volunteer and field coordinator operations management',
              'Monthly KPI dashboards and post-programme impact reviews',
            ],
    },
  ];

  const visible =
    activeParam === 'all' ? pillars : pillars.filter((p) => p.key === activeParam);

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow={lang === 'te' ? 'మా పని' : 'OUR PRACTICE AREAS'}
        breadcrumb={lang === 'te' ? 'మా పని' : 'Work'}
        title={
          lang === 'te'
            ? 'పరిశోధన, కన్సల్టింగ్ & నిర్వహణ సమన్వయం'
            : 'Three integrated pillars driving meaningful public action'
        }
        description={
          lang === 'te'
            ? 'ప్రజల అవసరాలను అర్థం చేసుకోవడం నుండి స్థిరమైన కార్యక్రమాలను అమలు చేయడం వరకు RISE అనుసరించే సమగ్ర విధానం.'
            : 'From listening deeply in villages to coordinating measurable initiatives across districts, our work connects insight with execution.'
        }
      />

      <section className="rise-container py-10">
        <div className="mb-8 flex flex-wrap items-center gap-2">
          {(['all', 'research', 'consulting', 'management'] as const).map((k) => {
            const label =
              k === 'all'
                ? t.common.all
                : k === 'research'
                ? t.pillars.research.title
                : k === 'consulting'
                ? t.pillars.consulting.title
                : t.pillars.management.title;
            const active = activeParam === k;
            return (
              <button
                key={k}
                type="button"
                onClick={() =>
                  k === 'all' ? setParams({}) : setParams({ pillar: k })
                }
                className={`cursor-pointer rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors ${
                  active
                    ? 'bg-[#E85404] text-white'
                    : 'border border-[#DDD7CF] bg-white text-[#3C3734] hover:border-[#E85404] hover:text-[#E85404]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="space-y-8">
          {visible.map((p, idx) => (
            <article
              key={p.key}
              className={`grid grid-cols-1 items-center gap-8 rounded-2xl border border-[#E6E2DC] bg-white p-6 rise-card-shadow sm:p-8 lg:grid-cols-2 ${
                idx % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''
              }`}
            >
              <div>
                <div className="mb-3 inline-flex items-center gap-3">
                  {p.icon}
                  <h2 className="text-[24px] font-extrabold text-[#111111]">{p.title}</h2>
                </div>
                <p className="text-[14.5px] leading-[1.65] text-[#4C4744]">{p.subtitle}</p>
                <ul className="mt-5 space-y-2.5">
                  {p.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2.5 text-[14px] text-[#2B2724]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E85404]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to="/research"
                    className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#DF5205] hover:text-[#B84000]"
                  >
                    {lang === 'te' ? 'సంబంధిత ప్రచురణలు' : 'Related publications'}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
              <div className="overflow-hidden rounded-xl bg-[#F3EDE6]">
                <img
                  src={p.image}
                  alt={p.title}
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
