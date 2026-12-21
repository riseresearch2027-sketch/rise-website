import React from 'react';
import { SITE_FLAGS } from '../config/siteFlags';
import { useLanguage } from '../context/LanguageContext';

/** Subtle verification dagger shown next to pre-launch brochure metrics */
export const VerificationMark: React.FC<{ active?: boolean }> = ({ active = false }) => {
  if (!active || !SITE_FLAGS.showVerificationFootnotes) return null;
  return (
    <sup className="ml-0.5 font-normal text-[#B8924A]" title="Pending final client verification">
      †
    </sup>
  );
};

/** Subtle footnote strip explaining † markers when enabled */
export const VerificationFootnote: React.FC<{ dark?: boolean; className?: string }> = ({
  dark = false,
  className = '',
}) => {
  const { t } = useLanguage();
  if (!SITE_FLAGS.showVerificationFootnotes) return null;
  return (
    <p
      className={`text-[12px] leading-relaxed ${
        dark ? 'text-white/60' : 'text-[#5D6675]'
      } ${className}`}
    >
      <span className="mr-1 font-semibold text-[#B8924A]">†</span>
      {t.common.verificationNote}
    </p>
  );
};
