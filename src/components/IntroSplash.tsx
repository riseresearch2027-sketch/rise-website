import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const INTRO_STORAGE_KEY = 'rise-intro-seen-v1';
const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Keka-inspired opening brand reveal for RISE.
 * 1) Dual corner-touching squares assemble at center.
 * 2) Mark slides gently left as "RISE" + tagline wipe cleanly out from its side.
 * 3) Deep Navy curtain glides smoothly upward to unveil the Hero.
 * Plays once per browser session, respects reduced-motion, and supports Skip.
 */
export const IntroSplash: React.FC = () => {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return sessionStorage.getItem(INTRO_STORAGE_KEY) !== '1';
    } catch {
      return false;
    }
  });
  const [expanded, setExpanded] = useState(false);

  const dismiss = () => {
    setVisible(false);
    try {
      sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
    } catch {
      // ignore storage errors
    }
  };

  useEffect(() => {
    if (!visible) return;
    if (reduced) {
      dismiss();
      return;
    }

    const expandTimer = window.setTimeout(() => setExpanded(true), 480);
    const exitTimer = window.setTimeout(() => dismiss(), 2050);

    return () => {
      window.clearTimeout(expandTimer);
      window.clearTimeout(exitTimer);
    };
  }, [visible, reduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="rise-intro-splash"
          initial={{ y: '0%' }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.72, ease: EASE_OUT_EXPO }}
          className="fixed inset-0 z-[2000] flex flex-col items-center justify-center overflow-hidden bg-[#0B1D3A] text-white"
          role="dialog"
          aria-label="RISE brand opening animation"
        >
          {/* Subtle architectural navy grid & ambient gold glow */}
          <div
            aria-hidden="true"
            className="rise-navy-grid pointer-events-none absolute inset-0 opacity-70"
          />
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.75 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: EASE_OUT_EXPO }}
            className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-[#CFA962]/12 blur-[110px]"
          />

          {/* Centered Logo Lockup: squares assemble -> wordmark reveals from the side */}
          <motion.div
            layout
            transition={{ duration: 0.62, ease: EASE_OUT_EXPO }}
            className="relative flex items-center gap-4 px-6 sm:gap-5"
          >
            {/* Official Dual Corner-Touching Squares Mark */}
            <motion.svg
              layout
              viewBox="0 0 64 64"
              fill="none"
              className="h-14 w-14 shrink-0 sm:h-16 sm:w-16"
              aria-hidden="true"
            >
              <motion.rect
                x="11"
                y="31"
                width="20"
                height="20"
                rx="2.5"
                stroke="#B8924A"
                strokeWidth="5.5"
                initial={{ scale: 0.35, opacity: 0, rotate: -18 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                transition={{ duration: 0.48, ease: EASE_OUT_EXPO }}
                style={{ transformOrigin: '21px 41px' }}
              />
              <motion.rect
                x="33"
                y="11"
                width="20"
                height="20"
                rx="2.5"
                stroke="#E5CB92"
                strokeWidth="5.5"
                initial={{ scale: 0.35, opacity: 0, rotate: 18 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                transition={{ duration: 0.48, delay: 0.1, ease: EASE_OUT_EXPO }}
                style={{ transformOrigin: '43px 21px' }}
              />
            </motion.svg>

            {/* Horizontal Wipe Wordmark Reveal (Keka-style side opening) */}
            <AnimatePresence>
              {expanded && (
                <motion.div
                  key="rise-wordmark"
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 'auto', opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.58, ease: EASE_OUT_EXPO }}
                  className="overflow-hidden whitespace-nowrap"
                >
                  <motion.div
                    initial={{ x: -24, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT_EXPO }}
                    className="pr-1"
                  >
                    <p className="text-[40px] font-extrabold leading-none tracking-[0.06em] text-white sm:text-[52px]">
                      RISE
                    </p>
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.55, delay: 0.22, ease: EASE_OUT_EXPO }}
                      style={{ transformOrigin: '0% 50%' }}
                      className="mt-2 h-[2px] w-full bg-gradient-to-r from-[#CFA962] via-[#E5CB92] to-transparent"
                    />
                    <p className="mt-2 text-[10.5px] font-bold uppercase tracking-[0.22em] text-[#E3CFA4] sm:text-[11.5px]">
                      Research · Consulting · Management
                    </p>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Subtle motto underneath */}
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: expanded ? 0.72 : 0, y: expanded ? 0 : 8 }}
            transition={{ duration: 0.45, delay: 0.28, ease: EASE_OUT_EXPO }}
            className="mt-6 text-[12px] font-medium tracking-[0.12em] text-white/75"
          >
            From Political Data to Strategic Decisions.
          </motion.p>

          {/* Clean Skip button */}
          <button
            type="button"
            onClick={dismiss}
            className="absolute bottom-7 right-7 cursor-pointer rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-[11.5px] font-semibold tracking-wider text-white/75 transition-colors hover:border-[#CFA962] hover:text-[#E5CB92]"
          >
            Skip →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
