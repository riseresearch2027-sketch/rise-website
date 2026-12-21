import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Layers, MapPin, ShieldCheck, TrendingUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface DashboardMockupProps {
  compact?: boolean;
  className?: string;
}

const BOOTH_CELLS: { id: string; level: 0 | 1 | 2 | 3 | 4 }[] = [
  { id: 'B01', level: 4 }, { id: 'B02', level: 3 }, { id: 'B03', level: 2 }, { id: 'B04', level: 4 }, { id: 'B05', level: 3 }, { id: 'B06', level: 1 },
  { id: 'B07', level: 3 }, { id: 'B08', level: 4 }, { id: 'B09', level: 3 }, { id: 'B10', level: 2 }, { id: 'B11', level: 4 }, { id: 'B12', level: 2 },
  { id: 'B13', level: 2 }, { id: 'B14', level: 3 }, { id: 'B15', level: 1 }, { id: 'B16', level: 3 }, { id: 'B17', level: 4 }, { id: 'B18', level: 3 },
  { id: 'B19', level: 1 }, { id: 'B20', level: 2 }, { id: 'B21', level: 3 }, { id: 'B22', level: 4 }, { id: 'B23', level: 2 }, { id: 'B24', level: 1 },
];

const LEVEL_COLORS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: 'bg-white/10 border-white/10',
  1: 'bg-[#284878] border-[#386098]',
  2: 'bg-[#4E6C8E] border-[#6685A8]',
  3: 'bg-[#9A7A40] border-[#B8924A]',
  4: 'bg-[#CFA962] border-[#E5CB92]',
};

/**
 * Illustrative executive GIS & Booth Intelligence dashboard card
 * replacing crowd/party imagery in the Hero and Case Study views.
 */
export const DashboardMockup: React.FC<DashboardMockupProps> = ({
  compact = false,
  className = '',
}) => {
  const { lang } = useLanguage();

  return (
    <div
      className={`overflow-hidden rounded-2xl border border-[#CFA962]/30 bg-[#081529]/92 text-white shadow-[0_24px_64px_-20px_rgba(0,0,0,0.65)] backdrop-blur-md ${className}`}
      aria-label={
        lang === 'te'
          ? 'నియోజకవర్గ నిఘా డ్యాష్‌బోర్డ్ నమూనా'
          : 'Illustrative Constituency Intelligence Dashboard'
      }
    >
      {/* Window Header */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#061021]/90 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#CFA962] opacity-70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#CFA962]" />
          </span>
          <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#E5CB92]">
            {lang === 'te' ? 'RISE నిఘా వేదిక · GIS & MRP' : 'RISE Intelligence · GIS & MRP'}
          </span>
        </div>
        <span className="rounded border border-white/15 bg-white/5 px-2 py-0.5 text-[10px] font-medium text-white/70">
          {lang === 'te' ? 'నమూనా UI' : 'Sample UI'}
        </span>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-3 divide-x divide-white/10 border-b border-white/10">
        <div className={compact ? 'px-3 py-2' : 'px-3.5 py-3'}>
          <div className="flex items-center gap-1 text-[10px] font-medium uppercase tracking-wider text-white/60">
            <Layers className="h-3 w-3 text-[#CFA962]" />
            <span>{lang === 'te' ? 'స్థాయిలు' : 'Tiers'}</span>
          </div>
          <p className={`mt-0.5 font-bold tracking-tight text-white ${compact ? 'text-[15px]' : 'text-[17px]'}`}>5</p>
        </div>
        <div className={compact ? 'px-3 py-2' : 'px-3.5 py-3'}>
          <div className="flex items-center gap-1 text-[10px] font-medium uppercase tracking-wider text-white/60">
            <Activity className="h-3 w-3 text-[#CFA962]" />
            <span>{lang === 'te' ? 'బూత్‌లు' : 'Booth Grid'}</span>
          </div>
          <p className={`mt-0.5 font-bold tracking-tight text-white ${compact ? 'text-[15px]' : 'text-[17px]'}`}>284</p>
        </div>
        <div className={compact ? 'px-3 py-2' : 'px-3.5 py-3'}>
          <div className="flex items-center gap-1 text-[10px] font-medium uppercase tracking-wider text-white/60">
            <TrendingUp className="h-3 w-3 text-[#CFA962]" />
            <span>{lang === 'te' ? 'సూచీ' : 'Signal Index'}</span>
          </div>
          <p className={`mt-0.5 font-bold tracking-tight text-[#E5CB92] ${compact ? 'text-[15px]' : 'text-[17px]'}`}>+6.4%</p>
        </div>
      </div>

      {/* Body Grid: Spatial Booth Matrix + Trendline */}
      <div className={`grid ${compact ? 'grid-cols-1 gap-2.5 p-3' : 'gap-4 p-4 sm:grid-cols-12'}`}>
        <div className={compact ? '' : 'sm:col-span-7'}>
          <div className="mb-2 flex items-center justify-between text-[10.5px]">
            <span className="inline-flex items-center gap-1 font-semibold text-white/90">
              <MapPin className="h-3 w-3 text-[#CFA962]" />
              {lang === 'te' ? 'GIS బూత్ క్లస్టర్ హీట్‌మ్యాప్' : 'GIS Booth Cluster Matrix'}
            </span>
            <span className="font-mono text-[9.5px] text-white/55">
              {lang === 'te' ? 'మండలం A–D' : 'Cluster A–D'}
            </span>
          </div>
          <div className="grid grid-cols-6 gap-1.5 rounded-lg border border-white/10 bg-[#0B1D3A]/80 p-2">
            {BOOTH_CELLS.map((cell, idx) => (
              <motion.div
                key={cell.id}
                initial={{ opacity: 0, scale: 0.78 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.36, delay: 0.28 + idx * 0.018, ease: [0.16, 1, 0.3, 1] }}
                className={`flex h-7 items-center justify-center rounded-[4px] border text-[9px] font-mono font-semibold transition-transform hover:scale-105 ${LEVEL_COLORS[cell.level]} ${
                  cell.level >= 3 ? 'text-[#081428]' : 'text-white/80'
                }`}
              >
                {cell.id.replace('B', '')}
              </motion.div>
            ))}
          </div>
          <div className="mt-2 flex items-center justify-between text-[9.5px] text-white/55">
            <span>{lang === 'te' ? 'తక్కువ సాంద్రత' : 'Priority Watch'}</span>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4].map((lv) => (
                <span
                  key={lv}
                  className={`h-2 w-4 rounded-[2px] border ${LEVEL_COLORS[lv as 1 | 2 | 3 | 4]}`}
                />
              ))}
            </div>
            <span>{lang === 'te' ? 'బలమైన మద్దతు' : 'High Resonance'}</span>
          </div>
        </div>

        {/* Sentiment Curve & Priority Signals */}
        <div className={`flex flex-col justify-between ${compact ? 'gap-2' : 'gap-3 sm:col-span-5'}`}>
          <div className={`rounded-lg border border-white/10 bg-[#0B1D3A]/75 ${compact ? 'p-2.5' : 'p-3'}`}>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-[#E5CB92]">
              {lang === 'te' ? 'MRP సెంటిమెంట్ ధోరణి' : 'MRP Sentiment Trajectory'}
            </p>
            <svg viewBox="0 0 180 68" className={`mt-1.5 w-full ${compact ? 'h-10' : 'h-14'}`} aria-hidden="true">
              <defs>
                <linearGradient id="dashGoldArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#CFA962" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#CFA962" stopOpacity="0" />
                </linearGradient>
              </defs>
              <line x1="0" y1="54" x2="180" y2="54" stroke="rgba(255,255,255,0.12)" strokeDasharray="3 3" />
              <line x1="0" y1="30" x2="180" y2="30" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 3" />
              <path
                d="M0 50 L30 45 L60 47 L90 34 L120 26 L150 21 L180 12 L180 66 L0 66 Z"
                fill="url(#dashGoldArea)"
              />
              <motion.path
                d="M0 50 L30 45 L60 47 L90 34 L120 26 L150 21 L180 12"
                fill="none"
                stroke="#CFA962"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0.4 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.25, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              />
              <motion.circle
                cx="180"
                cy="12"
                r="3.5"
                fill="#E5CB92"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.35, delay: 1.55 }}
              />
            </svg>
          </div>

          {!compact && (
            <div className="space-y-1.5 rounded-lg border border-white/10 bg-[#0B1D3A]/75 p-3">
              <div className="flex items-center justify-between text-[10px] text-white/75">
                <span>{lang === 'te' ? 'తాగునీటి సరఫరా' : 'Civic Infrastructure'}</span>
                <span className="font-mono font-semibold text-[#E5CB92]">78</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-[78%] rounded-full bg-[#CFA962]" />
              </div>
              <div className="flex items-center justify-between pt-1 text-[10px] text-white/75">
                <span>{lang === 'te' ? 'ఉపాధి & యువత' : 'Livelihood Index'}</span>
                <span className="font-mono font-semibold text-white/85">64</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-[64%] rounded-full bg-[#5F84B8]" />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer note */}
      <div className="flex items-center justify-between border-t border-white/10 bg-[#061021]/80 px-4 py-2 text-[10px] text-white/55">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="h-3 w-3 text-[#CFA962]" />
          {lang === 'te'
            ? 'ప్రదర్శన నమూనా మాత్రమే — వాస్తవ ఓటర్ డేటా కాదు.'
            : 'Illustrative interface preview — non-production data.'}
        </span>
        <span className="font-mono text-[#E5CB92]/80">v2.4</span>
      </div>
    </div>
  );
};
