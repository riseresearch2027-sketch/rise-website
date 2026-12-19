import React from 'react';
import { useLanguage } from '../context/LanguageContext';

interface LanguageToggleProps {
  compact?: boolean;
}

export const LanguageToggle: React.FC<LanguageToggleProps> = ({ compact = false }) => {
  const { lang, setLang } = useLanguage();

  return (
    <div
      className={`inline-flex items-center overflow-hidden rounded-[6px] border border-[#DDD7CF] bg-white ${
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
        } ${
          lang === 'te'
            ? 'bg-[#E85404] text-white'
            : 'bg-white text-[#2E2A27] hover:bg-[#FAF4EE]'
        }`}
      >
        తెలుగు
      </button>
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`cursor-pointer font-semibold transition-colors duration-150 ${
          compact ? 'px-2.5 py-[3px]' : 'px-3.5 py-1.5'
        } ${
          lang === 'en'
            ? 'bg-[#E85404] text-white'
            : 'bg-white text-[#2E2A27] hover:bg-[#FAF4EE]'
        }`}
      >
        EN
      </button>
    </div>
  );
};
