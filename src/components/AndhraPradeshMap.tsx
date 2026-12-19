import React from 'react';
import type { RegionKey } from '../data/content';

const AP_OUTLINE_PATH =
  'M 165,6 L 169,6 L 169,8 L 173,9 L 174,12 L 181,13 L 190,7 L 193,7 L 194,11 L 188,15 L 178,25 L 165,33 L 161,39 L 154,42 L 150,42 L 143,47 L 141,49 L 142,54 L 139,59 L 136,59 L 131,62 L 119,62 L 113,64 L 107,72 L 102,76 L 99,76 L 96,73 L 93,73 L 87,76 L 79,88 L 79,92 L 82,95 L 78,105 L 81,114 L 80,118 L 76,117 L 73,121 L 69,123 L 65,122 L 61,126 L 41,126 L 41,124 L 44,122 L 40,119 L 39,117 L 40,114 L 35,113 L 32,108 L 25,110 L 23,112 L 20,112 L 17,109 L 14,111 L 10,110 L 10,105 L 8,103 L 9,99 L 6,94 L 6,90 L 8,88 L 7,83 L 15,82 L 13,80 L 14,75 L 13,72 L 16,66 L 25,66 L 33,68 L 37,65 L 42,65 L 43,55 L 46,54 L 49,50 L 52,50 L 54,48 L 66,47 L 68,52 L 77,53 L 81,47 L 86,47 L 109,38 L 114,39 L 118,33 L 121,31 L 132,29 L 134,27 L 135,22 L 138,21 L 141,16 L 143,16 L 146,21 L 151,20 L 152,16 L 157,15 L 158,10 L 162,9 Z';

const MARKERS: { key: RegionKey; label: string; cx: number; cy: number }[] = [
  { key: 'north-andhra', label: 'North Andhra', cx: 103, cy: 62 },
  { key: 'coastal-andhra', label: 'Coastal Andhra', cx: 72.5, cy: 75 },
  { key: 'rayalaseema', label: 'Rayalaseema', cx: 39, cy: 104.5 },
];

interface AndhraPradeshMapProps {
  activeRegion?: RegionKey | null;
  onSelectRegion?: (region: RegionKey) => void;
  onHoverRegion?: (region: RegionKey | null) => void;
  className?: string;
}

export const AndhraPradeshMap: React.FC<AndhraPradeshMapProps> = ({
  activeRegion,
  onSelectRegion,
  onHoverRegion,
  className = 'w-full max-w-[230px]',
}) => {
  return (
    <svg
      viewBox="0 0 200 132"
      className={`${className} select-none overflow-visible`}
      role="img"
      aria-label="Map of Andhra Pradesh highlighting North Andhra, Coastal Andhra, and Rayalaseema"
    >
      <path
        d={AP_OUTLINE_PATH}
        fill="#FFFFFF"
        stroke="#E96A1E"
        strokeWidth="1.25"
        strokeLinejoin="round"
        className="transition-colors duration-200"
      />
      {MARKERS.map((m) => {
        const isActive = activeRegion === m.key;
        return (
          <g
            key={m.key}
            className="cursor-pointer outline-none"
            tabIndex={onSelectRegion ? 0 : -1}
            role={onSelectRegion ? 'button' : undefined}
            aria-label={m.label}
            onClick={() => onSelectRegion?.(m.key)}
            onMouseEnter={() => onHoverRegion?.(m.key)}
            onMouseLeave={() => onHoverRegion?.(null)}
            onFocus={() => onHoverRegion?.(m.key)}
            onBlur={() => onHoverRegion?.(null)}
            onKeyDown={(e) => {
              if ((e.key === 'Enter' || e.key === ' ') && onSelectRegion) {
                e.preventDefault();
                onSelectRegion(m.key);
              }
            }}
          >
            <circle
              cx={m.cx}
              cy={m.cy}
              r={isActive ? 9 : 6}
              fill="#F05A0C"
              opacity={isActive ? 0.24 : 0}
              className="transition-all duration-200"
            />
            <circle
              cx={m.cx}
              cy={m.cy}
              r={isActive ? 4.2 : 3.2}
              fill="#EE5B0D"
              stroke="#FFFFFF"
              strokeWidth="1"
              className="transition-all duration-200"
            />
          </g>
        );
      })}
    </svg>
  );
};
