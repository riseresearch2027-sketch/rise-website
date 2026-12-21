import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { FOUNDER_DATA, pick } from '../data/blueprintData';
import { useLanguage } from '../context/LanguageContext';
import { SITE_FLAGS } from '../config/siteFlags';

/**
 * Advisory Team page — hidden from navigation menus while SITE_FLAGS.showTeam === false.
 * Ready to expand immediately once client supplies approved bios and portraits.
 */
export const TeamPage: React.FC = () => {
  const { lang, localePath } = useLanguage();

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow={lang === 'te' ? 'నాయకత్వం & బృందం' : 'Advisory Team'}
        title={lang === 'te' ? 'నాయకత్వ బృందం' : 'Leadership & Senior Analysts'}
        description={
          lang === 'te'
            ? 'ఎన్నికల పరిశోధన, డేటా ఇంజనీరింగ్ మరియు క్షేత్ర సమన్వయ బృందం.'
            : 'Multidisciplinary specialists across psephology, GIS mapping, and campaign operations.'
        }
        breadcrumb={lang === 'te' ? 'బృందం' : 'Team'}
      />

      <section className="py-16 lg:py-24">
        <div className="rise-container">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="overflow-hidden rounded-2xl border border-[#DCE1EA] bg-white rise-card-shadow">
              <div className="aspect-square bg-[#0B1D3A]">
                <img
                  src={FOUNDER_DATA.portraitSquare}
                  alt={pick(FOUNDER_DATA.name, lang)}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="p-6">
                <p className="text-[18px] font-bold text-[#0B1D3A]">
                  {pick(FOUNDER_DATA.name, lang)}
                </p>
                <p className="mt-1 text-[13px] font-medium text-[#B8924A]">
                  {pick(FOUNDER_DATA.role, lang)}
                </p>
                <Link
                  to={localePath('/about#founder')}
                  className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0B1D3A] hover:text-[#B8924A]"
                >
                  <span>{lang === 'te' ? 'పూర్తి ప్రొఫైల్' : 'View full profile'}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {!SITE_FLAGS.showTeam && (
              <div className="flex flex-col justify-center rounded-2xl border border-dashed border-[#DFD0B2] bg-[#F5EFE3]/50 p-8 md:col-span-1 lg:col-span-2">
                <ShieldCheck className="h-7 w-7 text-[#B8924A]" />
                <h2 className="mt-3 text-[20px] font-bold text-[#0B1D3A]">
                  {lang === 'te'
                    ? 'అదనపు బృంద ప్రొఫైల్స్ నిర్ధారణలో ఉన్నాయి'
                    : 'Additional team profiles pending client clearance'}
                </h2>
                <p className="mt-2 max-w-xl text-[14.5px] leading-relaxed text-[#3C434F]">
                  {lang === 'te'
                    ? 'అధికారిక పేర్లు, హోదాలు మరియు ఫోటోలు RISE బృందం నుండి అందిన వెంటనే ఈ విభాగం పబ్లిక్ మెనూలో ప్రదర్శించబడుతుంది.'
                    : 'This page remains unlisted from primary navigation until RISE provides approved team names, designations, biographies, and portrait clearances.'}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
