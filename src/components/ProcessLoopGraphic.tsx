import React, { useState } from 'react';
import { ArrowRight, RefreshCw } from 'lucide-react';
import { PROCESS_LOOP_VERBS, pick } from '../data/blueprintData';
import { useLanguage } from '../context/LanguageContext';

/**
 * 7-Verb Continuous Intelligence Loop diagram per Blueprint Section 5.1:
 * Research -> Analyse -> Identify -> Strategize -> Execute -> Monitor -> Correct
 */
export const ProcessLoopGraphic: React.FC = () => {
  const { lang } = useLanguage();
  const [activeIdx, setActiveIdx] = useState(0);

  const count = PROCESS_LOOP_VERBS.length;
  const cx = 210;
  const cy = 210;
  const r = 152;

  return (
    <div className="rise-navy-grid overflow-hidden rounded-2xl border border-[#1F3B68] bg-[#0B1D3A] p-6 text-white sm:p-10">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
        {/* Left Copy & Horizontal Sequence */}
        <div className="lg:col-span-5">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#CFA962]/35 bg-[#CFA962]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#E5CB92]">
            <RefreshCw className="h-3.5 w-3.5" />
            {lang === 'te' ? 'నిరంతర నిఘా చక్రం' : 'Continuous Intelligence Loop'}
          </span>
          <h2 className="mt-4 text-[26px] font-bold leading-tight tracking-tight text-white sm:text-[32px]">
            {lang === 'te'
              ? 'ప్రారంభ పరిశోధన నుండి ఎన్నికల రోజు సవరణల వరకు'
              : 'Seven verbs running in a closed feedback loop'}
          </h2>
          <p className="mt-3 text-[15px] leading-[1.7] text-white/75">
            {lang === 'te'
              ? 'సాధారణ ఒకేసారి చేసే సర్వేలకు భిన్నంగా, RISE ప్రతి దశ ఫలితాలను తదుపరి నిర్ణయంలో కలిపి ఎన్నికల రోజు వరకు వ్యూహాన్ని మెరుగుపరుస్తుంది.'
              : 'Unlike static one-off polling, every field cycle feeds directly into tactical calibration—keeping campaigns aligned with shifting ground reality through Election Day.'}
          </p>

          {/* Compact Linear Strip */}
          <div className="mt-6 flex flex-wrap items-center gap-2">
            {PROCESS_LOOP_VERBS.map((verb, idx) => (
              <React.Fragment key={verb.en}>
                <button
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`cursor-pointer rounded-md border px-2.5 py-1 text-[12px] font-semibold transition-colors ${
                    activeIdx === idx
                      ? 'border-[#CFA962] bg-[#B8924A] text-[#081428]'
                      : 'border-white/15 bg-white/5 text-white/80 hover:border-[#CFA962]/60 hover:text-white'
                  }`}
                >
                  {idx + 1}. {pick(verb, lang)}
                </button>
                {idx < count - 1 && (
                  <ArrowRight className="h-3 w-3 shrink-0 text-[#CFA962]/60" aria-hidden="true" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Right Radial SVG Diagram */}
        <div className="flex justify-center lg:col-span-7">
          <svg
            viewBox="0 0 420 420"
            className="h-auto w-full max-w-[400px]"
            role="img"
            aria-label={
              lang === 'te'
                ? '7-దశల నిరంతర నిఘా చక్రం'
                : 'Seven-step continuous intelligence cycle'
            }
          >
            {/* Outer Orbital Ring */}
            <circle
              cx={cx}
              cy={cy}
              r={r}
              fill="none"
              stroke="rgba(207,169,98,0.28)"
              strokeWidth="2"
              strokeDasharray="6 6"
            />
            <circle
              cx={cx}
              cy={cy}
              r={94}
              fill="#071326"
              stroke="rgba(207,169,98,0.4)"
              strokeWidth="1.5"
            />

            {/* Directional Arc Highlight */}
            <circle
              cx={cx}
              cy={cy}
              r={r}
              fill="none"
              stroke="#CFA962"
              strokeWidth="3"
              strokeDasharray={`${(2 * Math.PI * r) / count} ${2 * Math.PI * r}`}
              strokeDashoffset={-((2 * Math.PI * r * (activeIdx - 0.5)) / count)}
              transform={`rotate(-90 ${cx} ${cy})`}
              className="transition-all duration-300"
            />

            {/* Center Hub Readout */}
            <text
              x={cx}
              y={cy - 18}
              textAnchor="middle"
              fill="#CFA962"
              fontSize="11"
              fontWeight="700"
              letterSpacing="1.6"
            >
              {`0${activeIdx + 1} / 07`}
            </text>
            <text
              x={cx}
              y={cy + 8}
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="20"
              fontWeight="700"
            >
              {pick(PROCESS_LOOP_VERBS[activeIdx], lang)}
            </text>
            <text
              x={cx}
              y={cy + 30}
              textAnchor="middle"
              fill="rgba(255,255,255,0.62)"
              fontSize="10.5"
            >
              {lang === 'te' ? 'RISE చక్రం' : 'CLOSED LOOP'}
            </text>

            {/* Orbital Nodes */}
            {PROCESS_LOOP_VERBS.map((verb, idx) => {
              const angle = (idx / count) * 2 * Math.PI - Math.PI / 2;
              const nx = cx + r * Math.cos(angle);
              const ny = cy + r * Math.sin(angle);
              const isActive = idx === activeIdx;

              return (
                <g
                  key={verb.en}
                  onClick={() => setActiveIdx(idx)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveIdx(idx);
                    }
                  }}
                >
                  <circle
                    cx={nx}
                    cy={ny}
                    r={isActive ? 36 : 30}
                    fill={isActive ? '#B8924A' : '#12284C'}
                    stroke={isActive ? '#E5CB92' : '#CFA962'}
                    strokeWidth={isActive ? 2.5 : 1.3}
                    className="transition-all duration-200"
                  />
                  <text
                    x={nx}
                    y={ny - 5}
                    textAnchor="middle"
                    fill={isActive ? '#081428' : '#CFA962'}
                    fontSize="9.5"
                    fontWeight="700"
                  >
                    {`0${idx + 1}`}
                  </text>
                  <text
                    x={nx}
                    y={ny + 9}
                    textAnchor="middle"
                    fill={isActive ? '#081428' : '#FFFFFF'}
                    fontSize={lang === 'te' ? '8.5' : '9.5'}
                    fontWeight="700"
                  >
                    {pick(verb, lang)}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </div>
  );
};
