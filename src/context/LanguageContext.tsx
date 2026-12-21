import React, { createContext, useContext, useEffect, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { translations, type Lang, type Translations } from '../data/translations';

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  localePath: (path: string) => string;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

/**
 * URL-prefixed bilingual context (/en/* and /te/*) for proper SEO,
 * shareable links, and dynamic hreflang tags.
 */
export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const lang: Lang = useMemo(() => {
    const seg = location.pathname.split('/')[1];
    return seg === 'te' ? 'te' : 'en';
  }, [location.pathname]);

  const stripLocale = (pathname: string) => {
    const stripped = pathname.replace(/^\/(en|te)(?=\/|$)/, '');
    return stripped || '/';
  };

  const localePath = (targetPath: string) => {
    if (targetPath.startsWith('http') || targetPath.startsWith('#') || targetPath.startsWith('mailto:')) {
      return targetPath;
    }
    const [rawPath, hashPart] = targetPath.split('#');
    const [pathOnly, queryPart] = rawPath.split('?');
    const clean = pathOnly.startsWith('/') ? stripLocale(pathOnly) : `/${pathOnly}`;
    const suffix = clean === '/' ? '' : clean;
    const qs = queryPart ? `?${queryPart}` : '';
    const hs = hashPart ? `#${hashPart}` : '';
    return `/${lang}${suffix}${qs}${hs}`;
  };

  const setLang = (next: Lang) => {
    if (next === lang) return;
    const rest = stripLocale(location.pathname);
    const suffix = rest === '/' ? '' : rest;
    try {
      localStorage.setItem('rise_site_lang', next);
    } catch {
      // ignore storage errors
    }
    navigate(`/${next}${suffix}${location.search}${location.hash}`);
  };

  useEffect(() => {
    document.documentElement.lang = lang;

    // Update alternate hreflang links dynamically for SEO crawlers
    const rest = stripLocale(location.pathname);
    const suffix = rest === '/' ? '' : rest;
    const origin = window.location.origin;

    (['en', 'te'] as const).forEach((code) => {
      let el = document.querySelector(`link[rel="alternate"][hreflang="${code}"]`) as HTMLLinkElement | null;
      if (!el) {
        el = document.createElement('link');
        el.rel = 'alternate';
        el.hreflang = code;
        document.head.appendChild(el);
      }
      el.href = `${origin}/${code}${suffix}`;
    });
  }, [lang, location.pathname]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, localePath, t: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
