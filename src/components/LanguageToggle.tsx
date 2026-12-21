import React from 'react';
import { useLanguage } from '../context/LanguageContext';

interface LanguageToggleProps {
  compact?: boolean;
  tone?: 'light' | 'dark';
}

export const LanguageToggle: React.FC<LanguageToggleProps> = ({
  compact = false,
  tone = 'light',
}) => {
  const { lang, setLang } = useLanguage();

  const shell =
    tone === 'dark'
      ? 'border-white/25 bg-[#12284C]'
      : 'border-[#D8DDE6] bg-white';

  const inactive =
    tone === 'dark'
      ? 'text-white/80 hover:bg-white/10 hover:text-white'
      : 'text-[#2C3340] hover:bg-[#F5EFE3]';

  const active =
    tone === 'dark'
      ? 'bg-[#B8924A] text-[#081428]'
      : 'bg-[#0B1D3A] text-white';

  return (
    <div
      className={`inline-flex items-center overflow-hidden rounded-[6px] border ${shell} ${
        compact ? 'text-[11px]' : 'text-[12px]'
      }`}
      role="group"
      aria-label="Language switcher"
    >
      <button
        type="button"
        onClick={() => setLang('te')}
        aria-pressed={lang === 'te'}
        className={`cursor-pointer font-medium transition-colors duration-150 ${
          compact ? 'px-2.5 py-[3px]' : 'px-3 py-1.5'
        } ${lang === 'te' ? active : inactive}`}
      >
        తెలుగు
      </button>
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`cursor-pointer font-semibold transition-colors duration-150 ${
          compact ? 'px-2.5 py-[3px]' : 'px-3.5 py-1.5'
        } ${lang === 'en' ? active : inactive}`}
      >
        EN
      </button>
    </div>
  );
};
