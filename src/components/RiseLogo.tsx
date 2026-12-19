import React from 'react';

interface RiseLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  tone?: 'dark' | 'light';
}

/**
 * Exact vector reproduction of the official client-supplied RISE brand mark
 * (public/Images_from_client/WhatsApp Image 2026-12-19 at 15.01.53 (2).jpeg):
 * Two sharp-cornered squares touching corner-to-corner diagonally (-6deg),
 * lower-left in vermilion #EE3A21 and upper-right in amber #F78F20.
 */
export const RiseMark: React.FC<{ className?: string }> = ({ className = 'w-11 h-9' }) => (
  <svg
    viewBox="0 0 68 58"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <g transform="rotate(-6 34 29)">
      {/* Lower-left square: #EE3A21 frame, white ring, solid #EE3A21 core */}
      <rect x="6" y="28" width="26" height="26" fill="#EE3A21" />
      <rect x="11.2" y="33.2" width="15.6" height="15.6" fill="#FFFFFF" />
      <rect x="14.9" y="36.9" width="8.2" height="8.2" fill="#EE3A21" />

      {/* Upper-right square touching at corner: #F78F20 frame, white ring, solid #F78F20 core */}
      <rect x="32" y="2" width="26" height="26" fill="#F78F20" />
      <rect x="37.2" y="7.2" width="15.6" height="15.6" fill="#FFFFFF" />
      <rect x="40.9" y="10.9" width="8.2" height="8.2" fill="#F78F20" />
    </g>
  </svg>
);

/**
 * Subtle large outline watermark of the dual corner-touching squares
 * used in the Hero cream background, Dark Research banner, and Report cover.
 */
export const RiseWatermark: React.FC<{
  className?: string;
  stroke?: string;
  strokeWidth?: number;
}> = ({ className = 'w-40 h-40', stroke = '#E87328', strokeWidth = 3.5 }) => (
  <svg
    viewBox="0 0 120 110"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <g transform="rotate(-8 60 55)">
      <rect
        x="16"
        y="52"
        width="42"
        height="42"
        stroke={stroke}
        strokeWidth={strokeWidth}
      />
      <rect
        x="58"
        y="10"
        width="42"
        height="42"
        stroke={stroke}
        strokeWidth={strokeWidth}
      />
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
      tagline: 'text-[6.8px] tracking-[0.01em]',
    },
    md: {
      text: 'text-[34px] tracking-[-0.025em]',
      mark: 'w-11 h-9 -mt-2.5 ml-[2px]',
      tagline: 'text-[8.6px] tracking-[0.01em]',
    },
    lg: {
      text: 'text-[40px] tracking-[-0.025em]',
      mark: 'w-13 h-11 -mt-3 ml-[3px]',
      tagline: 'text-[9.6px] tracking-[0.01em]',
    },
  }[size];

  const textColor = tone === 'dark' ? 'text-[#050505]' : 'text-white';
  const taglineColor = tone === 'dark' ? 'text-[#181615]' : 'text-white/90';

  return (
    <span className={`inline-flex flex-col leading-none select-none ${className}`}>
      <span className="inline-flex items-start">
        <span className={`font-medium ${sizes.text} ${textColor} leading-[0.86]`}>
          RISE
        </span>
        <RiseMark className={sizes.mark} />
      </span>
      {showTagline && (
        <span
          className={`mt-1 font-bold ${sizes.tagline} ${taglineColor} whitespace-nowrap`}
        >
          Research | Consulting | Management
        </span>
      )}
    </span>
  );
};
