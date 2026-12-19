import React, { useMemo, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CircleArrow } from '../components/BrandIcons';
import { ArticleModal } from '../components/Modals';
import {
  LATEST_UPDATES,
  NEWSROOM_ITEMS,
  pickText,
  type NewsItem,
  type UpdateItem,
} from '../data/content';
import { useLanguage } from '../context/LanguageContext';

const ASIACONNECT_ITEM: NewsItem = {
  id: 'news-asiaconnect-profile',
  type: 'Feature Profile',
  typeTe: 'ప్రత్యేక కథనం',
  date: '10 Jul 2024',
  dateTe: '10 జులై 2024',
  title: {
    en: 'Mastering political landscapes: Praveen Pullata & RISE',
    te: 'రాజకీయ వ్యూహాల్లో ప్రవీణ్ పుల్లట & RISE విజయగాథ',
  },
  excerpt: {
    en: 'AsiaConnect Magazine feature detailing Dr. Praveen Pullata’s work in political strategy, research, and campaign consultancy.',
    te: 'రాజకీయ వ్యూహం, పరిశోధన మరియు ప్రచార నిర్వహణలో డా. ప్రవీణ్ పుల్లట కృషిపై AsiaConnect మ్యాగజైన్ కథనం.',
  },
  body: [
    {
      en: 'Published on 10 July 2024, AsiaConnect Magazine highlighted Dr. Praveen Pullata’s 15-year journey from journalism to founding RISE — Indian Political Research and Analysis.',
      te: '10 జులై 2024న AsiaConnect మ్యాగజైన్ ప్రచురించిన ఈ కథనం డా. ప్రవీణ్ పుల్లట 15 ఏళ్ల ప్రయాణాన్ని వివరించింది.',
    },
    {
      en: 'The article notes recognitions including Best Election Strategist (Indian Business Awards 2024), Best Entrepreneur of the Year 2023, and Top Media Management Professional 2022.',
      te: '2022–2024 మధ్య లభించిన జాతీయ పురస్కారాలను ఈ కథనం ప్రస్తావించింది.',
    },
  ],
  image: '/images/media/asiaconnect.jpg',
  source: 'AsiaConnect Magazine',
  sourceUrl: 'https://asiaconnectmagazine.com/mastering-political-landscapes-the-success-story-of-praveen-pullata/',
};

export const NewsroomPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const [filter, setFilter] = useState<string>('All');
  const [selected, setSelected] = useState<UpdateItem | NewsItem | null>(null);

  const combined = useMemo(() => {
    const u = LATEST_UPDATES.map((item) => ({
      item,
      kind: item.category,
      kindLabel: lang === 'te' ? item.categoryTe : item.category,
      dateLabel: lang === 'te' ? item.dateTe : item.date,
      summary: pickText(item.summary, lang),
      source: item.sourceName,
      sourceUrl: item.sourceUrl,
    }));
    const n = [...NEWSROOM_ITEMS, ASIACONNECT_ITEM].map((item) => ({
      item,
      kind: item.type,
      kindLabel: lang === 'te' ? item.typeTe : item.type,
      dateLabel: lang === 'te' ? item.dateTe : item.date,
      summary: pickText(item.excerpt, lang),
      source: item.source,
      sourceUrl: item.sourceUrl,
    }));
    return [...u, ...n];
  }, [lang]);

  const categories = ['All', 'Research', 'Initiative', 'Activity', 'Media Coverage', 'Feature Profile', 'Survey Coverage'];
  const visible = filter === 'All' ? combined : combined.filter((c) => c.kind === filter);

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow={lang === 'te' ? 'న్యూస్‌రూమ్ & మీడియా కవరేజ్' : 'NEWSROOM & MEDIA COVERAGE'}
        breadcrumb={lang === 'te' ? 'న్యూస్‌రూమ్' : 'Newsroom'}
        title={t.newsroom.heading}
        description={
          lang === 'te'
            ? 'OneIndia Telugu, HMTV, OkTelugu, Daily Excelsior, Founder Magazine మరియు AsiaConnect Magazine ప్రచురించిన అసలు కథనాలు.'
            : 'Verified press coverage, surveys, feature profiles, and regional initiatives sourced directly from published media reports.'
        }
      />

      <section className="rise-container py-10">
        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors ${
                filter === cat
                  ? 'bg-[#E85404] text-white'
                  : 'border border-[#DDD7CF] bg-white text-[#3C3734] hover:border-[#E85404] hover:text-[#E85404]'
              }`}
            >
              {cat === 'All' ? t.common.all : cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {visible.map(({ item, kindLabel, dateLabel, summary, source, sourceUrl }) => (
            <article
              key={item.id}
              onClick={() => setSelected(item)}
              className="rise-card-shadow rise-card-shadow-hover group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-[#E6E2DC] bg-white"
            >
              <div
                className={`aspect-[16/9] w-full overflow-hidden border-b border-[#EFEAE2] ${
                  item.image.includes('/client/praveen-pullata')
                    ? 'bg-[#E3E3E3]'
                    : item.image.includes('oktelugu') || item.image.includes('hmtv_sompeta')
                    ? 'bg-white'
                    : 'bg-[#F2ECE4]'
                }`}
              >
                <img
                  src={item.image}
                  alt={pickText(item.title, lang)}
                  className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.03] ${
                    item.image.includes('/client/praveen-pullata') || item.image.includes('oktelugu') || item.image.includes('hmtv_sompeta')
                      ? 'object-contain'
                      : 'object-cover object-top'
                  }`}
                />
              </div>
              <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-[11.5px]">
                    <span className="font-bold text-[#DF5205]">{kindLabel}</span>
                    <span className="text-[#A49C95]">·</span>
                    <span className="text-[#5C5652]">{dateLabel}</span>
                    {source && (
                      <>
                        <span className="text-[#A49C95]">·</span>
                        <span className="font-medium text-[#3C3734]">{source}</span>
                      </>
                    )}
                  </div>
                  <h3 className="mt-1.5 text-[18px] font-bold leading-snug text-[#141214] group-hover:text-[#E85404]">
                    {pickText(item.title, lang)}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#4C4744]">
                    {summary}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2">
                  {sourceUrl ? (
                    <a
                      href={sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#DF5205] hover:underline"
                    >
                      <span>{lang === 'te' ? 'మూలం చూడండి' : 'Original article'}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : (
                    <span />
                  )}
                  <CircleArrow />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ArticleModal item={selected} onClose={() => setSelected(null)} />
    </div>
  );
};
