import React, { useState } from 'react';
import {
  Activity,
  ExternalLink,
  Layers,
  MapPin,
  Navigation,
  ShieldCheck,
} from 'lucide-react';
import {
  SRIKAKULAM_GPS_POINTS,
  SRIKAKULAM_NH16_PATHS,
  SRIKAKULAM_OSM_PATH,
  SRIKAKULAM_OSM_URL,
  SRIKAKULAM_VIEWBOX,
} from '../data/srikakulamGeo';
import { pick, type BiText } from '../data/blueprintData';
import { useLanguage } from '../context/LanguageContext';

interface GisNode {
  id: string;
  name: BiText;
  kind: 'milestone' | 'corridor' | 'hub';
  tier: string;
  badge: string;
  labelAlign: 'left' | 'right';
  labelDy?: number;
  summary: BiText;
  sourceLabel?: string;
  sourceUrl?: string;
}

const SRIKAKULAM_NODES: GisNode[] = [
  {
    id: 'ichchapuram',
    name: { en: 'Ichchapuram', te: 'ఇచ్ఛాపురం' },
    kind: 'milestone',
    tier: 'Tier 4 · North Tip',
    badge: 'RISE Global Campus',
    labelAlign: 'left',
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
    kind: 'milestone',
    tier: 'Tier 4 · Coastal Health Hub',
    badge: '15-Member Medical Camp',
    labelAlign: 'left',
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
    kind: 'corridor',
    tier: 'Tier 3 · Urban-Coastal',
    badge: 'NH-16 Node',
    labelAlign: 'left',
    summary: {
      en: 'Illustrative GIS node positioned at exact GPS coordinates (18.7719°N, 84.4097°E) — demonstrating constituency booth-cluster & turnout mapping.',
      te: 'ఖచ్చితమైన GPS కోఆర్డినేట్‌ల వద్ద (18.7719°N, 84.4097°E) NH-16 మరియు బూత్ క్లస్టర్ ప్రదర్శన నమూనా.',
    },
  },
  {
    id: 'tekkali',
    name: { en: 'Tekkali', te: 'టెక్కలి' },
    kind: 'corridor',
    tier: 'Tier 3 · Central Segment',
    badge: 'Mandal Cluster',
    labelAlign: 'right',
    summary: {
      en: 'Illustrative GIS layer illustrating mandal-level grievance heat ranking, agrarian issue tracking, and demographic coalition mapping.',
      te: 'మండల స్థాయి సమస్యల తీవ్రత, వ్యవసాయ అంశాల ట్రాకింగ్ మరియు సామాజిక సమీకరణ మ్యాపింగ్ (నమూనా లేయర్).',
    },
  },
  {
    id: 'narasannapeta',
    name: { en: 'Narasannapeta', te: 'నరసన్నపేట' },
    kind: 'corridor',
    tier: 'Tier 4 · Coastal Belt',
    badge: 'Rural-Urban Cluster',
    labelAlign: 'right',
    summary: {
      en: 'Illustrative spatial profile linking historical victory margins with booth-level sentiment shifts along the coastal corridor.',
      te: 'తీరప్రాంత మండలాల్లో గత మెజారిటీలు మరియు ఓటర్ల మనోభావ మార్పులను అనుసంధానించే GIS ప్రొఫైల్ (నమూనా లేయర్).',
    },
  },
  {
    id: 'amadalavalasa',
    name: { en: 'Amadalavalasa', te: 'ఆమదాలవలస' },
    kind: 'corridor',
    tier: 'Tier 4 · Inland Rail Hub',
    badge: 'Inland Node',
    labelAlign: 'left',
    labelDy: -6,
    summary: {
      en: 'Key inland junction north of Srikakulam town demonstrating how multi-mandal commuter & rail corridors overlay on GIS constituency maps.',
      te: 'శ్రీకాకుళం పట్టణానికి ఉత్తరాన ఉన్న కీలక రైల్వే జంక్షన్ — మల్టీ-మండల్ GIS నమూనా లేయర్.',
    },
  },
  {
    id: 'srikakulam-town',
    name: { en: 'Srikakulam HQ', te: 'శ్రీకాకుళం HQ' },
    kind: 'hub',
    tier: 'Tier 2/3 · District HQ',
    badge: 'Command Node',
    labelAlign: 'right',
    labelDy: 4,
    summary: {
      en: 'District administrative headquarters anchoring the 5-tier GIS pilot model — uniting urban wards, coastal corridors, and daily executive tracking.',
      te: 'జిల్లా కేంద్రం ఆధారిత 5-స్థాయి GIS పైలట్ నమూనా — పట్టణ వార్డులు మరియు రోజువారీ డ్యాష్‌బోర్డ్ సమన్వయం.',
    },
  },
];

/**
 * Real OpenStreetMap GIS Map for Srikakulam District (relation 2022096, ODbL).
 * All boundary vertices and town pins are projected accurately from real lat/lon.
 */
export const SrikakulamGisMap: React.FC = () => {
  const { lang } = useLanguage();
  const [selectedId, setSelectedId] = useState<string>('ichchapuram');
  const [layers, setLayers] = useState({
    corridor: true,
    heat: true,
    milestones: true,
    grid: true,
  });

  const activeNode =
    SRIKAKULAM_NODES.find((n) => n.id === selectedId) ?? SRIKAKULAM_NODES[0];
  const activeGps = SRIKAKULAM_GPS_POINTS[activeNode.id];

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
              ? 'శ్రీకాకుళం జిల్లా GIS మ్యాప్ (OpenStreetMap)'
              : 'Srikakulam District GIS Map · OpenStreetMap Geometry'}
          </span>
        </div>

        {/* Layer Controls */}
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { k: 'corridor' as const, en: 'NH-16 Corridor', te: 'NH-16' },
            { k: 'heat' as const, en: 'Heat Overlay', te: 'హీట్ లేయర్' },
            { k: 'milestones' as const, en: 'Public Milestones', te: 'ప్రజా కార్యక్రమాలు' },
            { k: 'grid' as const, en: 'Graticule', te: 'గ్రిడ్' },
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

      {/* Main Split: Real OSM Vector Map + GPS Inspector */}
      <div className="grid lg:grid-cols-12">
        <div className="relative flex items-center justify-center bg-[#071326] p-3 sm:p-5 lg:col-span-7">
          <svg
            viewBox={SRIKAKULAM_VIEWBOX}
            className="h-auto w-full max-w-[520px]"
            role="img"
            aria-label={
              lang === 'te'
                ? 'OpenStreetMap ఆధారిత శ్రీకాకుళం జిల్లా GIS మ్యాప్'
                : 'Real OpenStreetMap administrative boundary map of Srikakulam District'
            }
          >
            <defs>
              <clipPath id="sklOsmClip">
                <path d={SRIKAKULAM_OSM_PATH} />
              </clipPath>
              <linearGradient id="sklOsmFill" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#10274A" />
                <stop offset="60%" stopColor="#173564" />
                <stop offset="100%" stopColor="#1E437A" />
              </linearGradient>
              <radialGradient id="sklGoldHeat">
                <stop offset="0%" stopColor="#CFA962" stopOpacity="0.48" />
                <stop offset="100%" stopColor="#CFA962" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="sklBlueHeat">
                <stop offset="0%" stopColor="#5F94D4" stopOpacity="0.42" />
                <stop offset="100%" stopColor="#5F94D4" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Cartographic Lat/Lon Graticule */}
            {layers.grid && (
              <g stroke="rgba(255,255,255,0.06)" strokeWidth="1">
                {[80, 160, 240, 320, 400, 480].map((gx) => (
                  <line key={`vx-${gx}`} x1={gx} y1="0" x2={gx} y2="480" />
                ))}
                {[60, 140, 220, 300, 380, 460].map((gy) => (
                  <line key={`hy-${gy}`} x1="0" y1={gy} x2="540" y2={gy} />
                ))}
              </g>
            )}

            {/* Compass Rose (Top Left) */}
            <g transform="translate(46 52)" opacity="0.72">
              <circle cx="0" cy="0" r="16" fill="none" stroke="#CFA962" strokeWidth="1" strokeDasharray="2 2" />
              <path d="M 0 -12 L 4 2 L 0 -1 L -4 2 Z" fill="#CFA962" />
              <text x="0" y="-19" textAnchor="middle" fill="#E5CB92" fontSize="8.5" fontWeight="700">
                N
              </text>
            </g>

            {/* Real Ocean & State Labels */}
            <text
              x="368"
              y="345"
              fill="rgba(162,196,238,0.22)"
              fontSize="12"
              fontWeight="700"
              letterSpacing="4"
              transform="rotate(-38 368 345)"
            >
              BAY OF BENGAL
            </text>
            <text
              x="255"
              y="62"
              fill="rgba(255,255,255,0.16)"
              fontSize="9.5"
              fontWeight="600"
              letterSpacing="2.8"
            >
              ODISHA
            </text>

            {/* Real OpenStreetMap Srikakulam District Boundary (417 simplified vertices) */}
            <path
              d={SRIKAKULAM_OSM_PATH}
              fill="url(#sklOsmFill)"
              stroke="#CFA962"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />

            {/* Clipped Overlays */}
            <g clipPath="url(#sklOsmClip)">
              {/* Illustrative Heat Overlay centered on REAL town GPS points */}
              {layers.heat && (
                <>
                  {SRIKAKULAM_GPS_POINTS['srikakulam-town'] && (
                    <circle
                      cx={SRIKAKULAM_GPS_POINTS['srikakulam-town'].x}
                      cy={SRIKAKULAM_GPS_POINTS['srikakulam-town'].y}
                      r="52"
                      fill="url(#sklGoldHeat)"
                    />
                  )}
                  {SRIKAKULAM_GPS_POINTS.palasa && (
                    <circle
                      cx={SRIKAKULAM_GPS_POINTS.palasa.x}
                      cy={SRIKAKULAM_GPS_POINTS.palasa.y}
                      r="44"
                      fill="url(#sklGoldHeat)"
                    />
                  )}
                  {SRIKAKULAM_GPS_POINTS.tekkali && (
                    <circle
                      cx={SRIKAKULAM_GPS_POINTS.tekkali.x}
                      cy={SRIKAKULAM_GPS_POINTS.tekkali.y}
                      r="40"
                      fill="url(#sklBlueHeat)"
                    />
                  )}
                  {SRIKAKULAM_GPS_POINTS.ichchapuram && (
                    <circle
                      cx={SRIKAKULAM_GPS_POINTS.ichchapuram.x}
                      cy={SRIKAKULAM_GPS_POINTS.ichchapuram.y}
                      r="42"
                      fill="url(#sklGoldHeat)"
                    />
                  )}
                </>
              )}

              {/* NH-16 Corridor Connecting Real Town GPS Coordinates */}
              {layers.corridor &&
                SRIKAKULAM_NH16_PATHS.map((d, idx) => (
                  <path
                    key={idx}
                    d={d}
                    fill="none"
                    stroke="#E5CB92"
                    strokeWidth="2.2"
                    strokeDasharray="6 5"
                    opacity="0.92"
                  />
                ))}
            </g>

            {/* Real GPS Town & Milestone Pins */}
            {SRIKAKULAM_NODES.map((node) => {
              const gps = SRIKAKULAM_GPS_POINTS[node.id];
              if (!gps) return null;
              if (node.kind === 'milestone' && !layers.milestones) return null;

              const isSelected = node.id === activeNode.id;
              const isMilestone = node.kind === 'milestone';
              const anchor = node.labelAlign === 'left' ? 'end' : 'start';
              const labelX = node.labelAlign === 'left' ? gps.x - 10 : gps.x + 10;
              const labelY = gps.y + (node.labelDy ?? 3.5);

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
                      cx={gps.x}
                      cy={gps.y}
                      r="13"
                      fill="rgba(240,220,173,0.14)"
                      stroke="#F0DCAD"
                      strokeWidth="1.4"
                    />
                  )}
                  <circle
                    cx={gps.x}
                    cy={gps.y}
                    r={isSelected ? 6.5 : isMilestone ? 5.5 : 4.2}
                    fill={isMilestone ? '#CFA962' : isSelected ? '#FFFFFF' : '#7AA8E0'}
                    stroke="#071326"
                    strokeWidth="1.8"
                  />
                  {/* Subtle halo backing for crisp legibility */}
                  <text
                    x={labelX}
                    y={labelY}
                    textAnchor={anchor}
                    stroke="#071326"
                    strokeWidth="3.5"
                    strokeLinejoin="round"
                    fontSize={isSelected ? '11' : '9.6'}
                    fontWeight={isSelected ? '700' : '600'}
                  >
                    {pick(node.name, lang)}
                  </text>
                  <text
                    x={labelX}
                    y={labelY}
                    textAnchor={anchor}
                    fill={isSelected ? '#F0DCAD' : 'rgba(255,255,255,0.92)'}
                    fontSize={isSelected ? '11' : '9.6'}
                    fontWeight={isSelected ? '700' : '600'}
                  >
                    {pick(node.name, lang)}
                  </text>
                </g>
              );
            })}

            {/* Scale Bar / Region Caption */}
            <g transform="translate(18 464)" opacity="0.68">
              <text x="0" y="-6" fill="#E5CB92" fontSize="7.6" fontFamily="monospace">
                SRIKAKULAM · 18.08°N–19.17°N
              </text>
              <line x1="0" y1="0" x2="72" y2="0" stroke="#E5CB92" strokeWidth="1.4" />
              <line x1="0" y1="-3" x2="0" y2="3" stroke="#E5CB92" strokeWidth="1.2" />
              <line x1="72" y1="-3" x2="72" y2="3" stroke="#E5CB92" strokeWidth="1.2" />
              <text x="78" y="3" fill="rgba(255,255,255,0.65)" fontSize="8" fontFamily="monospace">
                ≈ 20 km
              </text>
            </g>
          </svg>
        </div>

        {/* Right Node Inspector Panel */}
        <div className="flex flex-col justify-between border-t border-white/10 bg-[#0B1D3A]/85 p-6 lg:col-span-5 lg:border-l lg:border-t-0">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#CFA962]/35 bg-[#CFA962]/12 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#E5CB92]">
                <MapPin className="h-3 w-3" />
                {activeNode.tier}
              </span>
              <span className="font-mono text-[10px] text-white/55">{activeNode.badge}</span>
            </div>

            <h3 className="mt-4 text-[22px] font-bold text-white">
              {pick(activeNode.name, lang)}
            </h3>

            {activeGps && (
              <p className="mt-1 font-mono text-[11px] text-[#CFA962]/90">
                GPS: {activeGps.lat.toFixed(4)}° N, {activeGps.lon.toFixed(4)}° E
              </p>
            )}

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

            {/* Quick Town Selector */}
            <div className="mt-6 border-t border-white/10 pt-4">
              <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.14em] text-white/55">
                {lang === 'te' ? 'ప్రాంతాన్ని ఎంచుకోండి' : 'Inspect Real GPS Town'}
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

          <div className="mt-6 grid grid-cols-3 gap-2 border-t border-white/10 pt-4 text-[10.5px] text-white/75">
            <div className="rounded-lg bg-[#061021]/70 p-2.5">
              <Layers className="h-3.5 w-3.5 text-[#CFA962]" />
              <p className="mt-1 font-semibold text-white">OSM Boundary</p>
              <p className="text-[9.5px] text-white/55">417 vertices</p>
            </div>
            <div className="rounded-lg bg-[#061021]/70 p-2.5">
              <Activity className="h-3.5 w-3.5 text-[#CFA962]" />
              <p className="mt-1 font-semibold text-white">7 GPS Pins</p>
              <p className="text-[9.5px] text-white/55">Real lat/lon</p>
            </div>
            <div className="rounded-lg bg-[#061021]/70 p-2.5">
              <Navigation className="h-3.5 w-3.5 text-[#CFA962]" />
              <p className="mt-1 font-semibold text-white">NH-16</p>
              <p className="text-[9.5px] text-white/55">Coastal axis</p>
            </div>
          </div>
        </div>
      </div>

      {/* Attribution Footer */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#061021] px-5 py-2.5 text-[10.5px] text-white/65">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-[#CFA962]" />
          <span>
            {lang === 'te'
              ? 'అసలు సరిహద్దు & GPS: OpenStreetMap (ODbL). గోల్డ్ పిన్‌లు ధృవీకరించిన HMTV కథనాలు; హీట్ లేయర్ నమూనా ప్రివ్యూ మాత్రమే.'
              : 'Boundary & GPS: © OpenStreetMap contributors (ODbL). Gold pins link to HMTV Live; heat overlay is illustrative.'}
          </span>
        </span>
        <a
          href={SRIKAKULAM_OSM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-mono text-[#E5CB92] hover:underline"
        >
          <span>OSM relation/2022096</span>
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>
    </div>
  );
};
