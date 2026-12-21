import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  ChevronLeft,
  ChevronRight,
  MapPin,
  ShieldCheck,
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
                <p className="text-[14.5px] leading-[1.72] text-[#3C434F]">
                  {pick(photo.description, lang)}
                </p>
              )}

              <div className="mt-5 rounded-xl border border-[#DFD0B2] bg-[#FAF7F0] p-4">
                <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#0B1D3A]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#B8924A]" />
                  {lang === 'te' ? 'RISE ఆర్కైవ్ ధృవీకరణ' : 'Official Archive Context'}
                </p>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#3C434F]">
                  {lang === 'te'
                    ? 'ఈ వేడుక ఫోటో డా. ప్రవీణ్ పుల్లట మరియు RISE బృందం అందించిన అధికారిక పురస్కార ఆర్కైవ్‌లో భాగం. అదనపు పత్రాలను NDA బ్రీఫింగ్‌లో సమీక్షించవచ్చు.'
                    : 'Part of RISE’s official recognition archive documenting Dr. Praveen Pullata’s work in electoral analytics, constituency intelligence, and strategic advisory. Full citations are included in Annexure G of the NDA Evidence Pack.'}
                </p>
              </div>
            </div>

            {/* Bottom Navigation + Direct Link Button */}
            <div className="mt-6 space-y-3 border-t border-[#E2E5EC] pt-5">
              <div className="flex flex-wrap gap-2.5">
                <Link
                  to={localePath('/verification')}
                  onClick={() => onChangeIndex(null)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#0B1D3A] px-4 py-2.5 text-[13px] font-bold text-white transition-colors hover:bg-[#142C52]"
                >
                  <span>
                    {lang === 'te' ? 'ప్రజా రికార్డు & ప్రభావం చూడండి' : 'View Public Record & Impact'}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#CFA962]" />
                </Link>
                <Link
                  to={localePath('/contact?scope=evidence-pack')}
                  onClick={() => onChangeIndex(null)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#B8924A] bg-[#FAF7F0] px-4 py-2.5 text-[13px] font-bold text-[#0B1D3A] transition-colors hover:bg-[#F5EFE3]"
                >
                  <span>{lang === 'te' ? 'NDA ప్యాక్' : 'Evidence Pack'}</span>
                </Link>
              </div>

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
