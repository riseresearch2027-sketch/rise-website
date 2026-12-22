import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { SITE_CONFIG } from '../config/siteFlags';
import { WhatsAppIcon } from './BrandIcons';

export const FloatingWhatsAppButton: React.FC = () => {
  const { lang } = useLanguage();

  return (
    <a
      href={SITE_CONFIG.contact.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={
        lang === 'te'
          ? 'WhatsApp లో సంప్రదించండి (+91 70950 58999)'
          : 'Chat on WhatsApp (+91 70950 58999)'
      }
      title={lang === 'te' ? 'WhatsApp: +91 70950 58999' : 'WhatsApp: +91 70950 58999'}
      className="group fixed bottom-[76px] right-3 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_-6px_rgba(37,211,102,0.65)] ring-2 ring-white/90 transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 hover:bg-[#1EBE5B] sm:right-5 lg:bottom-5 lg:h-12 lg:w-12"
    >
      <WhatsAppIcon className="h-6 w-6 lg:h-7 lg:w-7" />
      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-lg border border-[#DCE1EA] bg-[#0B1D3A] px-3 py-1.5 text-[12px] font-semibold text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100 sm:inline-block">
        {lang === 'te' ? 'WhatsApp · 70950 58999' : 'WhatsApp · 70950 58999'}
      </span>
    </a>
  );
};
