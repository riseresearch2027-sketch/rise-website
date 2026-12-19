import React, { useEffect } from 'react';
import { Calendar, ChevronLeft, ChevronRight, ExternalLink, FileText, MapPin, X } from 'lucide-react';
import type { GalleryPhoto, NewsItem, PublicationItem, UpdateItem } from '../data/content';
import { pickText } from '../data/content';
import { useLanguage } from '../context/LanguageContext';

interface ArticleModalProps {
  item: UpdateItem | NewsItem | null;
  onClose: () => void;
}

export const ArticleModal: React.FC<ArticleModalProps> = ({ item, onClose }) => {
  const { lang, t } = useLanguage();

  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [item, onClose]);

  if (!item) return null;

  const isUpdate = 'category' in item;
  const badge = isUpdate
    ? lang === 'te' ? item.categoryTe : item.category
    : lang === 'te' ? item.typeTe : item.type;
  const dateLabel = lang === 'te' ? item.dateTe : item.date;
  const sourceLabel = isUpdate ? item.sourceName : item.source;
  const sourceUrl = item.sourceUrl;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t.common.close}
          className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[#1A1816] shadow-md transition-colors hover:bg-[#E85404] hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div
          className={`relative h-60 w-full overflow-hidden sm:h-72 ${
            item.image.includes('/client/praveen-pullata')
              ? 'bg-[#E3E3E3]'
              : item.image.includes('/media/oktelugu') || item.image.includes('/media/hmtv_sompeta')
              ? 'bg-white border-b border-[#EFE9E1]'
              : 'bg-[#F5F1EC]'
          }`}
        >
          <img
            src={item.image}
            alt={pickText(item.title, lang)}
            className={`h-full w-full ${
              item.image.includes('/client/') || item.image.includes('/media/oktelugu') || item.image.includes('/media/hmtv_sompeta')
                ? 'object-contain'
                : 'object-cover object-top'
            }`}
          />
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-3 text-[12.5px]">
            <span className="rounded-full bg-[#FDF0E6] px-3 py-1 font-bold text-[#D94F04]">
              {badge}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#6A645F]">
              <Calendar className="h-3.5 w-3.5" />
              {dateLabel}
            </span>
            {isUpdate && (
              <span className="inline-flex items-center gap-1 text-[#6A645F]">
                <MapPin className="h-3.5 w-3.5 text-[#E85404]" />
                {pickText(item.location, lang)}
              </span>
            )}
          </div>

          <h2 className="mt-4 text-[22px] font-bold leading-snug text-[#141214] sm:text-[26px]">
            {pickText(item.title, lang)}
          </h2>

          <div className="mt-4 space-y-3.5 text-[15px] leading-[1.7] text-[#45403D]">
            {item.body.map((para, idx) => (
              <p key={idx}>{pickText(para, lang)}</p>
            ))}
          </div>

          {item.note && (
            <p className="mt-4 rounded-lg border border-[#ECE4DA] bg-[#FAF6F1] px-4 py-2.5 text-[12.5px] leading-[1.55] text-[#5C544E]">
              {pickText(item.note, lang)}
            </p>
          )}

          {sourceUrl && (
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#EFE9E1] pt-4">
              <span className="text-[12.5px] text-[#6B645E]">
                {lang === 'te' ? 'మూలం: ' : 'Source: '}
                <strong className="text-[#181615]">{sourceLabel}</strong>
              </span>
              <a
                href={sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-[7px] bg-[#E85404] px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#CF4700]"
              >
                <span>{lang === 'te' ? 'పూర్తి కథనం చదవండి' : 'Read original source'}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

interface PublicationModalProps {
  pub: PublicationItem | null;
  onClose: () => void;
}

export const PublicationModal: React.FC<PublicationModalProps> = ({ pub, onClose }) => {
  const { lang, t } = useLanguage();

  useEffect(() => {
    if (!pub) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [pub, onClose]);

  if (!pub) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between bg-[#242423] px-6 py-5 text-white">
          <div className="pr-8">
            <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wider text-[#F49A5A]">
              <FileText className="h-3.5 w-3.5" />
              {pickText(pub.tag, lang)} · {pub.date}
            </span>
            <h2 className="mt-2 text-[20px] font-bold leading-snug">
              {pickText(pub.title, lang)}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.common.close}
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#E85404]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6">
          <p className="text-[14.5px] leading-[1.65] text-[#45403D]">
            {pickText(pub.excerpt, lang)}
          </p>

          <div className="mt-5 rounded-xl border border-[#ECE4DA] bg-[#FAF6F1] p-4">
            <h3 className="text-[12.5px] font-bold uppercase tracking-wide text-[#D94F04]">
              {t.common.keyHighlights}
            </h3>
            <ul className="mt-2.5 space-y-2 text-[13.5px] text-[#322E2B]">
              {pub.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E85404]" />
                  <span>{pickText(h, lang)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-[12.5px] text-[#6A645F]">
            <span>{pub.sourceName ? `${pub.sourceName} · ${pub.date}` : `${pub.date}`}</span>
            <div className="flex items-center gap-2">
              {pub.sourceUrl && (
                <a
                  href={pub.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#E85404] px-4 py-2 font-semibold text-white hover:bg-[#CF4700]"
                >
                  <span>{lang === 'te' ? 'మూల లింక్' : 'Open source'}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-lg border border-[#D4CEC6] px-4 py-2 font-semibold text-[#1E1C1B] hover:border-[#1E1C1B]"
              >
                {t.common.close}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface LightboxModalProps {
  photos: GalleryPhoto[];
  activeIndex: number | null;
  onChangeIndex: (index: number | null) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  photos,
  activeIndex,
  onChangeIndex,
}) => {
  const { lang, t } = useLanguage();

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onChangeIndex(null);
      if (e.key === 'ArrowLeft')
        onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % photos.length);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [activeIndex, photos.length, onChangeIndex]);

  if (activeIndex === null || !photos[activeIndex]) return null;
  const photo = photos[activeIndex];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xs"
      onClick={() => onChangeIndex(null)}
      role="dialog"
      aria-modal="true"
    >
      <button
        type="button"
        onClick={() => onChangeIndex(null)}
        aria-label={t.common.close}
        className="absolute right-5 top-5 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white hover:bg-[#E85404]"
      >
        <X className="h-5 w-5" />
      </button>

      <div
        className="relative w-full max-w-4xl"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={photo.image}
          alt={pickText(photo.caption, lang)}
          className="max-h-[72vh] w-full rounded-xl bg-black/40 object-contain"
        />

        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 text-white">
          <div>
            <p className="text-[15px] font-semibold">{pickText(photo.caption, lang)}</p>
            <p className="mt-0.5 text-[12.5px] text-white/75">
              {pickText(photo.location, lang)} · {photo.date}
            </p>
          </div>
          {photos.length > 1 && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  onChangeIndex((activeIndex - 1 + photos.length) % photos.length)
                }
                aria-label={t.common.previous}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/15 hover:bg-[#E85404]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="px-1 text-[12.5px] text-white/80">
                {activeIndex + 1} / {photos.length}
              </span>
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % photos.length)}
                aria-label={t.common.next}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/15 hover:bg-[#E85404]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
