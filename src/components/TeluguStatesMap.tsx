import React from 'react';
import { motion } from 'framer-motion';

interface TeluguStatesMapProps {
  mode: 'both' | 'ap' | 'ts' | 'glow';
  lang: 'en' | 'te';
}

const AP_PATH =
  'M 1143.2,49.8 L 1123.6,43.3 L 1081.2,82.4 L 1038.8,88.9 L 1022.5,82.4 L 1019.2,69.4 L 1002.9,62.8 L 989.9,40.0 L 980.1,40.0 L 967.0,62.8 L 947.4,62.8 L 934.4,72.6 L 937.7,92.2 L 931.1,98.7 L 901.8,98.7 L 888.7,124.8 L 895.2,134.6 L 885.5,154.2 L 859.4,147.7 L 836.5,167.2 L 826.7,134.6 L 813.7,128.1 L 787.6,167.2 L 787.6,209.6 L 755.0,206.4 L 702.8,235.7 L 666.9,245.5 L 644.0,268.4 L 624.5,314.0 L 582.1,343.4 L 562.5,330.4 L 539.6,330.4 L 529.9,346.7 L 556.0,366.2 L 552.7,376.0 L 510.3,349.9 L 490.7,346.7 L 474.4,363.0 L 477.7,395.6 L 467.9,405.4 L 428.7,411.9 L 402.6,444.5 L 350.4,444.5 L 330.9,454.3 L 304.8,451.1 L 268.9,500.0 L 249.3,493.5 L 219.9,509.8 L 144.9,500.0 L 109.0,506.5 L 102.5,522.8 L 109.0,542.4 L 96.0,562.0 L 115.5,597.9 L 112.3,620.7 L 82.9,633.8 L 63.3,624.0 L 53.5,637.0 L 66.6,656.6 L 60.1,689.2 L 82.9,725.1 L 76.4,747.9 L 92.7,764.3 L 82.9,787.1 L 102.5,793.6 L 115.5,777.3 L 138.4,770.8 L 138.4,800.1 L 151.4,803.4 L 157.9,790.4 L 174.3,800.1 L 210.1,770.8 L 229.7,787.1 L 233.0,800.1 L 275.4,819.7 L 272.1,845.8 L 295.0,865.4 L 295.0,875.2 L 281.9,885.0 L 278.7,907.8 L 262.3,914.3 L 249.3,937.2 L 278.7,956.7 L 308.0,920.9 L 314.5,891.5 L 340.6,878.4 L 383.0,891.5 L 405.9,875.2 L 425.5,845.8 L 441.8,852.3 L 461.3,849.1 L 497.2,806.7 L 513.5,813.2 L 516.8,806.7 L 503.8,793.6 L 513.5,767.5 L 503.8,741.4 L 513.5,679.4 L 497.2,633.8 L 497.2,610.9 L 533.1,532.6 L 582.1,503.3 L 595.1,503.3 L 608.2,526.1 L 621.2,532.6 L 663.6,487.0 L 666.9,467.4 L 683.2,444.5 L 696.2,438.0 L 738.7,441.3 L 794.1,415.2 L 817.0,382.6 L 817.0,363.0 L 807.2,353.2 L 852.8,310.8 L 892.0,294.5 L 947.4,252.1 L 986.6,199.9 L 1061.6,157.4 Z';

const TS_PATH =
  'M 770.4,108.1 L 736.3,97.9 L 705.6,125.2 L 661.3,115.0 L 637.5,135.4 L 613.6,108.1 L 593.2,115.0 L 555.7,57.0 L 508.0,40.0 L 494.4,63.9 L 473.9,80.9 L 460.3,84.3 L 416.0,67.3 L 409.2,91.1 L 419.4,101.3 L 419.4,115.0 L 402.4,132.0 L 392.1,155.9 L 395.6,179.7 L 378.5,196.7 L 354.7,183.1 L 341.0,186.5 L 327.4,217.2 L 327.4,234.2 L 303.6,237.6 L 289.9,271.7 L 289.9,288.7 L 303.6,309.2 L 293.3,339.9 L 296.7,363.7 L 283.1,373.9 L 283.1,391.0 L 262.7,408.0 L 255.9,425.0 L 232.0,442.1 L 211.6,438.7 L 204.7,452.3 L 204.7,469.3 L 225.2,486.4 L 228.6,506.8 L 245.6,520.4 L 228.6,540.9 L 204.7,554.5 L 204.7,568.1 L 191.1,592.0 L 191.1,612.4 L 204.7,629.5 L 194.5,660.1 L 197.9,752.1 L 167.3,789.6 L 143.4,803.3 L 143.4,816.9 L 157.0,830.5 L 208.1,830.5 L 215.0,837.3 L 201.3,864.6 L 208.1,919.1 L 242.2,953.2 L 266.1,956.6 L 296.7,946.4 L 327.4,956.6 L 364.9,905.5 L 392.1,895.3 L 439.9,895.3 L 453.5,905.5 L 467.1,905.5 L 497.8,881.6 L 494.4,864.6 L 504.6,851.0 L 576.1,833.9 L 576.1,786.2 L 589.8,762.4 L 620.4,755.6 L 685.2,724.9 L 722.7,752.1 L 756.7,694.2 L 743.1,673.8 L 749.9,660.1 L 780.6,639.7 L 801.0,639.7 L 824.9,677.2 L 872.6,694.2 L 879.4,680.6 L 876.0,653.3 L 841.9,653.3 L 831.7,643.1 L 838.5,632.9 L 855.6,629.5 L 869.2,612.4 L 920.3,632.9 L 937.3,619.3 L 944.1,598.8 L 964.6,595.4 L 981.6,578.4 L 1002.1,578.4 L 1002.1,540.9 L 1032.7,496.6 L 1032.7,486.4 L 1053.2,469.3 L 1053.2,459.1 L 1039.6,455.7 L 1008.9,469.3 L 985.0,462.5 L 971.4,476.1 L 961.2,476.1 L 940.7,459.1 L 961.2,448.9 L 947.6,377.3 L 927.1,384.1 L 920.3,377.3 L 916.9,350.1 L 893.0,309.2 L 876.0,295.6 L 845.3,305.8 L 831.7,285.3 L 801.0,292.1 L 777.2,268.3 L 780.6,234.2 L 763.6,200.1 L 784.0,183.1 L 784.0,132.0 Z';

/**
 * Dense Srikakulam cluster inside AP's northeast tip (coordinates in AP_PATH local space).
 */
const SRIKAKULAM_CLUSTER = [
  { x: 1035, y: 112, r: 9, delay: 0 },
  { x: 1006, y: 92, r: 6.5, delay: 0.2 },
  { x: 1068, y: 105, r: 7, delay: 0.4 },
  { x: 976, y: 108, r: 6, delay: 0.15 },
  { x: 1020, y: 138, r: 6.5, delay: 0.35 },
  { x: 1094, y: 80, r: 5.5, delay: 0.5 },
  { x: 960, y: 138, r: 5.5, delay: 0.65 },
  { x: 1052, y: 132, r: 5.5, delay: 0.25 },
  { x: 992, y: 74, r: 5, delay: 0.45 },
];

/** Broader research coverage dots across Andhra Pradesh (AP_PATH local space) */
const AP_DOTS = [
  { x: 902, y: 185, r: 7 }, // Vizag / Gajuwaka
  { x: 856, y: 222, r: 6 }, // Anakapalli
  { x: 785, y: 280, r: 6.5 }, // Kakinada
  { x: 735, y: 315, r: 6 }, // Rajahmundry
  { x: 645, y: 375, r: 6 }, // Eluru
  { x: 565, y: 425, r: 8 }, // Vijayawada
  { x: 515, y: 470, r: 6.5 }, // Guntur
  { x: 465, y: 565, r: 5.5 }, // Ongole
  { x: 452, y: 690, r: 6 }, // Nellore
  { x: 375, y: 810, r: 6.5 }, // Tirupati
  { x: 255, y: 575, r: 6 }, // Kurnool
  { x: 165, y: 650, r: 5.5 }, // Anantapur
  { x: 315, y: 705, r: 5.5 }, // Kadapa
];

/** Research coverage dots across Telangana (TS_PATH local space) */
const TS_DOTS = [
  { x: 530, y: 160, r: 6 }, // Adilabad / Mancherial
  { x: 430, y: 285, r: 6 }, // Nizamabad
  { x: 615, y: 295, r: 6.5 }, // Karimnagar
  { x: 715, y: 420, r: 7 }, // Warangal
  { x: 465, y: 525, r: 8.5 }, // Hyderabad
  { x: 830, y: 545, r: 6.5 }, // Khammam
  { x: 615, y: 635, r: 6 }, // Nalgonda
  { x: 345, y: 705, r: 6 }, // Mahabubnagar
  { x: 515, y: 390, r: 5.5 }, // Siddipet
  { x: 290, y: 520, r: 5.5 }, // Sangareddy
];

/**
 * Clean unified AP & Telangana decorative silhouette map:
 *  - Clean visible border line separating Telangana (upper) & Andhra Pradesh (lower)
 *    with ZERO overlapping polygon fills.
 *  - Glowing research presence dots across both Telugu states, with a dense pulsing
 *    cluster highlighting Srikakulam district.
 */
export const TeluguStatesMap: React.FC<TeluguStatesMapProps> = ({ mode, lang }) => {
  const tsOpacity =
    mode === 'ts' ? 0.92 : mode === 'both' ? 0.78 : mode === 'glow' ? 0.36 : 0.24;
  const apOpacity =
    mode === 'ap' ? 0.95 : mode === 'both' ? 0.82 : mode === 'glow' ? 0.38 : 0.24;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute right-[-2%] top-2 z-[1] hidden h-[490px] w-[540px] md:block lg:right-[0%] lg:top-3 lg:h-[560px] lg:w-[610px] xl:right-[2%]"
    >
      <svg
        viewBox="0 0 1160 1080"
        className="h-full w-full overflow-visible select-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="riseOrangeGlow" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id="srikakulamBeacon" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FF9D42" stopOpacity="0.65" />
            <stop offset="55%" stopColor="#FF6A00" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#FF6A00" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Telangana (upper-left, cleanly offset upward so border never overlaps AP) */}
        <motion.g
          animate={{ opacity: tsOpacity }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          transform="translate(95, 18) scale(0.56)"
        >
          {/* Crisp dark separator halo around perimeter */}
          <path
            d={TS_PATH}
            fill="#1D130D"
            fillOpacity="0.58"
            stroke="#0A0C10"
            strokeWidth="24"
            strokeLinejoin="round"
          />
          {/* Glowing orange border line */}
          <path
            d={TS_PATH}
            fill="none"
            stroke={mode === 'ts' ? '#FF9442' : '#F36B13'}
            strokeWidth={mode === 'ts' ? '10' : '7'}
            strokeLinejoin="round"
            filter="url(#riseOrangeGlow)"
          />

          {/* Research presence dots across Telangana */}
          {TS_DOTS.map((d, i) => (
            <g key={`ts-${i}`}>
              <circle cx={d.x} cy={d.y} r={d.r * 2.2} fill="#FF6A00" opacity="0.26" />
              <circle cx={d.x} cy={d.y} r={d.r} fill="#FFB067" />
            </g>
          ))}
        </motion.g>

        {/* Andhra Pradesh (lower-right, crisp clean border gap separating from Telangana) */}
        <motion.g
          animate={{ opacity: apOpacity }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          transform="translate(175, 290) scale(0.75)"
        >
          {/* Crisp dark separator halo preventing ANY overlap with Telangana */}
          <path
            d={AP_PATH}
            fill="#1F130B"
            fillOpacity="0.62"
            stroke="#0A0C10"
            strokeWidth="20"
            strokeLinejoin="round"
          />
          {/* Glowing orange border line */}
          <path
            d={AP_PATH}
            fill="none"
            stroke={mode === 'ap' ? '#FF9442' : '#F36B13'}
            strokeWidth={mode === 'ap' ? '8' : '6'}
            strokeLinejoin="round"
            filter="url(#riseOrangeGlow)"
          />

          {/* Warm beacon halo centered on Srikakulam */}
          <circle cx="1028" cy="108" r="105" fill="url(#srikakulamBeacon)" />

          {/* Research presence dots across Andhra Pradesh */}
          {AP_DOTS.map((d, i) => (
            <g key={`ap-${i}`}>
              <circle cx={d.x} cy={d.y} r={d.r * 2.2} fill="#FF6A00" opacity="0.25" />
              <circle cx={d.x} cy={d.y} r={d.r} fill="#FFB067" />
            </g>
          ))}

          {/* Dense Srikakulam research cluster (pulsing bright orange/white beacons) */}
          {SRIKAKULAM_CLUSTER.map((d, i) => (
            <g key={`skl-${i}`}>
              <motion.circle
                cx={d.x}
                cy={d.y}
                r={d.r * 2.8}
                fill="#FF6A00"
                initial={{ opacity: 0.2, scale: 0.8 }}
                animate={{ opacity: [0.2, 0.55, 0.2], scale: [0.85, 1.25, 0.85] }}
                transition={{
                  duration: 2.6,
                  repeat: Infinity,
                  delay: d.delay,
                  ease: 'easeInOut',
                }}
                style={{ transformOrigin: `${d.x}px ${d.y}px` }}
              />
              <circle cx={d.x} cy={d.y} r={d.r} fill="#FFF2E0" stroke="#FF6A00" strokeWidth="2.5" />
            </g>
          ))}

          {/* Subtle clean callout pill pointing to Srikakulam */}
          <g transform="translate(865, -24)">
            <line
              x1="158"
              y1="38"
              x2="158"
              y2="98"
              stroke="#FF8A26"
              strokeWidth="2.5"
              strokeDasharray="5 4"
            />
            <rect
              x="44"
              y="-4"
              width="228"
              height="42"
              rx="21"
              fill="#0E0F13"
              fillOpacity="0.92"
              stroke="#FF7A1A"
              strokeWidth="2.2"
            />
            <circle cx="72" cy="17" r="6" fill="#FF6A00" />
            <text
              x="88"
              y="23"
              fill="#FFFFFF"
              fontSize="20"
              fontWeight="700"
              letterSpacing="0.06em"
              fontFamily="Inter, system-ui, sans-serif"
            >
              {lang === 'te' ? 'శ్రీకాకుళం' : 'SRIKAKULAM'}
            </text>
          </g>
        </motion.g>
      </svg>
    </div>
  );
};
