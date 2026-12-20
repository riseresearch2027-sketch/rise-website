import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Volume2, VolumeX, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { FEATURED_REEL, pickText } from '../data/content';

interface FeaturedReelCardProps {
  className?: string;
}

/**
 * Clean, minimal floating 9:16 video card with zero surrounding text labels,
 * duration badges, or captions — just the live muted loop, a single mute/unmute
 * icon button, and click-to-expand fullscreen playback with native controls.
 */
export const FeaturedReelCard: React.FC<FeaturedReelCardProps> = ({ className = '' }) => {
  const { lang } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);

  const [muted, setMuted] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = muted;
  }, [muted]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (modalOpen) {
      v.pause();
    } else {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!reduced) {
        v.play().catch(() => {});
      }
    }
  }, [modalOpen]);

  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [modalOpen]);

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const next = !muted;
    setMuted(next);
    const v = videoRef.current;
    if (v) {
      v.muted = next;
      if (v.paused) v.play().catch(() => {});
    }
  };

  const title = pickText(FEATURED_REEL.title, lang);

  return (
    <>
      <div
        className={`group relative aspect-[9/16] overflow-hidden rounded-[14px] bg-[#161514] ring-2 ring-white/85 shadow-[0_18px_38px_-10px_rgba(18,12,8,0.48)] transition-transform duration-300 ease-out hover:-translate-y-1 ${className}`}
      >
        <video
          ref={videoRef}
          src={FEATURED_REEL.src}
          autoPlay
          muted={muted}
          loop
          playsInline
          preload="metadata"
          className="pointer-events-none h-full w-full object-cover"
        />

        {/* Subtle bottom edge vignette solely for mute icon contrast */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/45 to-transparent" />

        {/* Sibling full-card click layer opens modal with sound & controls */}
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          aria-label={lang === 'te' ? 'వీడియోను పెద్దదిగా తెరవండి' : 'Watch video with sound'}
          className="absolute inset-0 z-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E85404]"
        />

        {/* Single compact circular mute/unmute icon button */}
        <button
          type="button"
          onClick={toggleMute}
          aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
          aria-pressed={!muted}
          className="absolute bottom-2 right-2 z-10 inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-white/94 text-[#141214] shadow-md transition-colors hover:bg-[#E85404] hover:text-white"
        >
          {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
        </button>
      </div>

      {modalOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[999] flex items-center justify-center bg-black/82 p-4 backdrop-blur-xs"
            onClick={() => setModalOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label={title}
          >
            <div
              className="relative flex max-h-[92vh] w-full max-w-[440px] flex-col overflow-hidden rounded-2xl bg-[#111010] shadow-2xl ring-1 ring-white/15"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label={lang === 'te' ? 'మూసివేయండి' : 'Close video'}
                className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-black/65 text-white shadow-md backdrop-blur-xs transition-colors hover:bg-[#E85404]"
              >
                <X className="h-4 w-4" />
              </button>

              <video
                src={FEATURED_REEL.src}
                controls
                autoPlay
                playsInline
                className="max-h-[88vh] w-full bg-black object-contain"
              />
            </div>
          </div>,
          document.body
        )}
    </>
  );
};
