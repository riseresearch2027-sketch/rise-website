import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { pick, type BiText } from '../data/blueprintData';
import { useLanguage } from '../context/LanguageContext';

export interface AwardPhotoItem {
  id: string;
  image: string;
  caption: BiText;
  location: BiText;
  date: string;
  contain?: boolean;
}

interface LightboxModalProps {
  photos: AwardPhotoItem[];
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

  return createPortal(
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center bg-[#071326]/92 p-4 backdrop-blur-sm"
      onClick={() => onChangeIndex(null)}
      role="dialog"
      aria-modal="true"
      aria-label={pick(photo.caption, lang)}
    >
      <button
        type="button"
        onClick={() => onChangeIndex(null)}
        aria-label={t.common.close}
        className="absolute right-5 top-5 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:border-[#CFA962] hover:bg-[#B8924A] hover:text-[#081428]"
      >
        <X className="h-5 w-5" />
      </button>

      <div className="relative w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
        <div className="overflow-hidden rounded-2xl border border-[#CFA962]/30 bg-[#0B1D3A] p-2 shadow-2xl">
          <img
            src={photo.image}
            alt={pick(photo.caption, lang)}
            className="max-h-[72vh] w-full rounded-xl object-contain"
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 text-white">
          <div>
            <p className="text-[15px] font-semibold">{pick(photo.caption, lang)}</p>
            <p className="mt-0.5 text-[12.5px] text-[#E3CFA4]">
              {pick(photo.location, lang)} · {photo.date}
            </p>
          </div>
          {photos.length > 1 && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  onChangeIndex((activeIndex - 1 + photos.length) % photos.length)
                }
                aria-label="Previous photo"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/10 text-white hover:border-[#CFA962] hover:bg-[#B8924A] hover:text-[#081428]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="px-2 font-mono text-[12px] text-white/80">
                {String(activeIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % photos.length)}
                aria-label="Next photo"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/10 text-white hover:border-[#CFA962] hover:bg-[#B8924A] hover:text-[#081428]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};
