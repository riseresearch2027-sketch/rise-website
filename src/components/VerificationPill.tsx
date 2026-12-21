import React from 'react';
import { ExternalLink, FileText, Newspaper, ShieldCheck } from 'lucide-react';
import { pick, type BiText } from '../data/blueprintData';
import { useLanguage } from '../context/LanguageContext';

export type SourceTier = 'official' | 'press' | 'syndicated';

export interface VerificationPillProps {
  label: string;
  url: string;
  tag?: BiText;
  tier?: SourceTier;
  compact?: boolean;
}

const TIER_STYLES: Record<SourceTier, string> = {
  official:
    'border-[#0B1D3A] bg-[#0B1D3A] text-white hover:bg-[#142C52] hover:border-[#B8924A]',
  press:
    'border-[#D6C39E] bg-[#FAF7F0] text-[#0B1D3A] hover:border-[#0B1D3A] hover:bg-[#0B1D3A] hover:text-[#E5CB92]',
  syndicated:
    'border-[#D4DAE4] bg-[#F3F5F8] text-[#3C434F] hover:border-[#0B1D3A] hover:bg-[#0B1D3A] hover:text-white',
};

const TIER_ICON_CLS: Record<SourceTier, string> = {
  official: 'text-[#CFA962]',
  press: 'text-[#B8924A]',
  syndicated: 'text-[#5D6675]',
};

/**
 * Clean, unified provenance pill distinguishing:
 * - official   (ECI / MCA statutory records)
 * - press      (independent news outlets & reference links)
 * - syndicated (syndicated press releases, labelled honestly)
 */
export const VerificationPill: React.FC<VerificationPillProps> = ({
  label,
  url,
  tag,
  tier = 'press',
  compact = false,
}) => {
  const { lang } = useLanguage();
  const Icon =
    tier === 'official' ? ShieldCheck : tier === 'syndicated' ? FileText : Newspaper;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label}${tag ? ` (${pick(tag, lang)})` : ''} — opens in new tab`}
      className={`group/pill inline-flex items-center gap-1.5 rounded-md border font-semibold transition-all duration-150 ${
        compact ? 'px-2 py-0.5 text-[10.5px]' : 'px-2.5 py-1 text-[11.5px]'
      } ${TIER_STYLES[tier]}`}
    >
      <Icon
        className={`h-3 w-3 shrink-0 transition-colors group-hover/pill:text-[#CFA962] ${TIER_ICON_CLS[tier]}`}
      />
      <span>{label}</span>
      {tag && (
        <span className="font-normal opacity-75">· {pick(tag, lang)}</span>
      )}
      <ExternalLink className="h-2.5 w-2.5 shrink-0 opacity-70" />
    </a>
  );
};

export const TierBadge: React.FC<{ tier: SourceTier }> = ({ tier }) => {
  const { lang } = useLanguage();
  const meta = {
    official: {
      en: 'Official Record',
      te: 'అధికారిక రికార్డ్',
      cls: 'border-[#0B1D3A] bg-[#0B1D3A] text-[#E5CB92]',
    },
    press: {
      en: 'Independent Press',
      te: 'మీడియా కవరేజ్',
      cls: 'border-[#D6C39E] bg-[#F5EFE3] text-[#0B1D3A]',
    },
    syndicated: {
      en: 'Syndicated PR',
      te: 'ప్రెస్ రిలీజ్',
      cls: 'border-[#CBD2DE] bg-[#F3F5F8] text-[#4B5565]',
    },
  }[tier];

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wider ${meta.cls}`}
    >
      {lang === 'te' ? meta.te : meta.en}
    </span>
  );
};
