import React from 'react';

interface RiseLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  tone?: 'dark' | 'light' | 'brand-dark';
}

/**
 * Official RISE dual corner-touching squares brand mark.
 * Uses the exact client-supplied mark colors on light surfaces and
 * crisp metallic gold / white option when placed on deep navy headers/footers.
 */
export const RiseMark: React.FC<{ className?: string; tone?: 'dark' | 'light' | 'brand-dark' }> = ({
  className = 'w-11 h-9',
  tone = 'dark',
}) => {
  const lower = tone === 'light' ? '#CFA962' : '#EE3A21';
  const upper = tone === 'light' ? '#E5CB92' : '#F78F20';
  const cut = tone === 'light' ? '#0B1D3A' : tone === 'brand-dark' ? '#0C0F14' : '#FFFFFF';

  return (
    <svg
      viewBox="0 0 68 58"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g transform="rotate(-6 34 29)">
        <rect x="6" y="28" width="26" height="26" fill={lower} />
        <rect x="11.2" y="33.2" width="15.6" height="15.6" fill={cut} />
        <rect x="14.9" y="36.9" width="8.2" height="8.2" fill={lower} />

        <rect x="32" y="2" width="26" height="26" fill={upper} />
        <rect x="37.2" y="7.2" width="15.6" height="15.6" fill={cut} />
        <rect x="40.9" y="10.9" width="8.2" height="8.2" fill={upper} />
      </g>
    </svg>
  );
};

export const RiseWatermark: React.FC<{
  className?: string;
  stroke?: string;
  strokeWidth?: number;
}> = ({ className = 'w-40 h-40', stroke = '#B8924A', strokeWidth = 2.5 }) => (
  <svg
    viewBox="0 0 120 110"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <g transform="rotate(-8 60 55)">
      <rect x="16" y="52" width="42" height="42" stroke={stroke} strokeWidth={strokeWidth} />
      <rect x="58" y="10" width="42" height="42" stroke={stroke} strokeWidth={strokeWidth} />
    </g>
  </svg>
);

export const RiseLogo: React.FC<RiseLogoProps> = ({
  className = '',
  size = 'md',
  showTagline = true,
  tone = 'dark',
}) => {
  const sizes = {
    sm: {
      text: 'text-[23px] tracking-[-0.02em]',
      mark: 'w-7 h-6 -mt-1.5 ml-[1px]',
      tagline: 'text-[6.8px] tracking-[0.02em]',
    },
    md: {
      text: 'text-[31px] tracking-[-0.025em]',
      mark: 'w-10 h-8 -mt-2 ml-[2px]',
      tagline: 'text-[8.2px] tracking-[0.03em]',
    },
    lg: {
      text: 'text-[38px] tracking-[-0.025em]',
      mark: 'w-12 h-10 -mt-2.5 ml-[3px]',
      tagline: 'text-[9.4px] tracking-[0.03em]',
    },
  }[size];

  const textColor = tone === 'dark' ? 'text-[#0B1D3A]' : 'text-white';
  const taglineColor =
    tone === 'dark'
      ? 'text-[#3C434F]'
      : tone === 'brand-dark'
      ? 'text-white/75'
      : 'text-[#E3CFA4]';

  return (
    <span className={`inline-flex flex-col leading-none select-none ${className}`}>
      <span className="inline-flex items-start">
        <span className={`font-bold ${sizes.text} ${textColor} leading-[0.86]`}>RISE</span>
        <RiseMark className={sizes.mark} tone={tone} />
      </span>
      {showTagline && (
        <span className={`mt-1 font-semibold uppercase ${sizes.tagline} ${taglineColor} whitespace-nowrap`}>
          Research | Consulting | Management
        </span>
      )}
    </span>
  );
};
