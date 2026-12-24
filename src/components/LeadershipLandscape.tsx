import React from 'react';
import { CircleCheck, Landmark, UserCheck, UsersRound } from 'lucide-react';
import { WHO_WE_SERVE, pick } from '../data/blueprintData';
import { useLanguage } from '../context/LanguageContext';

const CARD_ICONS = [UsersRound, Landmark, UserCheck];

/** Home, second screen: who RISE works with. */
export const LeadershipLandscape: React.FC = () => {
  const { lang } = useLanguage();

  return (
    <section className="relative overflow-hidden border-b border-[#DFD0B2] bg-[#F7F1EA] pb-14 lg:pb-16">
      {/* Photo: right-hand side on desktop, under the text on smaller screens */}
      <div aria-hidden="true" className="absolute right-0 top-0 hidden h-[440px] w-[60%] lg:block">
        <img
          src="/images/leadership-landscape.webp"
          alt=""
          className="h-full w-full object-cover object-[60%_30%]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#F7F1EA_0%,rgba(247,241,234,0)_22%)]" />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#F7F1EA] to-transparent" />
      </div>
      <div className="rise-container relative">
        <div className="relative pt-12 lg:min-h-[384px] lg:w-[50%] lg:pt-14">
          <img
            src="/images/parliament-sketch.webp"
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="pointer-events-none absolute bottom-0 left-[8%] hidden w-[72%] mix-blend-multiply [mask-image:radial-gradient(ellipse_50%_90%_at_50%_80%,#000_55%,transparent_100%)] lg:block"
          />
          <p className="relative border-l-4 border-[#CFA04A] pl-3 text-[13px] font-bold uppercase tracking-[0.06em] text-[#A87A24] sm:text-[15px]">
            {lang === 'te' ? 'నాయకత్వ ముఖచిత్రం' : 'The Leadership Landscape'}
          </p>
          <h2 className="relative mt-4 text-[30px] font-bold leading-[1.2] tracking-[-0.025em] text-[#0B1D3A] sm:text-[38px] lg:text-[34px] xl:text-[40px]">
            <span className="block">
              {lang === 'te' ? 'నాయకత్వాన్ని అర్థం చేసుకోవడం.' : 'Understanding Leadership.'}
            </span>
            <span className="block">
              {lang === 'te' ? 'సరైన నిర్ణయాలకు తోడ్పడటం.' : 'Advancing Informed Decisions.'}
            </span>
          </h2>
          <p className="relative mt-4 max-w-[460px] text-[16px] leading-[1.6] text-[#3C434F] sm:text-[17px]">
            {lang === 'te'
              ? 'రాజకీయ సంస్థలు, ప్రజాప్రతినిధులు మరియు ఆశావహ నాయకుల కోసం సమగ్ర పరిశోధన, విశ్లేషణ విధానం.'
              : 'An integrated research and analytical framework serving political organisations, elected representatives and aspiring leaders.'}
          </p>
        </div>

        <img
          src="/images/leadership-landscape.webp"
          alt=""
          className="mt-7 aspect-[2/1] w-full rounded-2xl object-cover lg:hidden"
          loading="lazy"
        />

        <div className="mt-6 grid gap-5 lg:mt-0 lg:grid-cols-3">
          {WHO_WE_SERVE.map((card, idx) => {
            const Icon = CARD_ICONS[idx];
            return (
              <article
                key={card.id}
                className="relative overflow-hidden rounded-2xl border border-[#EADFCB] bg-[#FFFDFA] p-6 pb-14 shadow-[0_14px_34px_-18px_rgba(11,29,58,0.35)]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex flex-1 items-center gap-4">
                    <span className="text-[30px] font-bold leading-none text-[#CFA04A]">{card.code}</span>
                    <span className="h-px w-full max-w-[110px] bg-[#E0C48C]" />
                  </div>
                  <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#FBE6BF] text-[#0B1D3A]">
                    <Icon className="h-7 w-7" strokeWidth={1.8} />
                  </span>
                </div>
                <h3 className="mt-1 text-[23px] font-bold leading-tight tracking-[-0.02em] text-[#0B1D3A] xl:text-[25px]">
                  {pick(card.title, lang)}
                </h3>
                <p className="mt-1.5 text-[13.5px] font-medium leading-snug text-[#4A5260]">
                  {pick(card.subtitle, lang)}
                </p>
                <p className="mt-4 text-[14.5px] leading-[1.6] text-[#1C2A40]">{pick(card.summary, lang)}</p>
                <ul className="mt-4 space-y-2.5 border-t border-[#ECE5DA] pt-4">
                  {card.points.map((pt) => (
                    <li key={pt.en} className="flex items-start gap-3 text-[13.5px] leading-snug text-[#1C2A40]">
                      <CircleCheck className="h-[18px] w-[18px] shrink-0 fill-[#CFA04A] text-[#FFFDFA]" />
                      <span>{pick(pt, lang)}</span>
                    </li>
                  ))}
                </ul>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 200 42"
                  className="absolute bottom-0 right-0 w-[48%] max-w-[220px]"
                >
                  <path d="M0 42C75 38 145 24 200 0V42Z" fill="#CFA04A" />
                  <path d="M22 42C90 38 150 27 200 8V42Z" fill="#14305C" />
                </svg>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
