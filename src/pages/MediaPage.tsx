import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { LightboxModal } from '../components/Modals';
import {
  AWARDS_PHOTOS,
  FIELD_ACTIVITIES,
  GALLERY_PHOTOS,
  pickText,
  type GalleryPhoto,
} from '../data/content';
import { useLanguage } from '../context/LanguageContext';

export const MediaPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') === 'field' ? 'field' : 'gallery';
  const regionFilter = params.get('region') || 'all';
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const extendedGallery: GalleryPhoto[] = [
    ...AWARDS_PHOTOS,
    ...GALLERY_PHOTOS,
    {
      id: 'gal-4',
      image: '/images/hero-speaker.jpg',
      caption: { en: 'Open community dialogue with residents in Andhra Pradesh', te: 'ఆంధ్రప్రదేశ్‌లో ప్రజా సంభాషణ' },
      location: { en: 'Coastal Andhra, AP', te: 'కోస్తాంధ్ర, ఆం.ప్ర.' },
      date: 'Dec 2026',
      region: 'coastal-andhra',
    },
    {
      id: 'gal-5',
      image: '/images/field-health.jpg',
      caption: { en: 'Preventive health consultation with senior citizens', te: 'వృద్ధులతో ఆరోగ్య సలహా కార్యక్రమం' },
      location: { en: 'Srikakulam, AP', te: 'శ్రీకాకుళం, ఆం.ప్ర.' },
      date: 'Dec 2026',
      region: 'north-andhra',
    },
    {
      id: 'gal-6',
      image: '/images/field-saplings.jpg',
      caption: { en: 'Volunteers planting saplings during community green drive', te: 'మొక్కలు నాటే కార్యక్రమంలో వాలంటీర్లు' },
      location: { en: 'Tirupati, Rayalaseema', te: 'తిరుపతి, రాయలసీమ' },
      date: 'Nov 2026',
      region: 'rayalaseema',
    },
  ];

  const filteredActivities =
    regionFilter === 'all'
      ? FIELD_ACTIVITIES
      : FIELD_ACTIVITIES.filter((a) => a.region === regionFilter);

  const filteredGallery =
    regionFilter === 'all'
      ? extendedGallery
      : extendedGallery.filter((g) => g.region === regionFilter);

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow={lang === 'te' ? 'మీడియా & క్షేత్రస్థాయి దృశ్యాలు' : 'MEDIA & FIELD ARCHIVE'}
        breadcrumb={lang === 'te' ? 'మీడియా' : 'Media'}
        title={tab === 'field' ? t.inTheField.heading : t.gallery.heading}
        description={
          lang === 'te'
            ? 'ఆంధ్రప్రదేశ్ అంతటా మా బృందాలు నిర్వహించిన ప్రజా సంభాషణలు, ఆరోగ్య శిబిరాలు మరియు కార్యక్రమాల చిత్రాలు.'
            : 'Visual stories from dialogues, health camps, sapling drives, and research sessions across Andhra Pradesh.'
        }
      />

      <section className="rise-container py-10">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex rounded-lg border border-[#E2DBD2] bg-[#FAF6F1] p-1">
            <button
              type="button"
              onClick={() => setParams({ tab: 'gallery' })}
              className={`cursor-pointer rounded-md px-4 py-1.5 text-[13px] font-semibold transition-colors ${
                tab === 'gallery'
                  ? 'bg-[#E85404] text-white'
                  : 'text-[#3C3734] hover:text-[#E85404]'
              }`}
            >
              {t.gallery.heading}
            </button>
            <button
              type="button"
              onClick={() => setParams({ tab: 'field' })}
              className={`cursor-pointer rounded-md px-4 py-1.5 text-[13px] font-semibold transition-colors ${
                tab === 'field'
                  ? 'bg-[#E85404] text-white'
                  : 'text-[#3C3734] hover:text-[#E85404]'
              }`}
            >
              {t.inTheField.heading}
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { key: 'all', label: t.common.all },
              { key: 'north-andhra', label: t.regions.northAndhra.name },
              { key: 'coastal-andhra', label: t.regions.coastalAndhra.name },
              { key: 'rayalaseema', label: t.regions.rayalaseema.name },
            ].map((r) => (
              <button
                key={r.key}
                type="button"
                onClick={() =>
                  setParams(
                    r.key === 'all' ? { tab } : { tab, region: r.key }
                  )
                }
                className={`cursor-pointer rounded-full px-3.5 py-1 text-[12px] font-semibold ${
                  regionFilter === r.key
                    ? 'bg-[#1F1D1C] text-white'
                    : 'border border-[#DDD7CF] text-[#4C4744] hover:border-[#1F1D1C]'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>

        {tab === 'field' ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {filteredActivities.map((act) => (
              <article
                key={act.id}
                className="rise-card-shadow overflow-hidden rounded-xl border border-[#E6E2DC] bg-white"
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={act.image}
                    alt={pickText(act.label, lang)}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <span className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#E85404]">
                    <MapPin className="h-3.5 w-3.5" />
                    {pickText(act.location, lang)}
                  </span>
                  <h3 className="mt-2 text-[18px] font-bold text-[#141214]">
                    {pickText(act.label, lang)}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-[1.55] text-[#4C4744]">
                    {pickText(act.summary, lang)}
                  </p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredGallery.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group overflow-hidden rounded-xl border border-[#E6E2DC] bg-white text-left rise-card-shadow cursor-pointer"
              >
                <div
                  className={`aspect-[4/3] w-full overflow-hidden ${
                    photo.id === 'award-wbr-cert' ? 'bg-[#101C36]' : 'bg-[#ECE6DE]'
                  }`}
                >
                  <img
                    src={photo.image}
                    alt={pickText(photo.caption, lang)}
                    className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
                      photo.id === 'award-wbr-cert'
                        ? 'object-contain'
                        : 'object-cover object-top'
                    }`}
                  />
                </div>
                <div className="p-4">
                  <p className="text-[13.5px] font-semibold text-[#141214] group-hover:text-[#E85404]">
                    {pickText(photo.caption, lang)}
                  </p>
                  <p className="mt-1 text-[11.5px] text-[#6B645E]">
                    {pickText(photo.location, lang)} · {photo.date}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      <LightboxModal
        photos={filteredGallery}
        activeIndex={lightboxIdx}
        onChangeIndex={setLightboxIdx}
      />
    </div>
  );
};
