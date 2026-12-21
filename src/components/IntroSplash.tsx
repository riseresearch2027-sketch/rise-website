import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const INTRO_STORAGE_KEY = 'rise-intro-seen-v2';
const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Clean, minimal Keka-style opening reveal using the EXACT official RISE logo:
 *  - Pure white uncluttered canvas (zero grids, zero glows).
 *  - Step 1: Exact official tilted dual nested squares (#EE3A21 red & #F78F20 amber)
 *            assemble smoothly at the center.
 *  - Step 2: The wordmark "RISE" + "RESEARCH | CONSULTING | MANAGEMENT" glides cleanly
 *            open beside the official mark in its exact header lockup position.
 *  - Step 3: Clean white veil fades & lifts effortlessly into the homepage.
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

    const expandTimer = window.setTimeout(() => setExpanded(true), 460);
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
          key="rise-intro-splash-clean"
          initial={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -28 }}
          transition={{ duration: 0.62, ease: EASE_OUT_EXPO }}
          className="fixed inset-0 z-[2000] flex flex-col items-center justify-center bg-white"
          role="dialog"
          aria-label="RISE brand opening animation"
        >
          {/* Official RISE Logo Lockup — pure, uncluttered center stage */}
          <motion.div
            layout
            transition={{ duration: 0.58, ease: EASE_OUT_EXPO }}
            className="flex flex-col items-center px-6"
          >
            <div className="flex items-start">
              {/* Wordmark opens cleanly beside the official mark (exact left-to-right lockup) */}
              <AnimatePresence>
                {expanded && (
                  <motion.div
                    key="rise-official-wordmark"
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: 'auto', opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.56, ease: EASE_OUT_EXPO }}
                    className="overflow-hidden whitespace-nowrap"
                  >
                    <motion.span
                      initial={{ x: 18, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ duration: 0.5, delay: 0.06, ease: EASE_OUT_EXPO }}
                      className="block pr-1 text-[58px] font-bold leading-[0.86] tracking-[-0.025em] text-[#0B1D3A] select-none sm:text-[78px]"
                    >
                      RISE
                    </motion.span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Exact Official Client Dual Corner-Touching Nested Squares Mark */}
              <motion.svg
                layout
                viewBox="0 0 68 58"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className={`shrink-0 transition-[margin] duration-500 ${
                  expanded
                    ? '-mt-3 ml-[2px] h-14 w-16 sm:-mt-4 sm:h-16 sm:w-20'
                    : 'h-20 w-24 sm:h-24 sm:w-28'
                }`}
                aria-hidden="true"
              >
                <g transform="rotate(-6 34 29)">
                  {/* Lower-left official Red nested square (#EE3A21) */}
                  <motion.g
                    initial={{ scale: 0.4, opacity: 0, y: 10 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    transition={{ duration: 0.46, ease: EASE_OUT_EXPO }}
                    style={{ transformOrigin: '19px 41px' }}
                  >
                    <rect x="6" y="28" width="26" height="26" fill="#EE3A21" />
                    <rect x="11.2" y="33.2" width="15.6" height="15.6" fill="#FFFFFF" />
                    <rect x="14.9" y="36.9" width="8.2" height="8.2" fill="#EE3A21" />
                  </motion.g>

                  {/* Upper-right official Amber nested square (#F78F20) */}
                  <motion.g
                    initial={{ scale: 0.4, opacity: 0, y: -10 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    transition={{ duration: 0.46, delay: 0.1, ease: EASE_OUT_EXPO }}
                    style={{ transformOrigin: '45px 15px' }}
                  >
                    <rect x="32" y="2" width="26" height="26" fill="#F78F20" />
                    <rect x="37.2" y="7.2" width="15.6" height="15.6" fill="#FFFFFF" />
                    <rect x="40.9" y="10.9" width="8.2" height="8.2" fill="#F78F20" />
                  </motion.g>
                </g>
              </motion.svg>
            </div>

            {/* Official Subtitle — rises cleanly beneath the lockup */}
            <div className="mt-2 h-5 overflow-hidden">
              <AnimatePresence>
                {expanded && (
                  <motion.p
                    key="rise-official-tagline"
                    initial={{ y: 14, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.44, delay: 0.22, ease: EASE_OUT_EXPO }}
                    className="whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3C434F] select-none sm:text-[13px]"
                  >
                    Research | Consulting | Management
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Subtle clean Skip control */}
          <button
            type="button"
            onClick={dismiss}
            className="absolute bottom-7 right-7 cursor-pointer rounded-full border border-[#E2E5EC] bg-white px-4 py-1.5 text-[11.5px] font-semibold tracking-wider text-[#5D6675] transition-colors hover:border-[#0B1D3A] hover:text-[#0B1D3A]"
          >
            Skip →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
