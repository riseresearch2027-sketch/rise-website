/**
 * Centralized launch gates & configuration for RISE Website Blueprint.
 * Flip booleans to `true` once the corresponding [DATA NEEDED] items or
 * written claim clearances arrive from the client.
 */
export const SITE_FLAGS = {
  /** Hidden from menu/UI until client provides team member names, roles & bios */
  showTeam: false,
  /** Hidden until client supplies cleared testimonial quotes & endorsements */
  showTestimonials: false,
  /** Floating vertical highlight reel kept off Home per B2B executive brief */
  showFloatingVideo: false,
  /** Keep Forbes India / India Today / TOI logos off until clippings arrive */
  showUnverifiedMediaBadges: false,
  /** Show subtle verification footnote marker (†) on pre-launch brochure figures */
  showVerificationFootnotes: true,
} as const;

export const SITE_CONFIG = {
  brandName: 'RISE',
  brandSubtitle: 'Research | Consulting | Management',
  tagline: {
    en: 'From Political Data to Strategic Decisions.',
    te: 'రాజకీయ డేటా నుండి వ్యూహాత్మక నిర్ణయాల వరకు.',
  },
  siteUrl: 'https://rise-rho-two.vercel.app',
  /** Replace placeholders once client confirms official contact channels */
  contact: {
    email: 'briefings@rise-advisory.example', // [DATA NEEDED]
    emailDisplay: 'info@rise.org (Pending Official Confirmation)',
    phoneDisplay: '+91 00000 00000 (Pending Official Confirmation)',
    officeAddress: {
      en: 'Vijayawada, Andhra Pradesh, India (Full street address pending confirmation)',
      te: 'విజయవాడ, ఆంధ్రప్రదేశ్, భారతదేశం (పూర్తి చిరునామా నిర్ధారణలో ఉంది)',
    },
    mcaHqAddress: '54-19-20/12C, First Floor, Road No 1, Patamatalanka, Vijayawada (Urban), Krishna, AP 520008',
    socials: {
      facebook: 'https://www.facebook.com/prawinbabup/',
      x: 'https://x.com/praveenpullata?lang=en',
      instagram: 'https://www.instagram.com/praveenpullata/',
      linkedin: 'https://in.linkedin.com/in/praveenpullata',
      youtube: 'https://www.youtube.com/@PraveenPullata',
    },
  },
  disclaimer: {
    en: 'RISE operates strictly as an independent, non-partisan strategic advisory firm.',
    te: 'RISE పూర్తిగా స్వతంత్ర, పక్షపాతరహిత వ్యూహాత్మక సలహా సంస్థగా మాత్రమే పనిచేస్తుంది.',
  },
  copyright: {
    en: '© 2026 RISE (Research | Consulting | Management). All rights reserved.',
    te: '© 2026 RISE (పరిశోధన | కన్సల్టింగ్ | నిర్వహణ). సర్వ హక్కులు ప్రత్యేకించబడినవి.',
  },
} as const;

export const SERVICE_SCOPES = [
  { id: 'constituency-intelligence', labelEn: 'Constituency Intelligence & Spatial Mapping', labelTe: 'నియోజకవర్గ నిఘా & GIS మ్యాపింగ్' },
  { id: 'public-opinion', labelEn: 'Public Opinion & Psephological Research', labelTe: 'ప్రజాభిప్రాయ & ఎన్నికల పరిశోధన' },
  { id: 'leadership-audits', labelEn: 'Leadership & Performance Audits', labelTe: 'నాయకత్వ & పనితీరు ఆడిట్‌లు' },
  { id: 'opposition-intelligence', labelEn: 'Political & Opposition Intelligence', labelTe: 'రాజకీయ & ప్రతిపక్ష విశ్లేషణ' },
  { id: 'strategic-comms', labelEn: 'Strategic Communications & Narrative Intelligence', labelTe: 'వ్యూహాత్మక కమ్యూనికేషన్ & కథన నిఘా' },
  { id: 'war-room', labelEn: 'Election Command Centre & War Room', labelTe: 'ఎన్నికల కమాండ్ సెంటర్ & వార్ రూమ్' },
  { id: 'founder-briefing', labelEn: 'Confidential Founder Briefing', labelTe: 'గోప్యమైన వ్యవస్థాపకుల బ్రీఫింగ్' },
  { id: 'evidence-pack', labelEn: 'Due-Diligence Evidence Pack / Methodology Audit', labelTe: 'ఆధారాల నివేదిక / పద్ధతి సమీక్ష' },
] as const;
