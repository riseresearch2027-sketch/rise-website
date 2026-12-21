import React from 'react';

/** Exact orange line-art icons for the "What RISE works on" strip */
export const PillarResearchIcon: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path d="M9 39H39" stroke="#E85404" strokeWidth="2.1" strokeLinecap="round" />
    <rect x="11" y="29" width="5.5" height="10" rx="1" stroke="#E85404" strokeWidth="2" />
    <rect x="19.5" y="23" width="5.5" height="16" rx="1" stroke="#E85404" strokeWidth="2" />
    <rect x="28" y="16" width="5.5" height="23" rx="1" stroke="#E85404" strokeWidth="2" />
    <path d="M12 22L22 14.5L31 11L36 8.5" stroke="#E85404" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M31.5 8H36.5V13" stroke="#E85404" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const PillarConsultingIcon: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <circle cx="24" cy="15.5" r="5" stroke="#E85404" strokeWidth="2" />
    <path d="M15 36.5C15 31.2 19 27.5 24 27.5C29 27.5 33 31.2 33 36.5" stroke="#E85404" strokeWidth="2" strokeLinecap="round" />
    <circle cx="12.5" cy="19.5" r="3.6" stroke="#E85404" strokeWidth="1.9" />
    <path d="M6.5 35.5C6.5 31.6 9.1 28.8 12.6 28.8C13.9 28.8 15 29.1 16 29.7" stroke="#E85404" strokeWidth="1.9" strokeLinecap="round" />
    <circle cx="35.5" cy="19.5" r="3.6" stroke="#E85404" strokeWidth="1.9" />
    <path d="M41.5 35.5C41.5 31.6 38.9 28.8 35.4 28.8C34.1 28.8 33 29.1 32 29.7" stroke="#E85404" strokeWidth="1.9" strokeLinecap="round" />
  </svg>
);

export const PillarManagementIcon: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path d="M24 9L39 17.5L24 26L9 17.5L24 9Z" stroke="#E85404" strokeWidth="2" strokeLinejoin="round" />
    <path d="M9 24.5L24 33L39 24.5" stroke="#E85404" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M9 31.5L24 40L39 31.5" stroke="#E85404" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Crisp social icons: monochrome for top utility bar, colored brand icons for footer */
export const InstagramIcon: React.FC<{ className?: string; colored?: boolean }> = ({
  className = 'w-3.5 h-3.5',
  colored = false,
}) =>
  colored ? (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="igGrad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FED576" />
          <stop offset="28%" stopColor="#F47133" />
          <stop offset="62%" stopColor="#BC3081" />
          <stop offset="100%" stopColor="#4C63D2" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="20" height="20" rx="5.5" fill="url(#igGrad)" />
      <rect x="5.5" y="5.5" width="13" height="13" rx="3.8" fill="none" stroke="#FFFFFF" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="3.2" fill="none" stroke="#FFFFFF" strokeWidth="1.6" />
      <circle cx="16.2" cy="7.8" r="1" fill="#FFFFFF" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );

export const FacebookIcon: React.FC<{ className?: string; colored?: boolean }> = ({
  className = 'w-3.5 h-3.5',
  colored = false,
}) =>
  colored ? (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="10.5" fill="#181818" />
      <path
        d="M13.3 19v-6.2h2.1l.32-2.4H13.3V8.86c0-.7.2-1.18 1.2-1.18h1.27V5.53c-.22-.03-.98-.1-1.87-.1-1.85 0-3.12 1.13-3.12 3.2v1.77H8.68v2.4h2.1V19h2.52Z"
        fill="#FFFFFF"
      />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.8 20v-7.2h2.4l.36-2.8H13.8V8.2c0-.8.22-1.36 1.38-1.36h1.48V4.33c-.26-.04-1.14-.11-2.16-.11-2.14 0-3.6 1.3-3.6 3.7V10H8.5v2.8h2.4V20h2.9Z" />
    </svg>
  );

export const XSocialIcon: React.FC<{ className?: string }> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
  </svg>
);

export const YouTubeIcon: React.FC<{ className?: string; colored?: boolean }> = ({
  className = 'w-4 h-4',
  colored = false,
}) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      d="M21.8 8.05a2.76 2.76 0 0 0-1.94-1.95C18.14 5.65 12 5.65 12 5.65s-6.14 0-7.86.45A2.76 2.76 0 0 0 2.2 8.05C1.75 9.77 1.75 12 1.75 12s0 2.23.45 3.95a2.76 2.76 0 0 0 1.94 1.95c1.72.45 7.86.45 7.86.45s6.14 0 7.86-.45a2.76 2.76 0 0 0 1.94-1.95c.45-1.72.45-3.95.45-3.95s0-2.23-.45-3.95Z"
      fill={colored ? '#E62117' : 'currentColor'}
    />
    <path d="M9.9 15.05V8.95L15.2 12l-5.3 3.05Z" fill="#FFFFFF" />
  </svg>
);

export const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.78 14.01c-.24.68-1.42 1.3-1.95 1.38-.5.08-1.14.11-1.84-.12-.42-.14-.97-.32-1.67-.62-2.94-1.27-4.86-4.24-5.01-4.44-.15-.2-1.2-1.6-1.2-3.05 0-1.45.76-2.16 1.03-2.46.27-.3.59-.37.79-.37.2 0 .4.01.57.01.18.01.43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.44.52-.15.15-.3.31-.13.6.17.3.77 1.27 1.65 2.06 1.13 1.01 2.09 1.32 2.38 1.47.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.72.81 2.01.96.3.15.49.22.56.34.07.13.07.72-.17 1.4Z" />
  </svg>
);

/** Circular outline right-arrow button seen across executive cards */
export const CircleArrow: React.FC<{ className?: string }> = ({ className = '' }) => (
  <span
    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D4DAE4] bg-white text-[#0B1D3A] transition-all duration-200 group-hover:border-[#B8924A] group-hover:bg-[#0B1D3A] group-hover:text-[#CFA962] ${className}`}
    aria-hidden="true"
  >
    <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5">
      <path d="M3 8h9.5M8.5 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </span>
);
