import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowRight, ExternalLink, FileText, Search, Trophy } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { PublicationModal } from '../components/Modals';
import {
  pickText,
  PUBLICATIONS,
  SURVEY_TOP_10_MLAS,
  type PublicationItem,
  type PublicationKind,
} from '../data/content';
import { useLanguage } from '../context/LanguageContext';

export const ResearchPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const [params, setParams] = useSearchParams();
  const kindParam = (params.get('kind') as PublicationKind | null) || 'All';
  const [query, setQuery] = useState('');
  const [selectedPub, setSelectedPub] = useState<PublicationItem | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PUBLICATIONS.filter((pub) => {
      if (kindParam !== 'All' && pub.kind !== kindParam) return false;
      if (!q) return true;
      return (
        pub.title.en.toLowerCase().includes(q) ||
        pub.title.te.toLowerCase().includes(q) ||
        pub.excerpt.en.toLowerCase().includes(q) ||
        pub.kind.toLowerCase().includes(q) ||
        (pub.sourceName || '').toLowerCase().includes(q)
      );
    });
  }, [kindParam, query]);

  const kinds: { key: 'All' | PublicationKind; label: string }[] = [
    { key: 'All', label: t.common.all },
    { key: 'Reports', label: t.publications.chips.reports },
    { key: 'Studies', label: t.publications.chips.studies },
    { key: 'Briefings', label: t.publications.chips.briefings },
  ];

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow={lang === 'te' ? 'పరిశోధన & ప్రచురణలు' : 'RESEARCH & PUBLICATIONS'}
        breadcrumb={lang === 'te' ? 'పరిశోధన' : 'Research'}
        title={t.publications.heading}
        description={t.publications.description}
      />

      <section className="rise-container py-10">
        {/* Search + Filter Controls */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-2">
            {kinds.map((k) => {
              const active = kindParam === k.key;
              return (
                <button
                  key={k.key}
                  type="button"
                  onClick={() =>
                    k.key === 'All' ? setParams({}) : setParams({ kind: k.key })
                  }
                  className={`cursor-pointer rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors ${
                    active
                      ? 'bg-[#E85404] text-white'
                      : 'border border-[#DDD7CF] bg-white text-[#3C3734] hover:border-[#E85404] hover:text-[#E85404]'
                  }`}
                >
                  {k.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C857E]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.common.searchPlaceholder}
              className="w-full rounded-lg border border-[#DCD6CE] bg-white py-2 pl-9 pr-3 text-[13.5px] text-[#141214] placeholder:text-[#8E8780] focus:border-[#E85404] focus:outline-none focus:ring-2 focus:ring-[#E85404]/15"
            />
          </div>
        </div>

        {/* Publications Grid */}
        {filtered.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[#DCD4CA] bg-[#FAF6F1] p-12 text-center text-[14.5px] text-[#5C5550]">
            {lang === 'te'
              ? 'మీ శోధనకు సరిపోయే ప్రచురణలు లభించలేదు.'
              : 'No publications matched your search.'}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((pub) => (
              <article
                key={pub.id}
                onClick={() => setSelectedPub(pub)}
                className="rise-card-shadow rise-card-shadow-hover group flex cursor-pointer flex-col justify-between rounded-xl border border-[#E6E2DC] bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11.5px]">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDF0E6] px-2.5 py-1 font-bold text-[#D94F04]">
                      <FileText className="h-3 w-3" />
                      {lang === 'te' ? pub.kindTe : pub.kind}
                    </span>
                    <span className="text-[#6B645E]">{pub.date}</span>
                  </div>

                  <h3 className="mt-4 text-[17px] font-bold leading-[1.35] text-[#141214] transition-colors group-hover:text-[#E85404]">
                    {pickText(pub.title, lang)}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-[1.58] text-[#4C4744]">
                    {pickText(pub.excerpt, lang)}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#F0EAE2] pt-4 text-[12.5px]">
                  <span className="truncate text-[#6F6862]">
                    {pub.sourceName || pub.date}
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 font-bold text-[#DF5205]">
                    {t.common.downloadPdf}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Featured Verified Data Table: RISE Survey 2026 Top 10 MLAs */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-[#E6E2DC] bg-white rise-card-shadow">
          <div className="flex flex-wrap items-center justify-between gap-4 bg-[#242423] px-6 py-5 text-white">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#E85404]">
                <Trophy className="h-5 w-5 text-white" />
              </span>
              <div>
                <h2 className="text-[19px] font-extrabold sm:text-[21px]">
                  {lang === 'te'
                    ? 'RISE సర్వే 2026: ఆంధ్రప్రదేశ్ టాప్ 10 ఎమ్మెల్యేలు'
                    : 'RISE Survey 2026: Andhra Pradesh Top 10 Performing MLAs'}
                </h2>
                <p className="text-[12.5px] text-white/75">
                  {lang === 'te'
                    ? 'మూలం: తెలుగు వన్‌ఇండియా (15 జూన్ 2026) కథనం ఆధారంగా'
                    : 'As reported by OneIndia Telugu (15 Jun 2026) · Leadership, Performance, People First'}
                </p>
              </div>
            </div>
            <a
              href="https://telugu.oneindia.com/news/andhra-pradesh/rise-survey-2026-top-10-performing-mlas-of-andhra-pradesh-announced-gadde-rama-mohan-ranks-first-492141.html"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-[7px] border border-white/35 bg-white/10 px-4 py-2 text-[12.5px] font-semibold text-white transition-colors hover:border-[#F26A1B] hover:bg-[#E85404]"
            >
              <span>OneIndia Telugu</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] text-left text-[14px]">
              <thead className="border-b border-[#EDE7DF] bg-[#FAF6F1] text-[12px] font-bold uppercase tracking-wider text-[#5C5550]">
                <tr>
                  <th className="px-6 py-3 w-20">{lang === 'te' ? 'ర్యాంక్' : 'Rank'}</th>
                  <th className="px-6 py-3">{lang === 'te' ? 'ఎమ్మెల్యే పేరు' : 'Representative'}</th>
                  <th className="px-6 py-3">{lang === 'te' ? 'నియోజకవర్గం' : 'Constituency'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0EAE2]">
                {SURVEY_TOP_10_MLAS.map((row) => (
                  <tr
                    key={row.rank}
                    className={row.rank === 1 ? 'bg-[#FDF6F0]' : 'hover:bg-[#FCF9F6]'}
                  >
                    <td className="px-6 py-3">
                      <span
                        className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-[12.5px] font-bold ${
                          row.rank === 1
                            ? 'bg-[#E85404] text-white'
                            : row.rank <= 3
                            ? 'bg-[#FDE6D4] text-[#C84500]'
                            : 'bg-[#EFEAE3] text-[#4A4440]'
                        }`}
                      >
                        {row.rank}
                      </span>
                    </td>
                    <td className="px-6 py-3 font-semibold text-[#141214]">
                      {lang === 'te' ? row.nameTe : row.name}
                      {row.note && (
                        <span className="ml-2 rounded bg-[#FDF0E6] px-2 py-0.5 text-[11px] font-bold text-[#D94F04]">
                          {lang === 'te' ? 'మంత్రి' : row.note}
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-3 text-[#4E4946]">
                      {lang === 'te' ? row.constituencyTe : row.constituency}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <PublicationModal pub={selectedPub} onClose={() => setSelectedPub(null)} />
    </div>
  );
};
