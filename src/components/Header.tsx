import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Briefcase,
  Building2,
  ChevronDown,
  Compass,
  Contrast,
  GraduationCap,
  Layers,
  Linkedin,
  Map as MapIcon,
  Menu,
  MessageSquareText,
  Radio,
  ShieldCheck,
  Target,
  Trophy,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import { RiseLogo } from './RiseLogo';
import { LanguageToggle } from './LanguageToggle';
import {
  FacebookIcon,
  InstagramIcon,
  WhatsAppIcon,
  XSocialIcon,
  YouTubeIcon,
} from './BrandIcons';
import { ScrollProgressBar } from './MotionPrimitives';
import { useLanguage } from '../context/LanguageContext';
import { useAccessibility } from '../context/AccessibilityContext';
import { SITE_CONFIG } from '../config/siteFlags';

interface DropdownLink {
  to: string;
  label: string;
  desc?: string;
  code?: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface NavGroup {
  key: string;
  to: string;
  label: string;
  matchRoutes?: string[];
  wide?: boolean;
  items?: DropdownLink[];
  secondaryItems?: DropdownLink[];
  secondaryHeading?: string;
  primaryHeading?: string;
  cta?: { to: string; label: string };
}

export const Header: React.FC = () => {
  const { lang, t, localePath } = useLanguage();
  const { fontScale, highContrast, decreaseFont, resetFont, increaseFont, toggleContrast } =
    useAccessibility();
  const location = useLocation();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<number | null>(null);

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
  }, [location.pathname, location.search, location.hash]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setOpenDropdown(null);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  const handleEnter = (key: string) => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenDropdown(key);
  };

  const handleLeave = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => setOpenDropdown(null), 140);
  };

  const isActive = (route: string, extra?: string[]) => {
    if (route === '/') return normalizedPath === '/';
    const targets = [route, ...(extra ?? [])];
    return targets.some((r) => normalizedPath === r || normalizedPath.startsWith(`${r}/`));
  };

  const serviceLinks: DropdownLink[] = [
    {
      to: '/services#constituency-intelligence',
      code: '01',
      label:
        lang === 'te'
          ? 'నియోజకవర్గ ప్రొఫైలింగ్ & విశ్లేషణ'
          : 'Constituency Profiling & Analysis',
      desc:
        lang === 'te'
          ? 'గత ఫలితాలు, ఓటర్ల డేటా & బూత్ మ్యాపింగ్'
          : 'Electoral history, voter data & booth mapping',
      icon: MapIcon,
    },
    {
      to: '/services#public-opinion',
      code: '02',
      label:
        lang === 'te'
          ? 'సర్వేలు & ప్రజాభిప్రాయ పరిశోధన'
          : 'Surveys & Public Opinion Research',
      desc:
        lang === 'te'
          ? 'క్షేత్రస్థాయి సర్వేలు & ఓటర్ల నాడి అధ్యయనం'
          : 'Ground surveys & voter sentiment tracking',
      icon: BarChart3,
    },
    {
      to: '/services#leadership-audits',
      code: '03',
      label:
        lang === 'te'
          ? 'అభ్యర్థి & నాయకత్వ అంచనా'
          : 'Candidate & Leadership Assessment',
      desc:
        lang === 'te'
          ? 'నాయకత్వ పనితీరు & బలబలాల విశ్లేషణ'
          : 'Image checks, strengths & readiness review',
      icon: UserCheck,
    },
    {
      to: '/services#opposition-intelligence',
      code: '04',
      label:
        lang === 'te'
          ? 'ప్రత్యర్థి విశ్లేషణ & రాజకీయ పరిశోధన'
          : 'Opposition Analysis & Research',
      desc:
        lang === 'te'
          ? 'పోటీదారుల వ్యూహాలు & పొత్తుల సమీకరణాలు'
          : 'Opponent tracking & alliance positioning',
      icon: Compass,
    },
    {
      to: '/services#strategic-comms',
      code: '05',
      label:
        lang === 'te'
          ? 'ప్రజా సమస్యలు & సందేశ వ్యూహం'
          : 'Public Issues & Messaging Strategy',
      desc:
        lang === 'te'
          ? 'స్థానిక సమస్యల ఆధారిత కథన రూపకల్పన'
          : 'Issue-led messaging & digital listening',
      icon: MessageSquareText,
    },
    {
      to: '/services#war-room',
      code: '06',
      label:
        lang === 'te'
          ? 'ప్రచార నిర్వహణ & ఎన్నికల వార్ రూమ్'
          : 'Campaign & Election War Room',
      desc:
        lang === 'te'
          ? 'రోజువారీ పర్యవేక్షణ & క్షేత్ర సమన్వయం'
          : 'Daily operations & field coordination',
      icon: Radio,
    },
  ];

  const navGroups: NavGroup[] = [
    { key: 'home', to: '/', label: t.nav.home },
    {
      key: 'about',
      to: '/about',
      label: t.nav.about,
      matchRoutes: ['/founder'],
      items: [
        {
          to: '/about',
          label: lang === 'te' ? 'RISE గురించి' : 'About RISE',
          desc:
            lang === 'te'
              ? 'మా దార్శనికత, లక్ష్యం & మూల విలువలు'
              : 'Who we are, vision, mission & values',
          icon: Building2,
        },
        {
          to: '/about#founder',
          label: lang === 'te' ? 'వ్యవస్థాపకులు' : 'Founder',
          desc:
            lang === 'te'
              ? 'డా. ప్రవీణ్ పుల్లట ప్రొఫైల్'
              : 'Dr. Praveen Pullata leadership profile',
          icon: UserCheck,
        },
      ],
    },
    {
      key: 'services',
      to: '/services',
      label: t.nav.services,
      wide: true,
      primaryHeading: lang === 'te' ? 'ఆరు సేవా విభాగాలు' : 'Core Service Modules',
      secondaryHeading: lang === 'te' ? 'మరిన్ని విభాగాలు' : 'Explore More',
      items: serviceLinks,
      secondaryItems: [
        {
          to: '/services#strategist-levels',
          label: lang === 'te' ? '5-స్థాయి ఎన్నికల వ్యూహం' : '5-Level Election Strategy',
          desc:
            lang === 'te'
              ? 'రాష్ట్ర, పార్లమెంట్, అసెంబ్లీ, మండల & బూత్'
              : 'State, PC, AC, Mandal & Booth levels',
          icon: Layers,
        },
        {
          to: '/services#insights',
          label: lang === 'te' ? 'పరిశోధనలు & ఆర్కైవ్' : 'Insights & Survey Archive',
          desc:
            lang === 'te'
              ? 'నివేదికల ప్రమాణాలు & ప్రచురిత అధ్యయనాలు'
              : 'Report standards & survey studies',
          icon: BookOpen,
        },
        {
          to: '/contact',
          label: lang === 'te' ? 'సేవా బ్రీఫింగ్ కోరండి' : 'Request Service Briefing',
          desc:
            lang === 'te'
              ? 'గోప్యమైన సంప్రదింపుల ఫారమ్'
              : 'Private consultation inquiry form',
          icon: Target,
        },
      ],
      cta: {
        to: '/services',
        label: lang === 'te' ? 'అన్ని సేవలు చూడండి' : 'View All Services',
      },
    },
    {
      key: 'track-record',
      to: '/track-record',
      label: t.nav.trackRecord,
      matchRoutes: ['/case-studies', '/verification', '/media'],
      items: [
        {
          to: '/track-record',
          label: lang === 'te' ? 'ఎన్నికల ట్రాక్ రికార్డ్' : 'Election Track Record',
          desc:
            lang === 'te'
              ? 'కీలక ఫలితాలు & రాష్ట్రాల వారీ పని'
              : 'Key outcomes & multi-state work',
          icon: Trophy,
        },
        {
          to: '/track-record#case-studies',
          label: lang === 'te' ? 'కేస్ స్టడీస్' : 'Case Studies',
          desc:
            lang === 'te'
              ? 'గాజువాక, శ్రీకాకుళం & ఇతర అధ్యయనాలు'
              : 'Gajuwaka, Srikakulam & campaign briefs',
          icon: BookOpen,
        },
        {
          to: '/verification',
          label: lang === 'te' ? 'ప్రజా రికార్డు & ప్రభావం' : 'Public Record & Impact',
          desc:
            lang === 'te'
              ? 'పబ్లిక్ ఆర్టికల్స్ & గుర్తింపు వివరాలు'
              : 'Published references & recognition',
          icon: ShieldCheck,
        },
        {
          to: '/media',
          label: lang === 'te' ? 'మీడియా & పురస్కారాలు' : 'Media & Awards',
          desc:
            lang === 'te'
              ? 'వార్తా కవరేజ్ & గౌరవ పురస్కారాలు'
              : 'Press features & award highlights',
          icon: Radio,
        },
      ],
    },
    { key: 'team', to: '/team', label: t.nav.team },
    {
      key: 'fellowship',
      to: '/fellowship',
      label: t.nav.fellowship,
      items: [
        {
          to: '/fellowship#overview',
          label: lang === 'te' ? 'ప్రోగ్రామ్ పరిచయం' : 'Program Overview',
          desc:
            lang === 'te'
              ? 'ఫెలోషిప్ లక్ష్యం & నేర్చుకునే అంశాలు'
              : 'Purpose, mentorship & ground learning',
          icon: GraduationCap,
        },
        {
          to: '/fellowship#tracks',
          label: lang === 'te' ? 'విభాగాలు & ట్రాక్స్' : 'Tracks & Focus Areas',
          desc:
            lang === 'te'
              ? 'పరిశోధన, సర్వేలు, డేటా & వ్యూహం'
              : 'Research, surveys, data & strategy',
          icon: Layers,
        },
        {
          to: '/fellowship#process',
          label: lang === 'te' ? 'ఎంపిక విధానం' : 'Selection Journey',
          desc:
            lang === 'te'
              ? 'నమోదు నుండి ఆన్‌బోర్డింగ్ వరకు'
              : 'How applications are reviewed',
          icon: Compass,
        },
        {
          to: '/fellowship#register',
          label: lang === 'te' ? 'ఇప్పుడే నమోదు చేయండి' : 'Register Now',
          desc:
            lang === 'te'
              ? 'ఆన్‌లైన్ ఫెలోషిప్ ఫారమ్'
              : 'Online fellowship registration form',
          icon: Users,
        },
      ],
    },
    {
      key: 'careers',
      to: '/careers',
      label: t.nav.careers,
      items: [
        {
          to: '/careers#overview',
          label: lang === 'te' ? 'RISE లో పని సంస్కృతి' : 'Life at RISE',
          desc:
            lang === 'te'
              ? 'మా బృందం & పని విధానం'
              : 'Our environment, values & growth',
          icon: Briefcase,
        },
        {
          to: '/careers#tracks',
          label: lang === 'te' ? 'పని విభాగాలు' : 'Teams & Work Areas',
          desc:
            lang === 'te'
              ? 'డేటా, ఫీల్డ్, వార్ రూమ్ & మీడియా'
              : 'Data, field, war room & comms roles',
          icon: Layers,
        },
        {
          to: '/careers#process',
          label: lang === 'te' ? 'నియామక విధానం' : 'How We Hire',
          desc:
            lang === 'te'
              ? 'దరఖాస్తు నుండి ఇంటర్వ్యూ వరకు'
              : 'Our step-by-step hiring flow',
          icon: Compass,
        },
        {
          to: '/careers#register',
          label: lang === 'te' ? 'దరఖాస్తు పంపండి' : 'Apply Now',
          desc:
            lang === 'te'
              ? 'మీ అనుభవం & వివరాలు పంపండి'
              : 'Submit your career application',
          icon: Users,
        },
      ],
    },
  ];

  const navLinkCls = (active: boolean) =>
    `relative inline-flex items-center gap-1 py-2 text-[13.5px] font-semibold transition-colors whitespace-nowrap ${
      active ? 'text-white' : 'text-white/75 hover:text-white'
    }`;

  const whatsappLabel = lang === 'te' ? 'WhatsApp చేయండి' : 'WhatsApp Us';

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

          {/* Desktop Navigation with Clean Hover Dropdowns */}
          <nav className="hidden items-center gap-5 lg:flex xl:gap-6" aria-label="Primary navigation">
            {navGroups.map((group) => {
              const active = isActive(group.to, group.matchRoutes);
              const hasMenu = Boolean(group.items && group.items.length > 0);
              const isOpen = openDropdown === group.key;

              if (!hasMenu) {
                return (
                  <Link
                    key={group.key}
                    to={localePath(group.to)}
                    className={navLinkCls(active)}
                  >
                    {group.label}
                    {active && (
                      <span className="absolute -bottom-[1px] left-0 right-0 h-[2px] rounded-full bg-[#FF6A00]" />
                    )}
                  </Link>
                );
              }

              return (
                <div
                  key={group.key}
                  className="relative"
                  onMouseEnter={() => handleEnter(group.key)}
                  onMouseLeave={handleLeave}
                  onFocus={() => handleEnter(group.key)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                      handleLeave();
                    }
                  }}
                >
                  <Link
                    to={localePath(group.to)}
                    aria-expanded={isOpen}
                    aria-haspopup="menu"
                    className={navLinkCls(active || isOpen)}
                  >
                    <span>{group.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#FF7A1A]' : 'text-white/55'
                      }`}
                    />
                    {active && (
                      <span className="absolute -bottom-[1px] left-0 right-0 h-[2px] rounded-full bg-[#FF6A00]" />
                    )}
                  </Link>

                  {/* Dropdown Panel */}
                  <div
                    role="menu"
                    aria-label={`${group.label} menu`}
                    className={`absolute top-full z-50 pt-3 transition-all duration-200 ${
                      group.wide
                        ? 'left-1/2 w-[660px] -translate-x-1/2'
                        : group.key === 'careers' || group.key === 'fellowship'
                          ? 'right-0 w-[290px]'
                          : 'left-0 w-[300px]'
                    } ${
                      isOpen
                        ? 'pointer-events-auto translate-y-0 opacity-100'
                        : 'pointer-events-none -translate-y-1.5 opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#0E1218]/98 shadow-[0_24px_60px_-14px_rgba(0,0,0,0.82)] backdrop-blur-xl">
                      {group.wide ? (
                        <div>
                          <div className="grid grid-cols-12">
                            {/* Column 1: 6 Core Service Modules */}
                            <div className="col-span-7 border-r border-white/10 p-4">
                              <p className="mb-2.5 px-2.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#FFA452]">
                                {group.primaryHeading}
                              </p>
                              <div className="space-y-0.5">
                                {group.items?.map((item) => {
                                  const Icon = item.icon;
                                  return (
                                    <Link
                                      key={item.to}
                                      role="menuitem"
                                      to={localePath(item.to)}
                                      onClick={() => setOpenDropdown(null)}
                                      className="group flex items-start gap-3 rounded-xl px-2.5 py-2 transition-colors hover:bg-white/[0.06]"
                                    >
                                      <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#FFA452] transition-colors group-hover:border-[#FF6A00]/50 group-hover:bg-[#FF6A00]/15">
                                        <Icon className="h-4 w-4" />
                                      </span>
                                      <span className="min-w-0 flex-1">
                                        <span className="flex items-center gap-1.5 text-[13px] font-semibold leading-snug text-white group-hover:text-[#FFA452]">
                                          {item.code && (
                                            <span className="font-mono text-[10px] font-bold text-white/45 group-hover:text-[#FFA452]">
                                              {item.code}
                                            </span>
                                          )}
                                          <span className="truncate">{item.label}</span>
                                        </span>
                                        {item.desc && (
                                          <span className="mt-0.5 block text-[11.5px] leading-snug text-white/55">
                                            {item.desc}
                                          </span>
                                        )}
                                      </span>
                                    </Link>
                                  );
                                })}
                              </div>
                            </div>

                            {/* Column 2: Explore More */}
                            <div className="col-span-5 flex flex-col justify-between bg-[#090C10]/65 p-4">
                              <div>
                                <p className="mb-2.5 px-2.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#CFA962]">
                                  {group.secondaryHeading}
                                </p>
                                <div className="space-y-1">
                                  {group.secondaryItems?.map((item) => {
                                    const Icon = item.icon;
                                    return (
                                      <Link
                                        key={item.to}
                                        role="menuitem"
                                        to={localePath(item.to)}
                                        onClick={() => setOpenDropdown(null)}
                                        className="group flex items-start gap-2.5 rounded-xl px-2.5 py-2.5 transition-colors hover:bg-white/[0.06]"
                                      >
                                        <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#CFA962]" />
                                        <span className="min-w-0">
                                          <span className="block text-[13px] font-semibold text-white group-hover:text-[#FFA452]">
                                            {item.label}
                                          </span>
                                          {item.desc && (
                                            <span className="mt-0.5 block text-[11.5px] leading-snug text-white/55">
                                              {item.desc}
                                            </span>
                                          )}
                                        </span>
                                      </Link>
                                    );
                                  })}
                                </div>
                              </div>

                              {group.cta && (
                                <Link
                                  to={localePath(group.cta.to)}
                                  onClick={() => setOpenDropdown(null)}
                                  className="mt-4 flex items-center justify-between rounded-xl border border-[#FF6A00]/40 bg-[#FF6A00]/12 px-3.5 py-2.5 text-[12.5px] font-bold text-[#FFA452] transition-colors hover:border-[#FF6A00] hover:bg-[#FF6A00] hover:text-white"
                                >
                                  <span>{group.cta.label}</span>
                                  <ArrowRight className="h-3.5 w-3.5" />
                                </Link>
                              )}
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-0.5 p-2.5">
                          {group.items?.map((item) => {
                            const Icon = item.icon;
                            return (
                              <Link
                                key={item.to}
                                role="menuitem"
                                to={localePath(item.to)}
                                onClick={() => setOpenDropdown(null)}
                                className="group flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-white/[0.06]"
                              >
                                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#FFA452] transition-colors group-hover:border-[#FF6A00]/50 group-hover:bg-[#FF6A00]/15">
                                  <Icon className="h-4 w-4" />
                                </span>
                                <span className="min-w-0">
                                  <span className="block text-[13px] font-semibold leading-snug text-white group-hover:text-[#FFA452]">
                                    {item.label}
                                  </span>
                                  {item.desc && (
                                    <span className="mt-0.5 block text-[11.5px] leading-snug text-white/55">
                                      {item.desc}
                                    </span>
                                  )}
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </nav>

          {/* Right Actions: Direct WhatsApp CTA (replaces Contact Us) + Mobile Menu Toggle */}
          <div className="flex shrink-0 items-center gap-2.5">
            <a
              href={SITE_CONFIG.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={
                lang === 'te'
                  ? 'WhatsApp లో సంప్రదించండి (+91 70950 58999)'
                  : 'WhatsApp Us (+91 70950 58999)'
              }
              title={lang === 'te' ? 'WhatsApp: +91 70950 58999' : 'WhatsApp: +91 70950 58999'}
              className="hidden items-center gap-2 rounded-[9px] bg-[#1FA855] px-4 py-2.5 text-[13px] font-bold text-white shadow-[0_8px_22px_-8px_rgba(37,211,102,0.55)] ring-1 ring-white/15 transition-all hover:-translate-y-0.5 hover:bg-[#199249] lg:inline-flex"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span className="whitespace-nowrap">{whatsappLabel}</span>
            </a>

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

              {/* Expandable Services Sub-menu on Mobile */}
              <div className="my-1 overflow-hidden rounded-xl border border-[#FF6A00]/35 bg-[#FF6A00]/10">
                <div className="flex items-center justify-between px-3.5 py-2.5">
                  <Link
                    to={localePath('/services')}
                    className="flex flex-1 items-center gap-2 text-[14.5px] font-bold text-white"
                  >
                    <span className="h-2 w-2 rounded-full bg-[#FF6A00]" />
                    {t.nav.services}
                  </Link>
                  <button
                    type="button"
                    onClick={() => setMobileServicesOpen((v) => !v)}
                    aria-label="Toggle services list"
                    aria-expanded={mobileServicesOpen}
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-white/10 text-white"
                  >
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        mobileServicesOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </div>
                {mobileServicesOpen && (
                  <div className="space-y-0.5 border-t border-[#FF6A00]/20 bg-[#0A0D12]/80 px-2.5 py-2">
                    {serviceLinks.map((item) => (
                      <Link
                        key={item.to}
                        to={localePath(item.to)}
                        className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] font-medium text-white/80 hover:bg-white/10 hover:text-white"
                      >
                        <span className="font-mono text-[10px] font-bold text-[#FFA452]">
                          {item.code}
                        </span>
                        <span>{item.label}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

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
                to={localePath('/team')}
                className="block rounded-lg px-3 py-2 text-[14px] font-medium text-white/80 hover:bg-white/10 hover:text-white"
              >
                {t.nav.team}
              </Link>

              <Link
                to={localePath('/fellowship')}
                className="block rounded-lg px-3 py-2 text-[14px] font-medium text-white/80 hover:bg-white/10 hover:text-white"
              >
                {t.nav.fellowship}
              </Link>

              <Link
                to={localePath('/careers')}
                className="block rounded-lg px-3 py-2 text-[14px] font-medium text-white/80 hover:bg-white/10 hover:text-white"
              >
                {t.nav.careers}
              </Link>

              <Link
                to={localePath('/media')}
                className="block rounded-lg px-3 py-2 text-[14px] font-medium text-white/80 hover:bg-white/10 hover:text-white"
              >
                {t.nav.media}
              </Link>

              <Link
                to={localePath('/contact')}
                className="block rounded-lg px-3 py-2 text-[14px] font-medium text-white/80 hover:bg-white/10 hover:text-white"
              >
                {t.nav.contact}
              </Link>

              <div className="pt-4">
                <a
                  href={SITE_CONFIG.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#1FA855] px-4 py-3 text-[14px] font-bold text-white shadow-md hover:bg-[#199249]"
                >
                  <WhatsAppIcon className="h-4.5 w-4.5" />
                  <span>{whatsappLabel} · 70950 58999</span>
                </a>
              </div>
            </div>
          </nav>
        )}

        <ScrollProgressBar />
      </div>
    </header>
  );
};
