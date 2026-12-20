import React, { useEffect, useRef, useState } from 'react';
import { Maximize2, Pause, Play, Volume2, VolumeX, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { FEATURED_REEL, pickText } from '../data/content';

interface FeaturedReelCardProps {
  variant?: 'rail' | 'compact';
}

export const FeaturedReelCard: React.FC<FeaturedReelCardProps> = ({ variant = 'rail' }) => {
  const { lang } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);
  const modalVideoRef = useRef<HTMLVideoElement>(null);

  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  // Sync mute state cleanly to inline video element
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = muted;
  }, [muted]);

  // Pause inline preview when modal opens so audio never doubles
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (modalOpen) {
      v.pause();
    } else if (playing) {
      v.play().catch(() => {
        // Ignore autoplay promise rejection in restricted browsers
      });
    }
  }, [modalOpen, playing]);

  // Respect prefers-reduced-motion on initial load
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      v.pause();
      setPlaying(false);
    } else {
      v.play().catch(() => setPlaying(false));
    }
  }, []);

  // Close modal with Escape and lock body scroll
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
      if (!playing) {
        v.play().then(() => setPlaying(true)).catch(() => {});
      }
    }
  };

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  const title = pickText(FEATURED_REEL.title, lang);
  const subtitle = pickText(FEATURED_REEL.subtitle, lang);
  const eyebrow = pickText(FEATURED_REEL.eyebrow, lang);

  const modal = modalOpen ? (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 backdrop-blur-xs"
      onClick={() => setModalOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-[440px] flex-col overflow-hidden rounded-2xl bg-[#161514] shadow-2xl ring-1 ring-white/15"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 text-white">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#F49A5A]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E85404]" />
              <span>{eyebrow}</span>
              <span className="text-white/40">·</span>
              <span className="font-mono text-white/75">{FEATURED_REEL.duration}</span>
            </div>
            <p className="truncate text-[13.5px] font-bold text-white">{title}</p>
          </div>
          <button
            type="button"
            onClick={() => setModalOpen(false)}
            aria-label={lang === 'te' ? 'మూసివేయండి' : 'Close video'}
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-[#E85404]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="relative flex flex-1 items-center justify-center bg-black">
          <video
            ref={modalVideoRef}
            src={FEATURED_REEL.src}
            poster={FEATURED_REEL.poster}
            controls
            autoPlay
            playsInline
            className="max-h-[76vh] w-full object-contain"
          />
        </div>
      </div>
    </div>
  ) : null;

  if (variant === 'compact') {
    return (
      <>
        <div className="flex items-center gap-4 border-t border-[#EAE5DE] bg-white px-5 py-4 sm:px-6">
          <div className="group relative aspect-[9/16] w-[96px] shrink-0 overflow-hidden rounded-[10px] bg-[#1D1B1A] shadow-md ring-1 ring-black/10 sm:w-[112px]">
            <video
              ref={videoRef}
              src={FEATURED_REEL.src}
              poster={FEATURED_REEL.poster}
              autoPlay
              muted={muted}
              loop
              playsInline
              preload="metadata"
              className="pointer-events-none h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10" />
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              aria-label={lang === 'te' ? 'వీడియోను పెద్దదిగా తెరవండి' : 'Open featured video player'}
              className="absolute inset-0 z-0 cursor-pointer"
            />
            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? 'Unmute video' : 'Mute video'}
              aria-pressed={!muted}
              className="absolute bottom-1.5 left-1.5 z-10 inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-white/92 text-[#141214] shadow-sm transition-colors hover:bg-[#E85404] hover:text-white"
            >
              {muted ? <VolumeX className="h-3 w-3" /> : <Volume2 className="h-3 w-3" />}
            </button>
            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? 'Pause video' : 'Play video'}
              className="absolute bottom-1.5 right-1.5 z-10 inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-xs transition-colors hover:bg-[#E85404]"
            >
              {playing ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            </button>
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#E0580B]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E85404]" />
              <span>{eyebrow}</span>
              <span className="text-[#9E9790]">·</span>
              <span className="font-mono text-[#6B645E]">{FEATURED_REEL.duration}</span>
            </div>
            <h3 className="mt-1 text-[15px] font-bold leading-snug text-[#141214]">
              {title}
            </h3>
            <p className="mt-0.5 text-[12.5px] leading-[1.45] text-[#554F4A]">
              {subtitle}
            </p>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="mt-2.5 inline-flex cursor-pointer items-center gap-1.5 rounded-[6px] border border-[#E68A4A] bg-white px-3 py-1.5 text-[12px] font-bold text-[#DF5205] transition-colors hover:border-[#E85404] hover:bg-[#E85404] hover:text-white"
            >
              <Maximize2 className="h-3 w-3" />
              <span>{lang === 'te' ? 'పూర్తి వీడియో చూడండి' : 'Watch with sound'}</span>
            </button>
          </div>
        </div>
        {modal}
      </>
    );
  }

  return (
    <>
      <aside
        aria-label={title}
        className="flex h-full flex-col items-center justify-center border-l border-[#EAE5DE] bg-white px-4 py-4 xl:px-5 xl:py-5"
      >
        <div className="flex w-full max-w-[186px] flex-col xl:max-w-[208px] 2xl:max-w-[232px]">
          {/* Compact header mirroring the reference site's clean social video label */}
          <div className="mb-2 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-[10.5px] font-extrabold uppercase tracking-[0.1em] text-[#141214]">
              <span className="h-2 w-2 rounded-full bg-[#E85404]" aria-hidden="true" />
              <span>{eyebrow}</span>
            </div>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-bold text-[#DF5205] underline-offset-2 transition-colors hover:text-[#B84000] hover:underline"
            >
              <span>{lang === 'te' ? 'పెద్దదిగా' : 'Expand'}</span>
              <Maximize2 className="h-2.5 w-2.5" />
            </button>
          </div>

          {/* 9:16 vertical reel video player (sibling click layer avoids nested interactive buttons) */}
          <div className="group relative aspect-[9/16] w-full overflow-hidden rounded-[12px] bg-[#181615] shadow-[0_10px_28px_-10px_rgba(20,16,12,0.32)] ring-1 ring-black/8">
            <video
              ref={videoRef}
              src={FEATURED_REEL.src}
              poster={FEATURED_REEL.poster}
              autoPlay
              muted={muted}
              loop
              playsInline
              preload="metadata"
              className="pointer-events-none h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />

            {/* Soft vignette for crisp control legibility */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/52 via-transparent to-black/15" />

            {/* Accessible full-frame click target to open modal with full audio & controls */}
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              aria-label={lang === 'te' ? 'వీడియోను పెద్దదిగా తెరవండి' : 'Open featured video player'}
              className="absolute inset-0 z-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E85404]"
            />

            {/* Top-left duration pill */}
            <span className="pointer-events-none absolute left-2 top-2 z-10 rounded-full bg-black/55 px-2 py-0.5 font-mono text-[10px] font-semibold text-white/95 backdrop-blur-xs">
              {FEATURED_REEL.duration}
            </span>

            {/* Bottom-left Sound on/off pill (exact pattern inspired by reference site) */}
            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
              aria-pressed={!muted}
              className="absolute bottom-2.5 left-2.5 z-10 inline-flex cursor-pointer items-center gap-1 rounded-full bg-white/94 px-2.5 py-1 text-[10.5px] font-bold text-[#141214] shadow-sm transition-colors hover:bg-[#E85404] hover:text-white"
            >
              {muted ? (
                <>
                  <VolumeX className="h-3 w-3" />
                  <span>{lang === 'te' ? 'సౌండ్' : 'Muted'}</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-3 w-3" />
                  <span>{lang === 'te' ? 'ఆన్' : 'On'}</span>
                </>
              )}
            </button>

            {/* Bottom-right Play/Pause circular button */}
            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? 'Pause video' : 'Play video'}
              className="absolute bottom-2.5 right-2.5 z-10 inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-xs transition-colors hover:bg-[#E85404]"
            >
              {playing ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            </button>
          </div>

          {/* Concise caption */}
          <div className="mt-2.5 px-0.5">
            <p className="truncate text-[12.5px] font-bold leading-tight text-[#141214]">
              {title}
            </p>
            <p className="mt-0.5 truncate text-[11px] text-[#665F59]">
              {subtitle}
            </p>
          </div>
        </div>
      </aside>
      {modal}
    </>
  );
};
