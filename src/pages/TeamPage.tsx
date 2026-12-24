import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { FOUNDER_DATA, TEAM_MEMBERS, pick } from '../data/blueprintData';
import { useLanguage } from '../context/LanguageContext';

const CARD = 'overflow-hidden rounded-2xl border border-[#DCE1EA] bg-white rise-card-shadow';
const PHOTO = 'aspect-[5/6] w-full bg-[#0B1D3A] object-cover object-top';

export const TeamPage: React.FC = () => {
  const { lang, localePath } = useLanguage();

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow={lang === 'te' ? 'నాయకత్వం & బృందం' : 'Leadership & Consultants'}
        title={lang === 'te' ? 'మా బృందం' : 'Our Team'}
        description={
          lang === 'te'
            ? 'RISE పరిశోధన, వ్యూహం మరియు ప్రచార పనుల వెనుక ఉన్న వ్యక్తులు.'
            : 'The people behind RISE research, strategy and campaign work.'
        }
        breadcrumb={lang === 'te' ? 'మా బృందం' : 'Our Team'}
      />

      <section className="py-16 lg:py-24">
        <div className="rise-container">
          <div className="grid max-w-[1040px] gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <article className={CARD}>
              <img src={FOUNDER_DATA.portraitSquare} alt={pick(FOUNDER_DATA.name, lang)} className={PHOTO} />
              <div className="p-6">
                <h2 className="text-[19px] font-bold text-[#0B1D3A]">{pick(FOUNDER_DATA.name, lang)}</h2>
                <p className="mt-1 text-[13.5px] font-medium leading-snug text-[#8B6A2A]">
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
            </article>

            {TEAM_MEMBERS.map((member) => (
              <article key={member.id} className={CARD}>
                <img src={member.image} alt={pick(member.name, lang)} className={PHOTO} />
                <div className="p-6">
                  <h2 className="text-[19px] font-bold text-[#0B1D3A]">{pick(member.name, lang)}</h2>
                  <p className="mt-1 text-[13.5px] font-medium text-[#8B6A2A]">{pick(member.role, lang)}</p>
                  <p className="mt-1 text-[13.5px] text-[#5D6675]">{pick(member.credential, lang)}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
