import React, { useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { CheckCircle2, RefreshCw } from 'lucide-react';
import { PROCESS_LOOP_DETAILS, pick } from '../data/blueprintData';
import { useLanguage } from '../context/LanguageContext';

/**
 * Scroll-Linked Sticky Circular Process Stage for /process:
 * - Left column: All 7 continuous-loop steps with full explanations.
 * - Right column (lg+ sticky): Metallic-gold radial circle that draws continuously
 *   from 0% -> 100% as the visitor scrolls through Steps 01 -> 07, illuminating
 *   each orbital node in lockstep with the active explanation on the left.
 */
export const ProcessLoopGraphic: React.FC = () => {
  const { lang } = useLanguage();
  const stageRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [pct, setPct] = useState(14);

  const count = PROCESS_LOOP_DETAILS.length;
  const cx = 210;
  const cy = 210;
  const r = 152;
  const circumference = 2 * Math.PI * r;

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start 35%', 'end 68%'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  // Ring stroke length smoothly tracks scroll from 1/7 (initial step lit) to 7/7 (complete loop)
  const ringLength = useTransform(smooth, [0, 1], [1 / count, 1]);
  const ringOffset = useTransform(ringLength, (v) => circumference * (1 - v));
  // Rotating beacon tip around the ring
  const beaconAngle = useTransform(smooth, [0, 1], [360 / count, 360]);

  useMotionValueEvent(smooth, 'change', (latest) => {
    const clamped = Math.max(0, Math.min(1, latest));
    const idx = Math.min(count - 1, Math.floor(clamped * count + 0.12));
    setActiveIdx(idx);
    setPct(Math.round(Math.max(1 / count, clamped) * 100));
  });

  const scrollToStep = (idx: number) => {
    const el = stepRefs.current[idx];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    setActiveIdx(idx);
  };

  const activeStep = PROCESS_LOOP_DETAILS[activeIdx] ?? PROCESS_LOOP_DETAILS[0];

  return (
    <div ref={stageRef} className="relative">
      {/* Intro Header */}
      <div className="mb-10 max-w-2xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#DFD0B2] bg-[#FAF7F0] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0B1D3A]">
          <RefreshCw className="h-3.5 w-3.5 text-[#B8924A]" />
          {lang === 'te' ? 'స్క్రోల్-ఆధారిత నిరంతర నిఘా చక్రం' : 'Continuous Intelligence Loop'}
        </span>
        <h2 className="mt-4 text-[28px] font-bold leading-tight tracking-tight text-[#0B1D3A] sm:text-[36px]">
          {lang === 'te'
            ? 'స్క్రోల్ చేస్తున్న కొద్దీ పూర్తి అయ్యే 7-దశల వ్యూహ చక్రం'
            : 'Seven interconnected steps running in a closed loop'}
        </h2>
        <p className="mt-2.5 text-[15.5px] leading-[1.7] text-[#3C434F]">
          {lang === 'te'
            ? 'ఎడమ వైపు ప్రతి దశను చదువుతూ క్రిందికి స్క్రోల్ చేయండి — కుడి వైపు ఉన్న చక్రం దశల వారీగా పూర్తవుతుంది.'
            : 'Scroll through each stage on the left to watch the intelligence cycle complete step-by-step on the right.'}
        </p>
      </div>

      {/* Main 2-Column Scroll-Storytelling Stage */}
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
        {/* LEFT COLUMN — Tall Stacked Explanations */}
        <div className="relative space-y-5 pl-6 lg:col-span-6 lg:space-y-8 lg:pl-8">
          {/* Vertical Spine Rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-[7px] top-4 w-[2px] rounded-full bg-[#DCE1EA]"
          >
            <motion.div
              style={{ scaleY: smooth, transformOrigin: '50% 0%' }}
              className="h-full w-full rounded-full bg-gradient-to-b from-[#0B1D3A] via-[#B8924A] to-[#CFA962]"
            />
          </div>

          {PROCESS_LOOP_DETAILS.map((item, idx) => {
            const isActive = idx === activeIdx;
            const isPassed = idx < activeIdx;

            return (
              <div
                key={item.step}
                ref={(el) => {
                  stepRefs.current[idx] = el;
                }}
                onClick={() => scrollToStep(idx)}
                className={`relative cursor-pointer rounded-2xl border p-6 transition-all duration-300 lg:min-h-[240px] lg:p-7 ${
                  isActive
                    ? 'border-[#B8924A] bg-white shadow-[0_18px_42px_-16px_rgba(11,29,58,0.18)]'
                    : isPassed
                    ? 'border-[#D6C39E] bg-[#FAF7F0]/70 opacity-85 hover:opacity-100'
                    : 'border-[#E2E5EC] bg-white/75 opacity-65 hover:opacity-95'
                }`}
              >
                {/* Node Dot on Vertical Rail */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[25px] top-8 flex h-4 w-4 items-center justify-center rounded-full border-2 transition-all duration-300 lg:-left-[33px] ${
                    isActive
                      ? 'scale-125 border-[#B8924A] bg-[#0B1D3A] shadow-[0_0_0_4px_rgba(184,146,74,0.22)]'
                      : isPassed
                      ? 'border-[#B8924A] bg-[#B8924A]'
                      : 'border-[#CBD2DE] bg-white'
                  }`}
                />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-lg font-mono text-[12px] font-bold transition-colors ${
                        isActive
                          ? 'bg-[#0B1D3A] text-[#CFA962]'
                          : isPassed
                          ? 'bg-[#B8924A] text-[#081428]'
                          : 'bg-[#F0F2F6] text-[#5D6675]'
                      }`}
                    >
                      0{item.step}
                    </span>
                    <span
                      className={`text-[12px] font-bold uppercase tracking-[0.14em] ${
                        isActive ? 'text-[#B8924A]' : 'text-[#5D6675]'
                      }`}
                    >
                      {pick(item.verb, lang)}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-[#5D6675]">
                    {`0${item.step} / 07`}
                  </span>
                </div>

                <h3 className="mt-4 text-[20px] font-bold leading-snug text-[#0B1D3A] sm:text-[22px]">
                  {pick(item.headline, lang)}
                </h3>

                <p className="mt-2.5 text-[14.5px] leading-[1.72] text-[#3C434F]">
                  {pick(item.desc, lang)}
                </p>

                <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-[#DFD0B2] bg-[#F5EFE3]/65 px-3 py-1.5 text-[12px] font-semibold text-[#0B1D3A]">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#B8924A]" />
                  <span>{pick(item.output, lang)}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* RIGHT COLUMN — Sticky Completing Radial Circle Console */}
        <div className="lg:sticky lg:top-[128px] lg:col-span-6">
          <div className="rise-navy-grid overflow-hidden rounded-2xl border border-[#1F3B68] bg-[#0B1D3A] p-6 text-white shadow-2xl sm:p-8">
            {/* Top Status Strip */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#CFA962]">
                  {lang === 'te' ? 'ప్రత్యక్ష పురోగతి చక్రం' : 'LIVE LOOP PROGRESSION'}
                </p>
                <p className="mt-0.5 text-[14px] font-semibold text-white">
                  {pick(activeStep.verb, lang)} · {`0${activeStep.step} / 07`}
                </p>
              </div>
              <div className="text-right">
                <p className="font-mono text-[22px] font-bold leading-none text-[#E5CB92]">
                  {pct}%
                </p>
                <p className="mt-0.5 text-[10px] uppercase tracking-wider text-white/55">
                  {lang === 'te' ? 'పూర్తయింది' : 'Complete'}
                </p>
              </div>
            </div>

            {/* Radial SVG Progress Circle */}
            <div className="flex justify-center py-6">
              <svg
                viewBox="0 0 420 420"
                className="h-auto w-full max-w-[390px]"
                role="img"
                aria-label={
                  lang === 'te'
                    ? '7-దశల నిరంతర నిఘా చక్రం'
                    : 'Seven-step scroll-completing intelligence loop'
                }
              >
                <defs>
                  <linearGradient id="processGoldStroke" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#B8924A" />
                    <stop offset="55%" stopColor="#CFA962" />
                    <stop offset="100%" stopColor="#F0DCAD" />
                  </linearGradient>
                </defs>

                {/* Base Orbital Track */}
                <circle
                  cx={cx}
                  cy={cy}
                  r={r}
                  fill="none"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="6"
                />
                <circle
                  cx={cx}
                  cy={cy}
                  r={r}
                  fill="none"
                  stroke="rgba(207,169,98,0.22)"
                  strokeWidth="1.5"
                  strokeDasharray="4 7"
                />

                {/* Inner Hub Shell */}
                <circle
                  cx={cx}
                  cy={cy}
                  r={96}
                  fill="#071326"
                  stroke="rgba(207,169,98,0.42)"
                  strokeWidth="1.5"
                />

                {/* Continuously Scroll-Completing Gold Progress Ring */}
                <motion.circle
                  cx={cx}
                  cy={cy}
                  r={r}
                  fill="none"
                  stroke="url(#processGoldStroke)"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  style={{ strokeDashoffset: ringOffset }}
                  transform={`rotate(-90 ${cx} ${cy})`}
                />

                {/* Rotating Beacon Tip */}
                <motion.g
                  style={{
                    rotate: beaconAngle,
                    transformOrigin: `${cx}px ${cy}px`,
                  }}
                >
                  <circle cx={cx} cy={cy - r} r="9" fill="rgba(229,203,146,0.28)" />
                  <circle cx={cx} cy={cy - r} r="4.5" fill="#F0DCAD" />
                </motion.g>

                {/* Center Readout */}
                <text
                  x={cx}
                  y={cy - 26}
                  textAnchor="middle"
                  fill="#CFA962"
                  fontSize="11.5"
                  fontWeight="700"
                  letterSpacing="1.8"
                >
                  {`STEP 0${activeStep.step} / 07`}
                </text>
                <text
                  x={cx}
                  y={cy + 4}
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize={lang === 'te' ? '18' : '22'}
                  fontWeight="700"
                >
                  {pick(activeStep.verb, lang)}
                </text>
                <text
                  x={cx}
                  y={cy + 28}
                  textAnchor="middle"
                  fill="rgba(255,255,255,0.68)"
                  fontSize="9.5"
                >
                  {pick(activeStep.output, lang).split('&')[0].trim()}
                </text>

                {/* Orbital Step Nodes */}
                {PROCESS_LOOP_DETAILS.map((item, idx) => {
                  const angle = (idx / count) * 2 * Math.PI - Math.PI / 2;
                  const nx = cx + r * Math.cos(angle);
                  const ny = cy + r * Math.sin(angle);
                  const isActive = idx === activeIdx;
                  const isLit = idx <= activeIdx;

                  return (
                    <g
                      key={item.step}
                      onClick={() => scrollToStep(idx)}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          scrollToStep(idx);
                        }
                      }}
                    >
                      <circle
                        cx={nx}
                        cy={ny}
                        r={isActive ? 36 : 29}
                        fill={isActive ? '#CFA962' : isLit ? '#1B3A69' : '#0E203C'}
                        stroke={isLit ? '#F0DCAD' : 'rgba(207,169,98,0.4)'}
                        strokeWidth={isActive ? 2.5 : 1.4}
                        className="transition-all duration-300"
                      />
                      <text
                        x={nx}
                        y={ny - 4}
                        textAnchor="middle"
                        fill={isActive ? '#081428' : '#CFA962'}
                        fontSize="9.5"
                        fontWeight="700"
                      >
                        {`0${item.step}`}
                      </text>
                      <text
                        x={nx}
                        y={ny + 10}
                        textAnchor="middle"
                        fill={isActive ? '#081428' : isLit ? '#FFFFFF' : 'rgba(255,255,255,0.65)'}
                        fontSize={lang === 'te' ? '8' : '9.2'}
                        fontWeight="700"
                      >
                        {pick(item.verb, lang)}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Bottom Step Jump Strip */}
            <div className="flex flex-wrap justify-center gap-1.5 border-t border-white/10 pt-4">
              {PROCESS_LOOP_DETAILS.map((item, idx) => (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => scrollToStep(idx)}
                  className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                    idx === activeIdx
                      ? 'border-[#F0DCAD] bg-[#CFA962] text-[#081428]'
                      : idx < activeIdx
                      ? 'border-[#CFA962]/55 bg-[#1B3A69] text-[#E5CB92]'
                      : 'border-white/15 bg-white/5 text-white/65 hover:border-[#CFA962]/50 hover:text-white'
                  }`}
                >
                  {item.step}. {pick(item.verb, lang)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
