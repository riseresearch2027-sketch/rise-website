import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, Contrast, Menu, X } from 'lucide-react';
import { RiseLogo } from './RiseLogo';
import { LanguageToggle } from './LanguageToggle';
import { ScrollProgressBar } from './MotionPrimitives';
import {
  FacebookIcon,
  InstagramIcon,
  XSocialIcon,
  YouTubeIcon,
} from './BrandIcons';
import { useLanguage } from '../context/LanguageContext';
import { useAccessibility } from '../context/AccessibilityContext';
import { SOCIAL_LINKS } from '../data/content';

export const Header: React.FC = () => {
  const { t } = useLanguage();
  const { fontScale, highContrast, decreaseFont, resetFont, increaseFont, toggleContrast } =
    useAccessibility();
  const location = useLocation();
  const [openDropdown, setOpenDropdown] = useState<'work' | 'media' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isWorkActive = location.pathname.startsWith('/work');
  const isMediaActive = location.pathname.startsWith('/media');

  const navLinkClass = (isActive: boolean) =>
    `relative inline-flex items-center gap-1 py-2 text-[14px] font-semibold transition-colors whitespace-nowrap ${
      isActive ? 'text-[#111111]' : 'text-[#2B2826] hover:text-[#E85404]'
    }`;

  const activeBar = (isActive: boolean) =>
    isActive ? (
      <span className="absolute bottom-[-2px] left-0 right-0 h-[2.5px] rounded-full bg-[#E85404]" />
    ) : null;

  return (
    <header className="sticky top-0 z-40 w-full bg-white">
      {/* Top Utility Bar */}
      <div className="border-b border-[#ECE8E2] bg-white">
        <div className="rise-container flex min-h-[34px] items-center justify-between gap-4 py-1">
          <p className="truncate text-[11.5px] font-medium text-[#363230]">
            {t.topBarTagline}
          </p>
          <div className="flex shrink-0 items-center gap-3 sm:gap-4">
            {/* Compact Accessibility Toolbar (text size + high contrast) */}
            <div
              className="hidden items-center overflow-hidden rounded-[6px] border border-[#E2DCD4] bg-[#FAF8F5] text-[10.5px] font-semibold text-[#302C29] md:inline-flex"
              role="group"
              aria-label="Text size and contrast controls"
            >
              <button
                type="button"
                onClick={decreaseFont}
                aria-label="Smaller text"
                className="cursor-pointer px-2 py-[3px] transition-colors hover:bg-[#F3E5D8] hover:text-[#D94F04]"
              >
                A−
              </button>
              <button
                type="button"
                onClick={resetFont}
                aria-label="Default text size"
                aria-pressed={fontScale === 100}
                className={`cursor-pointer border-x border-[#E2DCD4] px-2 py-[3px] transition-colors ${
                  fontScale === 100
                    ? 'bg-[#FDE8D8] text-[#C84500]'
                    : 'hover:bg-[#F3E5D8] hover:text-[#D94F04]'
                }`}
              >
                A
              </button>
              <button
                type="button"
                onClick={increaseFont}
                aria-label="Larger text"
                className="cursor-pointer px-2 py-[3px] transition-colors hover:bg-[#F3E5D8] hover:text-[#D94F04]"
              >
                A+
              </button>
              <span className="border-l border-[#E2DCD4] px-1.5 py-[3px] font-mono text-[10px] text-[#6B645E]">
                {fontScale}%
              </span>
              <button
                type="button"
                onClick={toggleContrast}
                aria-label="Toggle high contrast"
                aria-pressed={highContrast}
                title="High contrast"
                className={`inline-flex cursor-pointer items-center border-l border-[#E2DCD4] px-2 py-[4px] transition-colors ${
                  highContrast
                    ? 'bg-[#181615] text-white'
                    : 'hover:bg-[#F3E5D8] hover:text-[#D94F04]'
                }`}
              >
                <Contrast className="h-3 w-3" />
              </button>
            </div>

            <div className="hidden items-center gap-3 text-[#181615] sm:flex">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="RISE on Instagram"
                className="transition-colors hover:text-[#E85404]"
              >
                <InstagramIcon className="h-[13.5px] w-[13.5px]" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="RISE on Facebook"
                className="transition-colors hover:text-[#E85404]"
              >
                <FacebookIcon className="h-[13.5px] w-[13.5px]" />
              </a>
              <a
                href={SOCIAL_LINKS.x}
                target="_blank"
                rel="noreferrer"
                aria-label="Dr. Praveen Pullata / RISE on X"
                className="transition-colors hover:text-[#E85404]"
              >
                <XSocialIcon className="h-[12.5px] w-[12.5px]" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="RISE on YouTube"
                className="transition-colors hover:text-[#E85404]"
              >
                <YouTubeIcon className="h-[15px] w-[15px]" />
              </a>
            </div>
            <LanguageToggle compact />
          </div>
        </div>
      </div>

      {/* Main Navigation Header */}
      <div
        ref={navRef}
        className="border-b border-[#EAE5DE] bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/90"
      >
        <div className="rise-container flex h-[74px] items-center justify-between gap-4">
          {/* Brand + warm vertical divider */}
          <div className="flex items-center gap-6 lg:gap-9">
            <Link to="/" className="inline-flex items-center focus:outline-none">
              <RiseLogo size="md" />
            </Link>
            <span
              className="hidden h-9 w-[1.25px] bg-[#E3B998] lg:block"
              aria-hidden="true"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-6 lg:flex xl:gap-7" aria-label="Main navigation">
            <NavLink to="/" end className={({ isActive }) => navLinkClass(isActive)}>
              {({ isActive }) => (
                <>
                  {t.nav.home}
                  {activeBar(isActive)}
                </>
              )}
            </NavLink>

            <NavLink to="/about" className={({ isActive }) => navLinkClass(isActive)}>
              {({ isActive }) => (
                <>
                  {t.nav.about}
                  {activeBar(isActive)}
                </>
              )}
            </NavLink>

            {/* Work Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenDropdown(openDropdown === 'work' ? null : 'work')}
                aria-expanded={openDropdown === 'work'}
                className={`cursor-pointer ${navLinkClass(isWorkActive)}`}
              >
                {t.nav.work}
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    openDropdown === 'work' ? 'rotate-180 text-[#E85404]' : ''
                  }`}
                />
                {activeBar(isWorkActive)}
              </button>
              {openDropdown === 'work' && (
                <div className="absolute left-0 top-full mt-3 w-72 rounded-xl border border-[#E7E1D8] bg-white p-2 shadow-xl shadow-black/8">
                  {[
                    { to: '/work?pillar=research', ...t.nav.workItems.research },
                    { to: '/work?pillar=consulting', ...t.nav.workItems.consulting },
                    { to: '/work?pillar=management', ...t.nav.workItems.management },
                    { to: '/regions', ...t.nav.workItems.initiatives },
                  ].map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="block rounded-lg px-3.5 py-2.5 transition-colors hover:bg-[#FDF6F0]"
                    >
                      <div className="text-[13.5px] font-semibold text-[#141214]">
                        {item.title}
                      </div>
                      <div className="mt-0.5 text-[12px] text-[#6A645F]">{item.desc}</div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <NavLink to="/research" className={({ isActive }) => navLinkClass(isActive)}>
              {({ isActive }) => (
                <>
                  {t.nav.research}
                  {activeBar(isActive)}
                </>
              )}
            </NavLink>

            <NavLink to="/newsroom" className={({ isActive }) => navLinkClass(isActive)}>
              {({ isActive }) => (
                <>
                  {t.nav.newsroom}
                  {activeBar(isActive)}
                </>
              )}
            </NavLink>

            {/* Media Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenDropdown(openDropdown === 'media' ? null : 'media')}
                aria-expanded={openDropdown === 'media'}
                className={`cursor-pointer ${navLinkClass(isMediaActive)}`}
              >
                {t.nav.media}
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    openDropdown === 'media' ? 'rotate-180 text-[#E85404]' : ''
                  }`}
                />
                {activeBar(isMediaActive)}
              </button>
              {openDropdown === 'media' && (
                <div className="absolute right-0 top-full mt-3 w-64 rounded-xl border border-[#E7E1D8] bg-white p-2 shadow-xl shadow-black/8">
                  {[
                    { to: '/media?tab=gallery', ...t.nav.mediaItems.gallery },
                    { to: '/media?tab=field', ...t.nav.mediaItems.field },
                    { to: '/newsroom', ...t.nav.mediaItems.press },
                  ].map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="block rounded-lg px-3.5 py-2.5 transition-colors hover:bg-[#FDF6F0]"
                    >
                      <div className="text-[13.5px] font-semibold text-[#141214]">
                        {item.title}
                      </div>
                      <div className="mt-0.5 text-[12px] text-[#6A645F]">{item.desc}</div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <NavLink to="/contact" className={({ isActive }) => navLinkClass(isActive)}>
              {({ isActive }) => (
                <>
                  {t.nav.contact}
                  {activeBar(isActive)}
                </>
              )}
            </NavLink>
          </nav>

          {/* CTA + Mobile Menu Button */}
          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="hidden items-center gap-1.5 rounded-[7px] border border-[#E97A32] bg-white px-4 py-2 text-[13.5px] font-semibold text-[#D95006] transition-all duration-150 hover:bg-[#E85404] hover:border-[#E85404] hover:text-white sm:inline-flex whitespace-nowrap"
            >
              {t.nav.getInTouch}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E5DFD8] text-[#1C1A19] transition-colors hover:bg-[#FAF5EF] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-[#ECE7E0] bg-white px-6 py-4 lg:hidden">
            <div className="flex flex-col gap-1">
              {[
                { to: '/', label: t.nav.home },
                { to: '/about', label: t.nav.about },
                { to: '/work', label: t.nav.work },
                { to: '/research', label: t.nav.research },
                { to: '/newsroom', label: t.nav.newsroom },
                { to: '/media', label: t.nav.media },
                { to: '/regions', label: t.regions.heading },
                { to: '/get-involved', label: t.footer.links.getInvolved },
                { to: '/contact', label: t.nav.contact },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="rounded-lg px-3 py-2.5 text-[14.5px] font-semibold text-[#1E1C1B] transition-colors hover:bg-[#FDF5EE] hover:text-[#E85404]"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/contact"
                className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-[7px] bg-[#E85404] px-4 py-2.5 text-[14px] font-semibold text-white"
              >
                {t.nav.getInTouch}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}
      </div>
      <ScrollProgressBar />
    </header>
  );
};
