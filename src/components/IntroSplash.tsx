import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FOUNDER_DATA } from '../data/blueprintData';

const INTRO_STORAGE_KEY = 'rise-intro-seen-v4';
const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Clean opening reveal using the EXACT official RISE logo:
 *  1) Official RISE logo + wordmark lockup
 *  2) Quote: "Research That Reveals. Strategy That Delivers."
 *  3) Dr. Praveen Pullata's details cleanly underneath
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
    const exitTimer = window.setTimeout(() => dismiss(), 3100);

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
          className="fixed inset-0 z-[2000] flex flex-col items-center justify-center bg-white px-6"
          role="dialog"
          aria-label="RISE brand opening animation"
        >
          {/* 1. Official RISE Logo Lockup */}
          <motion.div
            layout
            transition={{ duration: 0.58, ease: EASE_OUT_EXPO }}
            className="flex flex-col items-center text-center"
          >
            <div className="flex items-start">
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

            <div className="mt-2 h-5 overflow-hidden">
              <AnimatePresence>
                {expanded && (
                  <motion.p
                    key="rise-official-tagline"
                    initial={{ y: 14, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.44, delay: 0.18, ease: EASE_OUT_EXPO }}
                    className="whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3C434F] select-none sm:text-[13px]"
                  >
                    Research | Consulting | Management
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            {/* 2. Exact Client Launch Quote */}
            <AnimatePresence>
              {expanded && (
                <motion.div
                  key="rise-intro-quote"
                  initial={{ y: 18, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.52, delay: 0.34, ease: EASE_OUT_EXPO }}
                  className="mt-8 max-w-2xl border-t border-[#E6E9F0] pt-6"
                >
                  <p className="text-[18px] font-bold leading-[1.45] tracking-[-0.015em] text-[#0B1D3A] sm:text-[23px]">
                    “Ground Surveys, Real-Time Strategies, Campaigns,{' '}
                    <span className="text-[#EE3A21]">Political Insights, Clear Data &amp; Decisions.</span>”
                  </p>
                  <p className="mt-2.5 text-[13px] font-semibold italic tracking-[0.02em] text-[#5D6675] sm:text-[14px]">
                    Research That Reveals. Strategy That Delivers.
                  </p>

                  {/* 3. Dr. Praveen Pullata Details cleanly underneath */}
                  <div className="mt-6 inline-flex items-center gap-3.5 rounded-2xl border border-[#E6E9F0] bg-[#FAF9F7] px-4 py-3 text-left shadow-xs">
                    <img
                      src={FOUNDER_DATA.portraitSquare}
                      alt="Dr. Praveen Pullata"
                      className="h-12 w-12 shrink-0 rounded-full border-2 border-white object-cover object-top shadow-sm ring-1 ring-[#DFD0B2]"
                    />
                    <div>
                      <p className="text-[14.5px] font-bold leading-tight text-[#0B1D3A]">
                        Dr. Praveen Pullata
                      </p>
                      <p className="mt-0.5 text-[11.5px] leading-snug text-[#5D6675]">
                        Chairman &amp; Managing Director, RISE Group · Founder, RISE Political Research &amp; Analysis
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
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
