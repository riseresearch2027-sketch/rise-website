import React, { useState } from 'react';
import {
  Activity,
  ExternalLink,
  Layers,
  MapPin,
  Navigation,
  ShieldCheck,
} from 'lucide-react';
import { pick, type BiText } from '../data/blueprintData';
import { useLanguage } from '../context/LanguageContext';

interface GisNode {
  id: string;
  name: BiText;
  x: number;
  y: number;
  kind: 'milestone' | 'corridor' | 'hub';
  tier: string;
  boothsSample: string;
  summary: BiText;
  sourceLabel?: string;
  sourceUrl?: string;
}

/**
 * Interactive GIS Intelligence Map matching the exact diagonal SW -> NE
 * coastal silhouette of Srikakulam District from the client's reference image.
 */
const SRIKAKULAM_NODES: GisNode[] = [
  {
    id: 'ichchapuram',
    name: { en: 'Ichchapuram', te: 'ఇచ్ఛాపురం' },
    x: 416,
    y: 78,
    kind: 'milestone',
    tier: 'Tier 4 · North Tip',
    boothsSample: 'RISE Global Campus',
    summary: {
      en: 'Public RISE presence: AP Minister Kinjarapu Atchannaidu unveiled the RISE Global Campus logo in Ichchapuram (Sankari Educational Society, led by Dr. Praveen Pullata).',
      te: 'శ్రీకాకుళం జిల్లా ఇచ్ఛాపురంలో మంత్రి అచ్చెన్నాయుడు ఆవిష్కరించిన RISE గ్లోబల్ క్యాంపస్ లోగో — HMTV లైవ్ కవరేజ్.',
    },
    sourceLabel: 'HMTV Live · Ichchapuram',
    sourceUrl:
      'https://www.hmtvlive.com/telugu-news/srikakulam/minister-atchannaidu-unveils-rise-global-campus-logo-in-ichchapuram-185828',
  },
  {
    id: 'sompeta',
    name: { en: 'Sompeta', te: 'సోంపేట' },
    x: 382,
    y: 122,
    kind: 'milestone',
    tier: 'Tier 4 · Coastal Health Hub',
    boothsSample: '15-Member Medical Camp',
    summary: {
      en: 'Verified healthcare outreach: Free Mega Cancer Screening Camp hosted jointly with Mahatma Gandhi Cancer Hospital at Sompeta Govt. Hospital (01 Dec 2026).',
      te: 'మహాత్మా గాంధీ క్యాన్సర్ ఆసుపత్రి సహకారంతో సోంపేట ప్రభుత్వ ఆసుపత్రిలో ఉచిత మెగా క్యాన్సర్ స్క్రీనింగ్ శిబిరం.',
    },
    sourceLabel: 'HMTV Live · Sompeta',
    sourceUrl:
      'https://assets.hmtvlive.com/telugu-news/srikakulam/free-mega-cancer-screening-camp-for-women-and-men-219430',
  },
  {
    id: 'palasa',
    name: { en: 'Palasa–Kasibugga', te: 'పలాస–కాశీబుగ్గ' },
    x: 332,
    y: 184,
    kind: 'corridor',
    tier: 'Tier 3 · Urban-Coastal',
    boothsSample: 'Sample Cluster · NH-16',
    summary: {
      en: 'Illustrative GIS node mapping cashew-economy wards, NH-16 commuter flow, and booth turnout elasticity for constituency diagnostics.',
      te: 'NH-16 కారిడార్, జీడిపప్పు పరిశ్రమ కార్మిక వార్డులు మరియు బూత్ పోలింగ్ సాంద్రత మ్యాపింగ్ (నమూనా లేయర్).',
    },
  },
  {
    id: 'tekkali',
    name: { en: 'Tekkali', te: 'టెక్కలి' },
    x: 274,
    y: 238,
    kind: 'corridor',
    tier: 'Tier 3 · Central Segment',
    boothsSample: 'Sample Cluster · Central',
    summary: {
      en: 'Illustrative GIS layer illustrating mandal-level grievance heat ranking, agrarian issue tracking, and demographic coalition mapping.',
      te: 'మండల స్థాయి సమస్యల తీవ్రత, వ్యవసాయ అంశాల ట్రాకింగ్ మరియు సామాజిక సమీకరణ మ్యాపింగ్ (నమూనా లేయర్).',
    },
  },
  {
    id: 'narasannapeta',
    name: { en: 'Narasannapeta', te: 'నరసన్నపేట' },
    x: 214,
    y: 286,
    kind: 'corridor',
    tier: 'Tier 4 · Rural-Semi Urban',
    boothsSample: 'Sample Cluster · East',
    summary: {
      en: 'Illustrative spatial profile linking historical victory margins with booth-level sentiment shifts along the coastal belt.',
      te: 'తీరప్రాంత మండలాల్లో గత మెజారిటీలు మరియు ఓటర్ల మనోభావ మార్పులను అనుసంధానించే GIS ప్రొఫైల్ (నమూనా లేయర్).',
    },
  },
  {
    id: 'srikakulam-town',
    name: { en: 'Srikakulam HQ', te: 'శ్రీకాకుళం ప్రధాన కేంద్రం' },
    x: 170,
    y: 344,
    kind: 'hub',
    tier: 'Tier 2/3 · District Hub',
    boothsSample: 'Command Node · Nagavali',
    summary: {
      en: 'District administrative HQ anchoring the 5-tier GIS pilot model — uniting urban wards, Nagavali belt clusters, and daily dashboard escalations.',
      te: 'జిల్లా కేంద్రం ఆధారిత 5-స్థాయి GIS పైలట్ నమూనా — పట్టణ వార్డులు, నాగావళి బెల్ట్ క్లస్టర్లు మరియు రోజువారీ డ్యాష్‌బోర్డ్ సమన్వయం.',
    },
  },
];

// Accurate stylized SW -> NE diagonal coastal silhouette echoing Srikakulam reference map
const SRIKAKULAM_BOUNDARY =
  'M 418 52 L 434 62 L 424 78 L 444 90 L 428 106 L 404 128 L 386 154 L 368 182 L 348 208 L 320 236 L 292 266 L 266 296 L 242 324 L 214 352 L 182 378 L 146 404 L 116 426 L 98 412 L 90 388 L 106 368 L 96 346 L 122 332 L 116 306 L 138 292 L 146 270 L 128 258 L 132 238 L 154 226 L 172 204 L 196 196 L 220 206 L 244 192 L 266 178 L 288 168 L 306 146 L 328 134 L 344 114 L 368 96 L 392 78 L 406 58 Z';

const NH16_PATH = 'M 108 408 Q 146 374 170 344 T 214 286 T 274 238 T 332 184 T 382 122 T 418 76';
const NAGAVALI_RIVER = 'M 142 264 Q 158 308 166 346 T 182 378';
const VAMSADHARA_RIVER = 'M 218 208 Q 222 252 224 294 T 234 334';

const HEAT_ZONES = [
  { cx: 170, cy: 344, r: 44, color: 'rgba(207, 169, 98, 0.36)' },
  { cx: 332, cy: 184, r: 38, color: 'rgba(207, 169, 98, 0.28)' },
  { cx: 274, cy: 238, r: 32, color: 'rgba(78, 128, 190, 0.30)' },
  { cx: 392, cy: 104, r: 36, color: 'rgba(207, 169, 98, 0.34)' },
  { cx: 214, cy: 286, r: 28, color: 'rgba(78, 128, 190, 0.26)' },
];

const BOOTH_DOTS: [number, number, boolean][] = [
  [124, 384, false], [146, 366, true], [160, 356, true], [182, 336, true], [198, 318, false],
  [154, 312, false], [178, 294, true], [202, 276, false], [232, 272, true], [252, 254, true],
  [264, 224, false], [290, 212, true], [308, 198, true], [322, 170, true], [344, 162, false],
  [358, 146, true], [374, 134, true], [392, 114, true], [402, 92, true], [412, 68, false],
  [138, 338, false], [164, 258, false], [286, 244, true], [316, 218, false],
];

export const SrikakulamGisMap: React.FC = () => {
  const { lang } = useLanguage();
  const [selectedId, setSelectedId] = useState<string>('ichchapuram');
  const [layers, setLayers] = useState({
    booths: true,
    heat: true,
    corridor: true,
    milestones: true,
  });

  const activeNode =
    SRIKAKULAM_NODES.find((n) => n.id === selectedId) ?? SRIKAKULAM_NODES[0];

  const toggle = (key: keyof typeof layers) =>
    setLayers((cur) => ({ ...cur, [key]: !cur[key] }));

  return (
    <div className="overflow-hidden rounded-2xl border border-[#CFA962]/30 bg-[#081529] text-white shadow-2xl">
      {/* Console Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#061021] px-5 py-3">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#CFA962] opacity-70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#CFA962]" />
          </span>
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#E5CB92]">
            {lang === 'te'
              ? 'శ్రీకాకుళం జిల్లా GIS స్పేషియల్ మ్యాప్ · 5-స్థాయి నమూనా'
              : 'Srikakulam District GIS Spatial Layer · 5-Tier Pilot'}
          </span>
        </div>

        {/* Interactive Layer Toggle Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { k: 'booths' as const, en: 'Booth Clusters', te: 'బూత్ క్లస్టర్లు' },
            { k: 'heat' as const, en: 'Sentiment Heat', te: 'సెంటిమెంట్ హీట్' },
            { k: 'corridor' as const, en: 'NH-16 Corridor', te: 'NH-16' },
            { k: 'milestones' as const, en: 'Public Milestones', te: 'ప్రజా కార్యక్రమాలు' },
          ].map((btn) => (
            <button
              key={btn.k}
              type="button"
              onClick={() => toggle(btn.k)}
              aria-pressed={layers[btn.k]}
              className={`cursor-pointer rounded border px-2 py-1 text-[10.5px] font-semibold transition-colors ${
                layers[btn.k]
                  ? 'border-[#CFA962] bg-[#B8924A]/25 text-[#F0DCAD]'
                  : 'border-white/15 bg-white/5 text-white/45 hover:text-white/75'
              }`}
            >
              {lang === 'te' ? btn.te : btn.en}
            </button>
          ))}
        </div>
      </div>

      {/* Main Split: Stylized GIS Vector Map + Inspector Panel */}
      <div className="grid lg:grid-cols-12">
        <div className="rise-navy-grid relative flex items-center justify-center p-4 sm:p-6 lg:col-span-7">
          <svg
            viewBox="0 0 520 460"
            className="h-auto w-full max-w-[490px]"
            role="img"
            aria-label={
              lang === 'te'
                ? 'శ్రీకాకుళం జిల్లా GIS స్పేషియల్ మ్యాప్'
                : 'Interactive Srikakulam District GIS Spatial Map'
            }
          >
            <defs>
              <clipPath id="sklClip">
                <path d={SRIKAKULAM_BOUNDARY} />
              </clipPath>
              <linearGradient id="sklLandFill" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#122B52" />
                <stop offset="100%" stopColor="#1D3E70" />
              </linearGradient>
              <radialGradient id="sklHeatGold">
                <stop offset="0%" stopColor="#CFA962" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#CFA962" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="sklHeatBlue">
                <stop offset="0%" stopColor="#5F94D4" stopOpacity="0.48" />
                <stop offset="100%" stopColor="#5F94D4" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Water Label */}
            <text
              x="365"
              y="335"
              fill="rgba(162,196,238,0.22)"
              fontSize="13"
              fontWeight="700"
              letterSpacing="4"
              transform="rotate(-38 365 335)"
            >
              BAY OF BENGAL
            </text>

            {/* District Polygon */}
            <path
              d={SRIKAKULAM_BOUNDARY}
              fill="url(#sklLandFill)"
              stroke="#CFA962"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />

            {/* Clipped Internal GIS Overlays */}
            <g clipPath="url(#sklClip)">
              {/* Subtle Rivers */}
              <path d={NAGAVALI_RIVER} fill="none" stroke="rgba(122,178,240,0.42)" strokeWidth="2.2" />
              <path d={VAMSADHARA_RIVER} fill="none" stroke="rgba(122,178,240,0.38)" strokeWidth="2.2" />

              {/* Sentiment Heat Layer */}
              {layers.heat &&
                HEAT_ZONES.map((hz, i) => (
                  <circle
                    key={i}
                    cx={hz.cx}
                    cy={hz.cy}
                    r={hz.r}
                    fill={hz.color.includes('207') ? 'url(#sklHeatGold)' : 'url(#sklHeatBlue)'}
                  />
                ))}

              {/* NH-16 Corridor */}
              {layers.corridor && (
                <>
                  <path
                    d={NH16_PATH}
                    fill="none"
                    stroke="#CFA962"
                    strokeWidth="2.8"
                    strokeDasharray="6 5"
                    opacity="0.9"
                  />
                  <g transform="translate(242 268)">
                    <rect x="-18" y="-9" width="36" height="16" rx="3" fill="#0B1D3A" stroke="#CFA962" strokeWidth="1" />
                    <text x="0" y="2.5" textAnchor="middle" fill="#E5CB92" fontSize="8" fontWeight="700">
                      NH-16
                    </text>
                  </g>
                </>
              )}

              {/* Booth Cluster Scatter Dots */}
              {layers.booths &&
                BOOTH_DOTS.map(([dx, dy, high], idx) => (
                  <circle
                    key={idx}
                    cx={dx}
                    cy={dy}
                    r={high ? 3.5 : 2.5}
                    fill={high ? '#E5CB92' : '#7AA8E0'}
                    opacity={high ? 0.9 : 0.68}
                  />
                ))}
            </g>

            {/* Interactive Nodes */}
            {SRIKAKULAM_NODES.map((node) => {
              if (node.kind === 'milestone' && !layers.milestones) return null;
              const isSelected = node.id === activeNode.id;
              const isMilestone = node.kind === 'milestone';

              return (
                <g
                  key={node.id}
                  onClick={() => setSelectedId(node.id)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedId(node.id);
                    }
                  }}
                >
                  {isSelected && (
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r="14"
                      fill="none"
                      stroke="#F0DCAD"
                      strokeWidth="1.5"
                      opacity="0.7"
                    />
                  )}
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={isSelected ? 7.5 : isMilestone ? 6.5 : 5}
                    fill={isMilestone ? '#CFA962' : isSelected ? '#FFFFFF' : '#7AA8E0'}
                    stroke="#081529"
                    strokeWidth="2"
                  />
                  <text
                    x={node.x > 300 ? node.x - 11 : node.x + 11}
                    y={node.y + 4}
                    textAnchor={node.x > 300 ? 'end' : 'start'}
                    fill={isSelected ? '#F0DCAD' : 'rgba(255,255,255,0.88)'}
                    fontSize={isSelected ? '11.5' : '10'}
                    fontWeight={isSelected ? '700' : '600'}
                  >
                    {pick(node.name, lang)}
                  </text>
                </g>
              );
            })}

            {/* District Watermark Label */}
            <text
              x="76"
              y="148"
              fill="rgba(229,203,146,0.38)"
              fontSize="12"
              fontWeight="700"
              letterSpacing="3"
            >
              SRIKAKULAM
            </text>
            <text
              x="76"
              y="164"
              fill="rgba(255,255,255,0.35)"
              fontSize="9"
              letterSpacing="1.6"
            >
              ANDHRA PRADESH · INDIA
            </text>
          </svg>
        </div>

        {/* Right Node Inspector Panel */}
        <div className="flex flex-col justify-between border-t border-white/10 bg-[#0B1D3A]/85 p-6 lg:col-span-5 lg:border-l lg:border-t-0">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#CFA962]/35 bg-[#CFA962]/12 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#E5CB92]">
                <MapPin className="h-3 w-3" />
                {activeNode.tier}
              </span>
              <span className="font-mono text-[10px] text-white/50">{activeNode.boothsSample}</span>
            </div>

            <h3 className="mt-4 text-[22px] font-bold text-white">
              {pick(activeNode.name, lang)}
            </h3>

            <p className="mt-3 text-[14px] leading-[1.7] text-white/80">
              {pick(activeNode.summary, lang)}
            </p>

            {activeNode.sourceUrl && activeNode.sourceLabel && (
              <a
                href={activeNode.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-[#CFA962] bg-[#B8924A] px-3.5 py-2 text-[12px] font-bold text-[#081428] transition-colors hover:bg-[#CFA962]"
              >
                <span>{activeNode.sourceLabel}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}

            {/* Quick Node Selector */}
            <div className="mt-6 border-t border-white/10 pt-4">
              <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.14em] text-white/55">
                {lang === 'te' ? 'ప్రాంతాన్ని ఎంచుకోండి' : 'Inspect Constituency Corridor'}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {SRIKAKULAM_NODES.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => setSelectedId(n.id)}
                    className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                      n.id === activeNode.id
                        ? 'border-[#CFA962] bg-[#CFA962]/25 text-[#F0DCAD]'
                        : 'border-white/15 bg-white/5 text-white/70 hover:border-[#CFA962]/50 hover:text-white'
                    }`}
                  >
                    {pick(n.name, lang)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Blueprint GIS Scope Summary */}
          <div className="mt-6 grid grid-cols-3 gap-2 border-t border-white/10 pt-4 text-[10.5px] text-white/75">
            <div className="rounded-lg bg-[#061021]/70 p-2.5">
              <Layers className="h-3.5 w-3.5 text-[#CFA962]" />
              <p className="mt-1 font-semibold text-white">5 Tiers</p>
              <p className="text-[9.5px] text-white/55">State → Booth</p>
            </div>
            <div className="rounded-lg bg-[#061021]/70 p-2.5">
              <Activity className="h-3.5 w-3.5 text-[#CFA962]" />
              <p className="mt-1 font-semibold text-white">Heat Zones</p>
              <p className="text-[9.5px] text-white/55">Turnout & Risk</p>
            </div>
            <div className="rounded-lg bg-[#061021]/70 p-2.5">
              <Navigation className="h-3.5 w-3.5 text-[#CFA962]" />
              <p className="mt-1 font-semibold text-white">NH-16</p>
              <p className="text-[9.5px] text-white/55">Corridor Axis</p>
            </div>
          </div>
        </div>
      </div>

      {/* Transparent Disclaimer Footer */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#061021] px-5 py-2.5 text-[10.5px] text-white/60">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-[#CFA962]" />
          {lang === 'te'
            ? 'గోల్డ్ పిన్‌లు (ఇచ్ఛాపురం, సోంపేట) ధృవీకరించబడిన HMTV కథనాలు. హీట్ & బూత్ లేయర్లు నమూనా ప్రివ్యూ మాత్రమే.'
            : 'Gold pins (Ichchapuram, Sompeta) link to verified HMTV Live reports. Booth & heat overlays are illustrative GIS previews (non-production data).'}
        </span>
        <span className="font-mono text-[#E5CB92]/80">Service 4.1 · GIS</span>
      </div>
    </div>
  );
};
