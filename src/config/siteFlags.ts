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
  /** Keep † pre-launch markers off in production-ready executive presentation */
  showVerificationFootnotes: false,
} as const;

export const SITE_CONFIG = {
  brandName: 'RISE',
  brandSubtitle: 'Research | Consulting | Management',
  tagline: {
    en: 'From Political Data to Strategic Decisions.',
    te: 'రాజకీయ డేటా నుండి వ్యూహాత్మక నిర్ణయాల వరకు.',
  },
  siteUrl: 'https://rise-rho-two.vercel.app',
  /** Official RISE contact channels */
  contact: {
    email: 'risepolitical@gmail.com',
    emailDisplay: 'risepolitical@gmail.com',
    phones: [
      { display: '+91 91218 56555', href: 'tel:+919121856555' },
      { display: '+91 70950 58999', href: 'tel:+917095058999' },
    ],
    phoneDisplay: '+91 91218 56555 / +91 70950 58999',
    whatsappHref:
      'https://wa.me/919121856555?text=Hello%20RISE%20Team%2C%20I%20would%20like%20to%20request%20a%20confidential%20strategic%20briefing.',
    officeMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Divi+Homes,+New+Postal+Colony,+Vijayawada+520010,+Andhra+Pradesh',
    officeAddress: {
      en: 'D.No. 57-15-14A, Flat No. 201, Divi Homes, New Postal Colony, Vijayawada – 520010, Andhra Pradesh',
      te: 'ఇంటి నెం. 57-15-14A, ఫ్లాట్ నెం. 201, దివి హోమ్స్, న్యూ పోస్టల్ కాలనీ, విజయవాడ – 520010, ఆంధ్రప్రదేశ్',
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
  { id: 'constituency-intelligence', labelEn: 'Constituency Intelligence & Spatial Mapping (GIS)', labelTe: 'నియోజకవర్గ నిఘా & GIS మ్యాపింగ్' },
  { id: 'public-opinion', labelEn: 'Surveys, Opinion Polls & Psephological Research', labelTe: 'సర్వేలు, ప్రజాభిప్రాయ & ఎన్నికల పరిశోధన' },
  { id: 'leadership-audits', labelEn: 'Leadership & Performance Audits (MLA / MP)', labelTe: 'నాయకత్వ & పనితీరు ఆడిట్‌లు (ఎమ్మెల్యే / ఎంపీ)' },
  { id: 'opposition-intelligence', labelEn: 'Political & Opposition Intelligence', labelTe: 'రాజకీయ & ప్రతిపక్ష విశ్లేషణ' },
  { id: 'strategic-comms', labelEn: 'Campaign Narrative & Strategic Communications', labelTe: 'ప్రచార కథనం & వ్యూహాత్మక కమ్యూనికేషన్' },
  { id: 'war-room', labelEn: 'Campaign Design, Command Centre & War Room', labelTe: 'ప్రచార రూపకల్పన, కమాండ్ సెంటర్ & వార్ రూమ్' },
  { id: 'founder-briefing', labelEn: 'Confidential Founder Briefing', labelTe: 'గోప్యమైన వ్యవస్థాపకుల బ్రీఫింగ్' },
  { id: 'evidence-pack', labelEn: 'Confidential Evidence Pack / Methodology Review', labelTe: 'గోప్యమైన ఆధారాల ప్యాక్ / పద్ధతి సమీక్ష' },
] as const;

export const ENQUIRER_ROLES = [
  { id: 'party-leadership', labelEn: 'Political Party Leadership / Office Bearer', labelTe: 'రాజకీయ పార్టీ నాయకత్వం / ప్రతినిధి' },
  { id: 'sitting-representative', labelEn: 'Sitting MLA / MP / MLC', labelTe: 'సిట్టింగ్ ఎమ్మెల్యే / ఎంపీ / ఎమ్మెల్సీ' },
  { id: 'contesting-aspirant', labelEn: 'Contesting Candidate / Ticket Aspirant', labelTe: 'పోటీ అభ్యర్థి / టికెట్ ఆశావహుడు' },
  { id: 'campaign-manager', labelEn: 'Campaign Director / Chief of Staff', labelTe: 'ప్రచార నిర్వాహకుడు / చీఫ్ ఆఫ్ స్టాఫ్' },
  { id: 'other', labelEn: 'Other Institutional Enquiry', labelTe: 'ఇతర సంస్థాగత విచారణ' },
] as const;

export const ELECTION_TYPES = [
  { id: 'assembly', labelEn: 'Assembly (MLA) Election', labelTe: 'అసెంబ్లీ (ఎమ్మెల్యే) ఎన్నికలు' },
  { id: 'lok-sabha', labelEn: 'Parliamentary (MP / Lok Sabha) Election', labelTe: 'పార్లమెంట్ (ఎంపీ / లోక్‌సభ) ఎన్నికలు' },
  { id: 'local-body', labelEn: 'Local Body / Municipal / Panchayat Election', labelTe: 'స్థానిక సంస్థల / మున్సిపల్ / పంచాయతీ ఎన్నికలు' },
  { id: 'by-election', labelEn: 'By-Election / Rapid Assessment', labelTe: 'ఉప ఎన్నిక / తక్షణ మూల్యాంకనం' },
  { id: 'baseline', labelEn: 'Non-Election Baseline & Performance Audit', labelTe: 'ఎన్నికేతర బేస్‌లైన్ & పనితీరు ఆడిట్' },
] as const;

export const ENGAGEMENT_MODES = [
  { id: 'diagnostic', labelEn: '01 · Diagnostic (Rapid Single-Mandate Snapshot)', labelTe: '01 · డయాగ్నస్టిక్ (త్వరిత నియోజకవర్గ నివేదిక)' },
  { id: 'continuous', labelEn: '02 · Continuous (Recurring Tracking Cadence)', labelTe: '02 · కంటిన్యూయస్ (నిరంతర ట్రాకింగ్)' },
  { id: 'election-cycle', labelEn: '03 · Election Cycle (Baseline to Polling Day)', labelTe: '03 · ఎన్నికల చక్రం (బేస్‌లైన్ నుండి పోలింగ్ వరకు)' },
  { id: 'command-centre', labelEn: '04 · Command Centre (Daily War-Room Support)', labelTe: '04 · కమాండ్ సెంటర్ (రోజువారీ వార్-రూమ్ మద్దతు)' },
  { id: 'unsure', labelEn: 'Not sure yet — help us choose on the briefing call', labelTe: 'ఇంకా నిర్ధారించలేదు — బ్రీఫింగ్‌లో చర్చిద్దాం' },
] as const;
