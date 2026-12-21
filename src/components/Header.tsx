import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ChevronDown, Contrast, Linkedin, Menu, X } from 'lucide-react';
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
  const [openDropdown, setOpenDropdown] = useState<'about' | 'proof' | null>(null);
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
    setOpenDropdown(null);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const aboutItems = [
    { label: t.nav.aboutUs, to: '/about' },
    { label: t.nav.founder, to: '/founder' },
    { label: t.nav.whyRise, to: '/why-rise' },
    ...(SITE_FLAGS.showTeam ? [{ label: t.nav.team, to: '/team' }] : []),
  ];

  const proofItems = [
    { label: t.nav.trackRecord, to: '/track-record' },
    { label: t.nav.caseStudies, to: '/case-studies' },
    { label: t.nav.verification, to: '/verification' },
    { label: t.nav.media, to: '/media' },
  ];

  const isActive = (route: string) =>
    route === '/'
      ? normalizedPath === '/'
      : normalizedPath === route || normalizedPath.startsWith(`${route}/`);

  const aboutActive = aboutItems.some((item) => isActive(item.to));
  const proofActive = proofItems.some((item) => isActive(item.to));

  const navLinkCls = (active: boolean) =>
    `relative inline-flex items-center gap-1 py-2 text-[13.5px] font-semibold transition-colors whitespace-nowrap ${
      active ? 'text-[#0B1D3A]' : 'text-[#3C434F] hover:text-[#0B1D3A]'
    }`;

  return (
    <header ref={headerRef} className="sticky top-0 z-40 w-full">
      {/* Top Executive Utility Strip */}
      <div className="border-b border-white/10 bg-[#071326] text-white">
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

      {/* Main Navigation Bar */}
      <div
        className={`border-b bg-white/97 backdrop-blur-md transition-shadow duration-200 ${
          scrolled ? 'border-[#D8DEE8] shadow-[0_6px_24px_-12px_rgba(11,29,58,0.16)]' : 'border-[#E2E5EC]'
        }`}
      >
        <div className="rise-container flex h-[68px] items-center justify-between gap-4">
          {/* Logo */}
          <Link
            to={localePath('/')}
            aria-label="RISE Home"
            className="shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B1D3A]"
          >
            <RiseLogo size="sm" tone="dark" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary navigation">
            <Link to={localePath('/')} className={navLinkCls(isActive('/'))}>
              {t.nav.home}
              {isActive('/') && (
                <span className="absolute -bottom-[1px] left-0 right-0 h-[2px] rounded-full bg-[#B8924A]" />
              )}
            </Link>

            {/* About Dropdown */}
            <div className="relative">
              <button
                type="button"
                aria-expanded={openDropdown === 'about'}
                onClick={() => setOpenDropdown((cur) => (cur === 'about' ? null : 'about'))}
                className={`${navLinkCls(aboutActive)} cursor-pointer`}
              >
                <span>{t.nav.about}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    openDropdown === 'about' ? 'rotate-180' : ''
                  }`}
                />
                {aboutActive && (
                  <span className="absolute -bottom-[1px] left-0 right-0 h-[2px] rounded-full bg-[#B8924A]" />
                )}
              </button>
              {openDropdown === 'about' && (
                <div className="absolute left-0 top-full mt-2 w-52 overflow-hidden rounded-xl border border-[#DCE1EA] bg-white p-1.5 shadow-xl">
                  {aboutItems.map((item) => (
                    <Link
                      key={item.to}
                      to={localePath(item.to)}
                      className={`block rounded-lg px-3.5 py-2.5 text-[13px] font-semibold transition-colors ${
                        isActive(item.to)
                          ? 'bg-[#F5EFE3] text-[#0B1D3A]'
                          : 'text-[#3C434F] hover:bg-[#F7F6F3] hover:text-[#0B1D3A]'
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to={localePath('/services')}
              className={`relative inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-[13.5px] font-bold transition-colors whitespace-nowrap ${
                isActive('/services')
                  ? 'border-[#0B1D3A] bg-[#0B1D3A] text-white'
                  : 'border-[#DFD0B2] bg-[#FAF7F0] text-[#0B1D3A] hover:border-[#B8924A] hover:bg-[#F5EFE3]'
              }`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${isActive('/services') ? 'bg-[#CFA962]' : 'bg-[#B8924A]'}`} />
              <span>{t.nav.services}</span>
            </Link>

            <Link to={localePath('/track-record')} className={navLinkCls(isActive('/track-record'))}>
              {t.nav.trackRecord}
              {isActive('/track-record') && (
                <span className="absolute -bottom-[1px] left-0 right-0 h-[2px] rounded-full bg-[#B8924A]" />
              )}
            </Link>

            <Link to={localePath('/process')} className={navLinkCls(isActive('/process'))}>
              {t.nav.process}
              {isActive('/process') && (
                <span className="absolute -bottom-[1px] left-0 right-0 h-[2px] rounded-full bg-[#B8924A]" />
              )}
            </Link>

            {/* Proof Dropdown */}
            <div className="relative">
              <button
                type="button"
                aria-expanded={openDropdown === 'proof'}
                onClick={() => setOpenDropdown((cur) => (cur === 'proof' ? null : 'proof'))}
                className={`${navLinkCls(proofActive)} cursor-pointer`}
              >
                <span>{t.nav.proof}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    openDropdown === 'proof' ? 'rotate-180' : ''
                  }`}
                />
                {proofActive && (
                  <span className="absolute -bottom-[1px] left-0 right-0 h-[2px] rounded-full bg-[#B8924A]" />
                )}
              </button>
              {openDropdown === 'proof' && (
                <div className="absolute left-0 top-full mt-2 w-56 overflow-hidden rounded-xl border border-[#DCE1EA] bg-white p-1.5 shadow-xl">
                  {proofItems.map((item) => (
                    <Link
                      key={item.to}
                      to={localePath(item.to)}
                      className={`block rounded-lg px-3.5 py-2.5 text-[13px] font-semibold transition-colors ${
                        isActive(item.to)
                          ? 'bg-[#F5EFE3] text-[#0B1D3A]'
                          : 'text-[#3C434F] hover:bg-[#F7F6F3] hover:text-[#0B1D3A]'
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link to={localePath('/insights')} className={navLinkCls(isActive('/insights'))}>
              {t.nav.insights}
              {isActive('/insights') && (
                <span className="absolute -bottom-[1px] left-0 right-0 h-[2px] rounded-full bg-[#B8924A]" />
              )}
            </Link>

            <Link to={localePath('/contact')} className={navLinkCls(isActive('/contact'))}>
              {t.nav.contact}
              {isActive('/contact') && (
                <span className="absolute -bottom-[1px] left-0 right-0 h-[2px] rounded-full bg-[#B8924A]" />
              )}
            </Link>
          </nav>

          {/* Right Actions: Persistent Request Briefing CTA + Mobile Menu Toggle */}
          <div className="flex shrink-0 items-center gap-2.5">
            <Link
              to={localePath('/contact')}
              className="inline-flex items-center gap-1.5 rounded-[7px] bg-[#0B1D3A] px-3.5 py-2 text-[12.5px] font-semibold text-white shadow-sm transition-colors hover:bg-[#142C52] sm:px-4 sm:py-2.5 sm:text-[13px]"
            >
              <span>{t.nav.requestBriefing}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#CFA962]" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#D8DEE8] text-[#0B1D3A] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer (scrollable with safe iOS Safari bottom clearance) */}
        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="max-h-[calc(100dvh-104px)] overflow-y-auto border-t border-[#E2E5EC] bg-white px-5 pb-28 pt-4 shadow-lg lg:hidden"
          >
            <div className="space-y-1">
              <Link
                to={localePath('/')}
                className="block rounded-lg px-3 py-2.5 text-[14.5px] font-semibold text-[#0B1D3A] hover:bg-[#F7F6F3]"
              >
                {t.nav.home}
              </Link>

              <p className="px-3 pt-3 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#B8924A]">
                {t.nav.about}
              </p>
              {aboutItems.map((item) => (
                <Link
                  key={item.to}
                  to={localePath(item.to)}
                  className="block rounded-lg px-3 py-2 text-[14px] font-medium text-[#3C434F] hover:bg-[#F7F6F3] hover:text-[#0B1D3A]"
                >
                  {item.label}
                </Link>
              ))}

              <p className="px-3 pt-3 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#B8924A]">
                {t.footer.advisory}
              </p>
              <Link
                to={localePath('/services')}
                className="flex items-center justify-between rounded-xl border border-[#DFD0B2] bg-[#FAF7F0] px-3.5 py-3 text-[14.5px] font-bold text-[#0B1D3A] shadow-xs hover:border-[#B8924A]"
              >
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#B8924A]" />
                  {t.nav.services}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#0B1D3A] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#E5CB92]">
                  06
                  <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
              <Link
                to={localePath('/process')}
                className="block rounded-lg px-3 py-2 text-[14px] font-medium text-[#3C434F] hover:bg-[#F7F6F3] hover:text-[#0B1D3A]"
              >
                {t.nav.process}
              </Link>
              <Link
                to={localePath('/insights')}
                className="block rounded-lg px-3 py-2 text-[14px] font-medium text-[#3C434F] hover:bg-[#F7F6F3] hover:text-[#0B1D3A]"
              >
                {t.nav.insights}
              </Link>

              <p className="px-3 pt-3 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#B8924A]">
                {t.nav.proof}
              </p>
              {proofItems.map((item) =>
                item.to === '/track-record' ? (
                  <Link
                    key={item.to}
                    to={localePath(item.to)}
                    className="flex items-center justify-between rounded-xl border border-[#DFD0B2] bg-[#FAF7F0] px-3.5 py-3 text-[14.5px] font-bold text-[#0B1D3A] shadow-xs hover:border-[#B8924A]"
                  >
                    <span className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-[#B8924A]" />
                      {item.label}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#0B1D3A] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#E5CB92]">
                      2023–24
                      <ArrowRight className="h-3 w-3" />
                    </span>
                  </Link>
                ) : (
                  <Link
                    key={item.to}
                    to={localePath(item.to)}
                    className="block rounded-lg px-3 py-2 text-[14px] font-medium text-[#3C434F] hover:bg-[#F7F6F3] hover:text-[#0B1D3A]"
                  >
                    {item.label}
                  </Link>
                )
              )}

              <div className="pt-4">
                <Link
                  to={localePath('/contact')}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0B1D3A] px-4 py-3 text-[14px] font-semibold text-white"
                >
                  <span>{t.nav.requestBriefingFull}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#CFA962]" />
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
