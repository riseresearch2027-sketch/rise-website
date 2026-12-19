import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, MapPin } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { AndhraPradeshMap } from '../components/AndhraPradeshMap';
import {
  FIELD_ACTIVITIES,
  LATEST_UPDATES,
  pickText,
  REGIONS,
  type RegionKey,
} from '../data/content';
import { useLanguage } from '../context/LanguageContext';

export const RegionsPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const [params, setParams] = useSearchParams();
  const raw = params.get('region') as RegionKey | null;
  const activeKey: RegionKey =
    raw === 'north-andhra' || raw === 'coastal-andhra' || raw === 'rayalaseema'
      ? raw
      : 'coastal-andhra';

  const current = REGIONS.find((r) => r.key === activeKey) || REGIONS[1];
  const regionUpdates = LATEST_UPDATES.filter((u) => u.region === activeKey);
  const regionFields = FIELD_ACTIVITIES.filter((f) => f.region === activeKey);

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow={lang === 'te' ? 'ప్రాంతీయ కార్యక్రమాలు' : 'REGIONAL FOOTPRINT'}
        breadcrumb={t.regions.heading}
        title={t.regions.heading}
        description={t.regions.description}
      />

      <section className="rise-container py-10">
        <div className="grid grid-cols-1 gap-8 rounded-2xl border border-[#EDE3D6] bg-[#F7F1EA] p-6 sm:p-8 lg:grid-cols-[1.05fr_1fr] lg:items-center">
          <div className="flex flex-col items-center">
            <AndhraPradeshMap
              activeRegion={activeKey}
              onSelectRegion={(r) => setParams({ region: r })}
              className="w-full max-w-[380px]"
            />
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {REGIONS.map((reg) => (
                <button
                  key={reg.key}
                  type="button"
                  onClick={() => setParams({ region: reg.key })}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-[12.5px] font-semibold transition-colors ${
                    reg.key === activeKey
                      ? 'bg-[#E85404] text-white'
                      : 'border border-[#D8CBB9] bg-white text-[#2E2A27] hover:border-[#E85404]'
                  }`}
                >
                  <MapPin className="h-3.5 w-3.5" />
                  {pickText(reg.name, lang)}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-[#E9DDD0] bg-white p-6">
            <span className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-wider text-[#E85404]">
              <MapPin className="h-3.5 w-3.5" />
              {pickText(current.shortDesc, lang)}
            </span>
            <h2 className="mt-2 text-[26px] font-extrabold text-[#111111]">
              {pickText(current.name, lang)}
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.65] text-[#4A4542]">
              {pickText(current.overview, lang)}
            </p>
            <p className="mt-3 text-[12.5px] text-[#6A635D]">
              <strong className="text-[#23201E]">
                {lang === 'te' ? 'జిల్లాలు: ' : 'Districts: '}
              </strong>
              {pickText(current.districts, lang)}
            </p>

            <div className="mt-5 grid grid-cols-3 gap-3 border-y border-[#F0EAE2] py-4">
              {current.metrics.map((m) => (
                <div key={m.value}>
                  <div className="text-[22px] font-extrabold text-[#E85404]">
                    {m.value}
                  </div>
                  <div className="text-[11px] font-medium text-[#5E5852]">
                    {pickText(m.label, lang)}
                  </div>
                </div>
              ))}
            </div>

            <ul className="mt-4 space-y-2">
              {current.focusAreas.map((f) => (
                <li
                  key={f.en}
                  className="flex items-start gap-2 text-[13.5px] text-[#2B2724]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E85404]" />
                  <span>{pickText(f, lang)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Regional highlights */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {[...regionUpdates, ...regionFields].map((item) => {
            const title = 'title' in item ? item.title : item.label;
            const desc = item.summary;
            return (
              <div
                key={item.id}
                className="flex gap-4 rounded-xl border border-[#E6E2DC] bg-white p-4 rise-card-shadow"
              >
                <img
                  src={item.image}
                  alt={pickText(title, lang)}
                  className="h-24 w-32 shrink-0 rounded-lg object-cover"
                />
                <div>
                  <div className="text-[11.5px] font-bold text-[#DF5205]">
                    {item.date}
                  </div>
                  <h3 className="mt-1 text-[16px] font-bold text-[#141214]">
                    {pickText(title, lang)}
                  </h3>
                  <p className="mt-1 text-[13px] leading-[1.5] text-[#4C4744]">
                    {pickText(desc, lang)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
