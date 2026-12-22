import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Contrast, Linkedin, Menu, X } from 'lucide-react';
import { RiseLogo } from './RiseLogo';
import { LanguageToggle } from './LanguageToggle';
import { FacebookIcon, InstagramIcon, XSocialIcon, YouTubeIcon } from './BrandIcons';
import { ScrollProgressBar } from './MotionPrimitives';
import { useLanguage } from '../context/LanguageContext';
import { useAccessibility } from '../context/AccessibilityContext';
import { SITE_CONFIG, SITE_FLAGS } from '../config/siteFlags';

export const Header: React.FC = () => {
  const { t, localePath } = useLanguage();
  const { fontScale, highContrast, decreaseFont, resetFont, increaseFont, toggleContrast } =
    useAccessibility();
  const location = useLocation();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  const normalizedPath = location.pathname.replace(/^\/(en|te)(?=\/|$)/, '') || '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const isActive = (route: string) =>
    route === '/'
      ? normalizedPath === '/'
      : normalizedPath === route || normalizedPath.startsWith(`${route}/`);

  const navLinkCls = (active: boolean) =>
    `relative inline-flex items-center gap-1 py-2 text-[13.5px] font-semibold transition-colors whitespace-nowrap ${
      active ? 'text-white' : 'text-white/75 hover:text-white'
    }`;

  return (
    <header ref={headerRef} className="sticky top-0 z-40 w-full">
      {/* Top Executive Utility Strip */}
      <div className="border-b border-white/10 bg-[#07090C] text-white">
        <div className="rise-container flex h-9 items-center justify-between gap-4">
          <p className="truncate text-[11px] font-medium tracking-[0.02em] text-[#E3CFA4]">
            {t.topBarTagline}
          </p>

          <div className="flex shrink-0 items-center gap-3">
            {/* Compact Accessibility Controls */}
            <div
              className="hidden items-center gap-1 border-r border-white/15 pr-3 text-[10.5px] font-semibold text-white/80 md:flex"
              aria-label="Accessibility controls"
            >
              <button
                type="button"
                onClick={decreaseFont}
                aria-label="Decrease text size"
                className="cursor-pointer rounded px-1.5 py-0.5 hover:bg-white/10 hover:text-white"
              >
                A−
              </button>
              <button
                type="button"
                onClick={resetFont}
                aria-label="Reset text size"
                className={`cursor-pointer rounded px-1.5 py-0.5 hover:bg-white/10 ${
                  fontScale === 100 ? 'text-[#CFA962]' : 'text-white/80'
                }`}
              >
                A
              </button>
              <button
                type="button"
                onClick={increaseFont}
                aria-label="Increase text size"
                className="cursor-pointer rounded px-1.5 py-0.5 hover:bg-white/10 hover:text-white"
              >
                A+
              </button>
              <button
                type="button"
                onClick={toggleContrast}
                aria-label="Toggle high contrast"
                aria-pressed={highContrast}
                className={`ml-1 inline-flex cursor-pointer items-center justify-center rounded p-1 transition-colors ${
                  highContrast
                    ? 'bg-[#B8924A] text-[#081428]'
                    : 'text-white/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Contrast className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Verified Public Profiles (all 5 client-supplied links) */}
            <div className="hidden items-center gap-2.5 border-r border-white/15 pr-3 sm:flex">
              <a
                href={SITE_CONFIG.contact.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Official Facebook Profile"
                className="text-white/75 transition-colors hover:text-[#CFA962]"
              >
                <FacebookIcon className="h-3.5 w-3.5" />
              </a>
              <a
                href={SITE_CONFIG.contact.socials.x}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Official X Profile"
                className="text-white/75 transition-colors hover:text-[#CFA962]"
              >
                <XSocialIcon className="h-3 w-3" />
              </a>
              <a
                href={SITE_CONFIG.contact.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Official Instagram Profile"
                className="text-white/75 transition-colors hover:text-[#CFA962]"
              >
                <InstagramIcon className="h-3.5 w-3.5" />
              </a>
              <a
                href={SITE_CONFIG.contact.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Official LinkedIn Profile"
                className="text-white/75 transition-colors hover:text-[#CFA962]"
              >
                <Linkedin className="h-3.5 w-3.5" />
              </a>
              <a
                href={SITE_CONFIG.contact.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Official YouTube Channel"
                className="text-white/75 transition-colors hover:text-[#CFA962]"
              >
                <YouTubeIcon className="h-4 w-4" />
              </a>
            </div>

            <LanguageToggle compact tone="dark" />
          </div>
        </div>
      </div>

      {/* Main Navigation Bar — Sleek Dark Obsidian matching Hero */}
      <div
        className={`border-b bg-[#0C0F14]/96 backdrop-blur-md transition-shadow duration-200 ${
          scrolled ? 'border-white/12 shadow-[0_10px_28px_-12px_rgba(0,0,0,0.65)]' : 'border-white/8'
        }`}
      >
        <div className="rise-container flex h-[68px] items-center justify-between gap-4">
          {/* Logo */}
          <Link
            to={localePath('/')}
            aria-label="RISE Home"
            className="shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6A00]"
          >
            <RiseLogo size="sm" tone="brand-dark" />
          </Link>

          {/* Desktop Navigation — Clean Single Row (No Dropdowns) */}
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary navigation">
            <Link to={localePath('/')} className={navLinkCls(isActive('/'))}>
              {t.nav.home}
              {isActive('/') && (
                <span className="absolute -bottom-[1px] left-0 right-0 h-[2px] rounded-full bg-[#FF6A00]" />
              )}
            </Link>

            <Link to={localePath('/about')} className={navLinkCls(isActive('/about'))}>
              {t.nav.about}
              {isActive('/about') && (
                <span className="absolute -bottom-[1px] left-0 right-0 h-[2px] rounded-full bg-[#FF6A00]" />
              )}
            </Link>

            <Link to={localePath('/services')} className={navLinkCls(isActive('/services'))}>
              {t.nav.services}
              {isActive('/services') && (
                <span className="absolute -bottom-[1px] left-0 right-0 h-[2px] rounded-full bg-[#FF6A00]" />
              )}
            </Link>

            <Link to={localePath('/track-record')} className={navLinkCls(isActive('/track-record'))}>
              {t.nav.trackRecord}
              {isActive('/track-record') && (
                <span className="absolute -bottom-[1px] left-0 right-0 h-[2px] rounded-full bg-[#FF6A00]" />
              )}
            </Link>

            <Link to={localePath('/verification')} className={navLinkCls(isActive('/verification'))}>
              {t.nav.verification}
              {isActive('/verification') && (
                <span className="absolute -bottom-[1px] left-0 right-0 h-[2px] rounded-full bg-[#FF6A00]" />
              )}
            </Link>

            <Link to={localePath('/insights')} className={navLinkCls(isActive('/insights'))}>
              {t.nav.insights}
              {isActive('/insights') && (
                <span className="absolute -bottom-[1px] left-0 right-0 h-[2px] rounded-full bg-[#FF6A00]" />
              )}
            </Link>

            <Link to={localePath('/contact')} className={navLinkCls(isActive('/contact'))}>
              {t.nav.contact}
              {isActive('/contact') && (
                <span className="absolute -bottom-[1px] left-0 right-0 h-[2px] rounded-full bg-[#FF6A00]" />
              )}
            </Link>
          </nav>

          {/* Right Actions: Persistent Orange CTA + Mobile Menu Toggle */}
          <div className="flex shrink-0 items-center gap-2.5">
            <Link
              to={localePath('/contact')}
              className="inline-flex items-center gap-1.5 rounded-[8px] bg-gradient-to-r from-[#FF6A00] to-[#F36B13] px-3.5 py-2 text-[12.5px] font-bold text-white shadow-[0_8px_22px_-8px_rgba(255,106,0,0.55)] transition-all hover:brightness-110 sm:px-4 sm:py-2.5 sm:text-[13px]"
            >
              <span>{t.nav.requestBriefing}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-white" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/20 text-white lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer (dark obsidian matching header, safe iOS Safari bottom clearance) */}
        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="max-h-[calc(100dvh-104px)] overflow-y-auto border-t border-white/10 bg-[#0C0F14] px-5 pb-28 pt-4 shadow-2xl lg:hidden"
          >
            <div className="space-y-1">
              <Link
                to={localePath('/')}
                className="block rounded-lg px-3 py-2.5 text-[14.5px] font-semibold text-white hover:bg-white/10"
              >
                {t.nav.home}
              </Link>

              <Link
                to={localePath('/about')}
                className="block rounded-lg px-3 py-2.5 text-[14.5px] font-semibold text-white/85 hover:bg-white/10 hover:text-white"
              >
                {t.nav.about}
              </Link>

              {SITE_FLAGS.showTeam && (
                <Link
                  to={localePath('/team')}
                  className="block rounded-lg px-3 py-2 text-[14px] font-medium text-white/75 hover:bg-white/10 hover:text-white"
                >
                  {t.nav.team}
                </Link>
              )}

              <Link
                to={localePath('/services')}
                className="my-1 flex items-center justify-between rounded-xl border border-[#FF6A00]/35 bg-[#FF6A00]/10 px-3.5 py-3 text-[14.5px] font-bold text-white hover:border-[#FF6A00]"
              >
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#FF6A00]" />
                  {t.nav.services}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FF6A00] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                  06
                  <ArrowRight className="h-3 w-3" />
                </span>
              </Link>

              <Link
                to={localePath('/track-record')}
                className="my-1 flex items-center justify-between rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-3 text-[14.5px] font-bold text-white hover:border-[#FF6A00]/60"
              >
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#F78F20]" />
                  {t.nav.trackRecord}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#F78F20]">
                  2023–24
                  <ArrowRight className="h-3 w-3" />
                </span>
              </Link>

              <Link
                to={localePath('/verification')}
                className="block rounded-lg px-3 py-2 text-[14px] font-medium text-white/80 hover:bg-white/10 hover:text-white"
              >
                {t.nav.verification}
              </Link>

              <Link
                to={localePath('/insights')}
                className="block rounded-lg px-3 py-2 text-[14px] font-medium text-white/80 hover:bg-white/10 hover:text-white"
              >
                {t.nav.insights}
              </Link>

              <Link
                to={localePath('/media')}
                className="block rounded-lg px-3 py-2 text-[14px] font-medium text-white/80 hover:bg-white/10 hover:text-white"
              >
                {t.nav.media}
              </Link>

              <div className="pt-4">
                <Link
                  to={localePath('/contact')}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#FF6A00] to-[#F36B13] px-4 py-3 text-[14px] font-bold text-white"
                >
                  <span>{t.nav.requestBriefingFull}</span>
                  <ArrowUpRight className="h-4 w-4 text-white" />
                </Link>
              </div>
            </div>
          </nav>
        )}

        <ScrollProgressBar />
      </div>
    </header>
  );
};
