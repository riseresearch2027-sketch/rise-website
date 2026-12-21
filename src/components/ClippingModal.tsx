import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import { pick, type BiText } from '../data/blueprintData';
import { useLanguage } from '../context/LanguageContext';

export interface VerifiedPressItem {
  id: string;
  outlet: string;
  date: string;
  dateTe: string;
  title: BiText;
  summary: BiText;
  note?: BiText;
  image: string;
  url: string;
}

interface ClippingModalProps {
  clippings: VerifiedPressItem[];
  activeIndex: number | null;
  onChangeIndex: (index: number | null) => void;
}

export const ClippingModal: React.FC<ClippingModalProps> = ({
  clippings,
  activeIndex,
  onChangeIndex,
}) => {
  const { lang, t } = useLanguage();

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onChangeIndex(null);
      if (e.key === 'ArrowLeft')
        onChangeIndex((activeIndex - 1 + clippings.length) % clippings.length);
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % clippings.length);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [activeIndex, clippings.length, onChangeIndex]);

  if (activeIndex === null || !clippings[activeIndex]) return null;
  const clip = clippings[activeIndex];
  const counter = `${String(activeIndex + 1).padStart(2, '0')} / ${String(clippings.length).padStart(2, '0')}`;

  return createPortal(
    <div
      data-lenis-prevent
      className="fixed inset-0 z-[1200] flex items-center justify-center overflow-y-auto bg-[#071326]/88 p-4 backdrop-blur-sm"
      onClick={() => onChangeIndex(null)}
      role="dialog"
      aria-modal="true"
      aria-label={pick(clip.title, lang)}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#CFA962]/25 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 bg-[#0B1D3A] px-5 py-3.5 text-white">
          <div className="flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-wider">
            <span className="h-2.5 w-2.5 rounded-[2px] bg-[#CFA962]" />
            <span>{clip.outlet}</span>
            <span className="text-white/40">·</span>
            <span className="font-medium normal-case tracking-normal text-white/80">
              {lang === 'te' ? clip.dateTe : clip.date}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded bg-white/10 px-2 py-0.5 font-mono text-[11.5px] text-[#E5CB92]">
              {counter}
            </span>
            <button
              type="button"
              onClick={() => onChangeIndex(null)}
              aria-label={t.common.close}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#B8924A] hover:text-[#081428]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex max-h-[340px] w-full items-center justify-center overflow-hidden border-b border-[#E2E5EC] bg-[#F7F6F3]">
          <img
            src={clip.image}
            alt={pick(clip.title, lang)}
            className="max-h-[340px] w-full object-contain"
          />
        </div>

        <div className="p-6">
          <h2 className="text-[20px] font-bold leading-snug text-[#0B1D3A] sm:text-[22px]">
            {pick(clip.title, lang)}
          </h2>
          <p className="mt-2.5 text-[14.5px] leading-[1.7] text-[#3C434F]">
            {pick(clip.summary, lang)}
          </p>

          {clip.note && (
            <p className="mt-3 rounded-lg border border-[#DFD0B2] bg-[#F5EFE3]/60 px-3.5 py-2 text-[12px] leading-[1.55] text-[#5D6675]">
              {pick(clip.note, lang)}
            </p>
          )}

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E5EC] pt-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  onChangeIndex((activeIndex - 1 + clippings.length) % clippings.length)
                }
                aria-label="Previous press item"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#D4DAE4] text-[#0B1D3A] hover:border-[#B8924A] hover:bg-[#0B1D3A] hover:text-[#CFA962]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % clippings.length)}
                aria-label="Next press item"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#D4DAE4] text-[#0B1D3A] hover:border-[#B8924A] hover:bg-[#0B1D3A] hover:text-[#CFA962]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <a
              href={clip.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-[7px] bg-[#0B1D3A] px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#142C52]"
            >
              <span>{lang === 'te' ? 'పూర్తి కథనం తెరవండి' : 'Open original report'}</span>
              <ExternalLink className="h-3.5 w-3.5 text-[#CFA962]" />
            </a>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};
