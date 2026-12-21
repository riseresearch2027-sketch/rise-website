import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { OFFICIAL_FAQS, pick } from '../data/blueprintData';
import { useLanguage } from '../context/LanguageContext';

export const FaqPage: React.FC = () => {
  const { lang, localePath } = useLanguage();
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow={lang === 'te' ? 'తరచుగా అడిగే ప్రశ్నలు' : 'Governance & FAQs'}
        title={
          lang === 'te'
            ? 'RISE సేవలు & గోప్యతపై ముఖ్య ప్రశ్నలు'
            : 'Frequently Asked Questions'
        }
        description={
          lang === 'te'
            ? 'పక్షపాతరహిత నిబద్ధత, విశ్లేషణ పద్ధతి, భౌగోళిక పరిధి మరియు డేటా గోప్యతపై స్పష్టమైన సమాధానాలు.'
            : 'Key answers on non-partisan independence, intelligence methodology, geographic scope, engagement options, and data confidentiality.'
        }
        breadcrumb={lang === 'te' ? 'ప్రశ్నలు' : 'FAQs'}
      />

      <section className="py-16 lg:py-24">
        <div className="rise-container max-w-4xl">
          <div className="space-y-4">
            {OFFICIAL_FAQS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={item.q.en}
                  className={`overflow-hidden rounded-2xl border transition-colors ${
                    isOpen
                      ? 'border-[#B8924A] bg-[#FAF7F0]'
                      : 'border-[#DCE1EA] bg-white hover:border-[#B8924A]/60'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="flex items-center gap-3.5 text-[16.5px] font-bold text-[#0B1D3A]">
                      <span className="font-mono text-[12px] font-bold text-[#B8924A]">
                        0{idx + 1}
                      </span>
                      <span>{pick(item.q, lang)}</span>
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#B8924A] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#DFD0B2] px-6 py-5 pl-14 text-[15px] leading-[1.72] text-[#3C434F]">
                      {pick(item.a, lang)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-2xl border border-[#1F3B68] bg-[#0B1D3A] p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h2 className="text-[20px] font-bold">
                {lang === 'te' ? 'మరిన్ని వివరాలు కావాలా?' : 'Need a tailored scoping answer?'}
              </h2>
              <p className="mt-1 text-[14px] text-white/75">
                {lang === 'te'
                  ? 'మా వ్యూహాత్మక బృందంతో గోప్యంగా సంప్రదించండి.'
                  : 'Connect directly with our team for private discussions under a Non-Disclosure Agreement.'}
              </p>
            </div>
            <Link
              to={localePath('/contact')}
              className="inline-flex shrink-0 items-center gap-2 rounded-[8px] bg-[#B8924A] px-5 py-3 text-[13.5px] font-bold text-[#081428] hover:bg-[#CFA962]"
            >
              <span>{lang === 'te' ? 'బ్రీఫింగ్ కోరండి' : 'Request Briefing'}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
