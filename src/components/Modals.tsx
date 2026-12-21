import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  ChevronLeft,
  ChevronRight,
  MapPin,
  X,
} from 'lucide-react';
import { pick, type BiText } from '../data/blueprintData';
import { useLanguage } from '../context/LanguageContext';

export interface AwardPhotoItem {
  id: string;
  image: string;
  caption: BiText;
  description?: BiText;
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
  const { lang, t, localePath } = useLanguage();

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onChangeIndex(null);
      if (e.key === 'ArrowLeft')
        onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % photos.length);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [activeIndex, photos.length, onChangeIndex]);

  if (activeIndex === null || !photos[activeIndex]) return null;
  const photo = photos[activeIndex];

  return createPortal(
    <div
      data-lenis-prevent
      className="fixed inset-0 z-[1200] flex items-center justify-center overflow-y-auto bg-[#071326]/90 p-4 backdrop-blur-sm sm:p-6"
      onClick={() => onChangeIndex(null)}
      role="dialog"
      aria-modal="true"
      aria-label={pick(photo.caption, lang)}
    >
      <div
        className="relative my-auto w-full max-w-5xl overflow-hidden rounded-2xl border border-[#CFA962]/40 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => onChangeIndex(null)}
          aria-label={t.common.close}
          className="absolute right-4 top-4 z-20 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#DCE1EA] bg-white/95 text-[#0B1D3A] shadow-sm transition-colors hover:border-[#B8924A] hover:bg-[#0B1D3A] hover:text-[#CFA962]"
        >
          <X className="h-4.5 w-4.5" />
        </button>

        <div className="grid max-h-[88vh] overflow-y-auto lg:grid-cols-12">
          {/* Left High-Resolution Photo */}
          <div className="flex items-center justify-center bg-[#0B1D3A] p-4 sm:p-6 lg:col-span-7">
            <img
              src={photo.image}
              alt={pick(photo.caption, lang)}
              className="max-h-[55vh] w-full rounded-xl object-contain lg:max-h-[70vh]"
            />
          </div>

          {/* Right Significant Info & Action Panel */}
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex flex-wrap items-center gap-2 pr-8">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5EFE3] px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#8B6A2A]">
                  <Award className="h-3.5 w-3.5" />
                  {photo.date}
                </span>
                <span className="font-mono text-[11px] font-semibold text-[#5D6675]">
                  {String(activeIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
                </span>
              </div>

              <h3 className="mt-4 text-[21px] font-bold leading-snug text-[#0B1D3A] sm:text-[23px]">
                {pick(photo.caption, lang)}
              </h3>

              <p className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#5D6675]">
                <MapPin className="h-3.5 w-3.5 text-[#B8924A]" />
                <span>{pick(photo.location, lang)}</span>
              </p>

              <div className="my-5 h-px w-full bg-[#E2E5EC]" />

              {photo.description && (
                <p className="text-[15px] leading-[1.75] text-[#3C434F]">
                  {pick(photo.description, lang)}
                </p>
              )}
            </div>

            {/* Bottom Navigation + Single Direct Action Button */}
            <div className="mt-6 space-y-3 border-t border-[#E2E5EC] pt-5">
              <Link
                to={localePath('/contact')}
                onClick={() => onChangeIndex(null)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0B1D3A] px-5 py-3 text-[13.5px] font-bold text-white transition-colors hover:bg-[#142C52]"
              >
                <span>
                  {lang === 'te' ? 'వ్యూహాత్మక బ్రీఫింగ్ కోరండి' : 'Request Strategic Briefing'}
                </span>
                <ArrowRight className="h-4 w-4 text-[#CFA962]" />
              </Link>

              {photos.length > 1 && (
                <div className="flex items-center justify-between pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      onChangeIndex((activeIndex - 1 + photos.length) % photos.length)
                    }
                    className="inline-flex cursor-pointer items-center gap-1 text-[12.5px] font-semibold text-[#0B1D3A] hover:text-[#B8924A]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>{lang === 'te' ? 'మునుపటి' : 'Previous'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeIndex((activeIndex + 1) % photos.length)}
                    className="inline-flex cursor-pointer items-center gap-1 text-[12.5px] font-semibold text-[#0B1D3A] hover:text-[#B8924A]"
                  >
                    <span>{lang === 'te' ? 'తరువాతి' : 'Next'}</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};
