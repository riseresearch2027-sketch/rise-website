import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import type { MediaClipping } from '../data/content';
import { pickText } from '../data/content';
import { useLanguage } from '../context/LanguageContext';

interface ClippingModalProps {
  clippings: MediaClipping[];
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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-[2px]"
      onClick={() => onChangeIndex(null)}
      role="dialog"
      aria-modal="true"
      aria-label={pickText(clip.title, lang)}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top dark bar with outlet badge & counter */}
        <div className="flex items-center justify-between gap-3 bg-[#242423] px-5 py-3.5 text-white">
          <div className="flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-wider">
            <span className="h-2.5 w-2.5 rounded-[2px] bg-[#E85404]" />
            <span>{clip.outlet}</span>
            <span className="text-white/40">·</span>
            <span className="font-medium normal-case tracking-normal text-white/80">
              {lang === 'te' ? clip.dateTe : clip.date}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded bg-white/10 px-2 py-0.5 font-mono text-[11.5px] text-white/90">
              {counter}
            </span>
            <button
              type="button"
              onClick={() => onChangeIndex(null)}
              aria-label={t.common.close}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#E85404]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Clipping preview image */}
        <div
          className={`flex max-h-[340px] w-full items-center justify-center overflow-hidden border-b border-[#EFEAE2] ${
            clip.imageTone === 'gray'
              ? 'bg-[#E3E3E3]'
              : clip.imageTone === 'white'
              ? 'bg-white'
              : 'bg-[#F5F1EC]'
          }`}
        >
          <img
            src={clip.image}
            alt={pickText(clip.title, lang)}
            className="max-h-[340px] w-full object-contain"
          />
        </div>

        <div className="p-6">
          <h2 className="text-[20px] font-extrabold leading-snug text-[#141214] sm:text-[22px]">
            {pickText(clip.title, lang)}
          </h2>
          <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#45403D]">
            {pickText(clip.summary, lang)}
          </p>

          {clip.note && (
            <p className="mt-3 rounded-lg border border-[#ECE4DA] bg-[#FAF6F1] px-3.5 py-2 text-[12px] leading-[1.5] text-[#5C544E]">
              {pickText(clip.note, lang)}
            </p>
          )}

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#EFE9E1] pt-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  onChangeIndex((activeIndex - 1 + clippings.length) % clippings.length)
                }
                aria-label={t.common.previous}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#D8D3CC] text-[#232120] hover:border-[#E85404] hover:text-[#E85404]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % clippings.length)}
                aria-label={t.common.next}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#D8D3CC] text-[#232120] hover:border-[#E85404] hover:text-[#E85404]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <a
              href={clip.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-[7px] bg-[#E85404] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#CF4700]"
            >
              <span>{lang === 'te' ? 'పూర్తి కథనం తెరవండి' : 'Open original report'}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
