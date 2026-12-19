import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { useLanguage } from '../context/LanguageContext';

interface FaqItem {
  q: { en: string; te: string };
  a: { en: string; te: string };
}

const FAQ_ITEMS: FaqItem[] = [
  {
    q: {
      en: 'What is RISE — Research | Consulting | Management?',
      te: 'RISE — పరిశోధన | కన్సల్టింగ్ | నిర్వహణ అంటే ఏమిటి?',
    },
    a: {
      en: 'RISE (Indian Political Research and Analysis) is an Andhra Pradesh-focused research, political consulting, and public engagement organisation founded by Dr. Praveen Pullata, headquartered in Vijayawada.',
      te: 'RISE అనేది డా. ప్రవీణ్ పుల్లట స్థాపించిన ఆంధ్రప్రదేశ్ కేంద్రిత పరిశోధన, రాజకీయ కన్సల్టింగ్ మరియు ప్రజా భాగస్వామ్య సంస్థ. దీని ప్రధాన కార్యాలయం విజయవాడలో ఉంది.',
    },
  },
  {
    q: {
      en: 'How are RISE constituency surveys and rankings conducted?',
      te: 'RISE నియోజకవర్గ సర్వేలు మరియు ర్యాంకింగ్స్ ఎలా నిర్వహిస్తారు?',
    },
    a: {
      en: 'Surveys evaluate leadership effectiveness, results-driven public service, grassroots accessibility, and constituent sentiment through structured field sampling and mixed-method data analysis.',
      te: 'నాయకత్వ పటిమ, ఫలితాల ఆధారిత ప్రజా సేవ, ప్రజలతో అనుసంధానం మరియు నియోజకవర్గ అభివృద్ధి సూచీల ఆధారంగా క్షేత్రస్థాయి సర్వేలు నిర్వహిస్తారు.',
    },
  },
  {
    q: {
      en: 'Where can I verify RISE’s corporate registrations?',
      te: 'RISE సంస్థాగత రిజిస్ట్రేషన్ వివరాలను ఎక్కడ ధృవీకరించవచ్చు?',
    },
    a: {
      en: 'Visit About → Corporate Records (/about#records) for the publicly listed CIN numbers, incorporation dates, and registered addresses of RYT Research and Rise Private Limited, RISE Good Soul Private Limited, and RISE Wellness Private Limited, linked to public MCA directories.',
      te: 'About → Corporate Records పేజీలో RYT రీసెర్చ్ & రైజ్, రైజ్ గుడ్ సోల్ మరియు రైజ్ వెల్నెస్ సంస్థల CIN నంబర్లు మరియు అధికారిక MCA డైరెక్టరీ లింకులను చూడవచ్చు.',
    },
  },
  {
    q: {
      en: 'How can I attend or collaborate on community health camps like Sompeta?',
      te: 'సోంపేట వంటి ఉచిత వైద్య శిబిరాలలో ఎలా భాగస్వామ్యం కావచ్చు?',
    },
    a: {
      en: 'Community volunteers, doctors, and local organisations can register via Get Involved (/get-involved) or write to info@rise.org specifying your district in North Andhra, Coastal Andhra, or Rayalaseema.',
      te: 'వాలంటీర్లు, వైద్యులు మరియు స్థానిక సంస్థలు Get Involved పేజీలో నమోదు చేసుకోవచ్చు లేదా info@rise.org కు మీ జిల్లా వివరాలతో ఈమెయిల్ చేయవచ్చు.',
    },
  },
  {
    q: {
      en: 'How do I receive official updates, briefings, and press releases?',
      te: 'RISE అప్‌డేట్‌లు మరియు పత్రికా ప్రకటనలను ఎలా పొందవచ్చు?',
    },
    a: {
      en: 'Use the Get Updates subscription form on the Home page or Contact page (/contact#notify), and follow Dr. Praveen Pullata’s official X and LinkedIn profiles linked in our Leadership section.',
      te: 'హోమ్ పేజీ లేదా సంప్రదింపు పేజీ (/contact#notify) లోని Get Updates ఫారమ్ ద్వారా నమోదు చేసుకోవచ్చు మరియు అధికారిక X, LinkedIn ప్రొఫైళ్లను అనుసరించవచ్చు.',
    },
  },
];

export const FaqPage: React.FC = () => {
  const { lang } = useLanguage();
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow={lang === 'te' ? 'తరచుగా అడిగే ప్రశ్నలు' : 'FREQUENTLY ASKED QUESTIONS'}
        breadcrumb="FAQ"
        title={lang === 'te' ? 'తరచుగా అడిగే ప్రశ్నలు' : 'Frequently asked questions'}
        description={
          lang === 'te'
            ? 'RISE పరిశోధన, సర్వేలు, సంస్థాగత రికార్డులు మరియు ప్రజా భాగస్వామ్యంపై సాధారణ ప్రశ్నలకు సమాధానాలు.'
            : 'Clear answers about RISE’s research methodology, surveys, corporate registrations, regional programmes, and how to get involved.'
        }
      />

      <section className="rise-container max-w-3xl py-12">
        <div className="divide-y divide-[#EAE4DC] overflow-hidden rounded-2xl border border-[#E6E2DC] bg-white rise-card-shadow">
          {FAQ_ITEMS.map((item, idx) => {
            const open = openIdx === idx;
            return (
              <div key={item.q.en}>
                <button
                  type="button"
                  onClick={() => setOpenIdx(open ? -1 : idx)}
                  aria-expanded={open}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-[#FCF8F4]"
                >
                  <span className="text-[15.5px] font-bold text-[#141214]">
                    {lang === 'te' ? item.q.te : item.q.en}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#E85404] transition-transform duration-200 ${
                      open ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {open && (
                  <div className="px-6 pb-5 text-[14.5px] leading-[1.7] text-[#4C4744]">
                    {lang === 'te' ? item.a.te : item.a.en}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#EDE3D6] bg-[#F7F1EA] p-6">
          <div>
            <h2 className="text-[17px] font-bold text-[#141214]">
              {lang === 'te' ? 'ఇంకా ఏవైనా ప్రశ్నలు ఉన్నాయా?' : 'Have another question?'}
            </h2>
            <p className="mt-0.5 text-[13.5px] text-[#554F4A]">
              {lang === 'te'
                ? 'మా సమన్వయ బృందం మీకు సహాయం చేయడానికి సిద్ధంగా ఉంది.'
                : 'Reach out directly to our Vijayawada coordination desk.'}
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 rounded-[7px] bg-[#E85404] px-5 py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#CF4700]"
          >
            <span>{lang === 'te' ? 'సంప్రదించండి' : 'Contact RISE'}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};
