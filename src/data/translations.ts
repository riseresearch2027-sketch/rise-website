export type Lang = 'en' | 'te';

export interface Translations {
  topBarTagline: string;
  nav: {
    home: string;
    about: string;
    aboutUs: string;
    founder: string;
    whyRise: string;
    services: string;
    process: string;
    proof: string;
    trackRecord: string;
    caseStudies: string;
    verification: string;
    insights: string;
    media: string;
    team: string;
    contact: string;
    requestBriefing: string;
    requestBriefingFull: string;
  };
  footer: {
    bio: string;
    quickLinks: string;
    advisory: string;
    contactUs: string;
    connect: string;
    language: string;
    faq: string;
    privacy: string;
    disclaimerLabel: string;
    accessibility: string;
  };
  common: {
    readMore: string;
    close: string;
    backToHome: string;
    requestBriefing: string;
    verificationNote: string;
  };
}

export const translations: Record<Lang, Translations> = {
  en: {
    topBarTagline: 'Independent, Non-Partisan Political Intelligence & Strategic Advisory',
    nav: {
      home: 'Home',
      about: 'About',
      aboutUs: 'About RISE',
      founder: 'Founder',
      whyRise: 'Why Choose RISE',
      services: 'Services',
      process: 'Our Process',
      proof: 'Results',
      trackRecord: 'Track Record',
      caseStudies: 'Case Studies',
      verification: 'Public Record & Impact',
      insights: 'Insights',
      media: 'Media & Awards',
      team: 'Team',
      contact: 'Contact',
      requestBriefing: 'Request Briefing',
      requestBriefingFull: 'Request Confidential Strategic Briefing',
    },
    footer: {
      bio: 'RISE (Research | Consulting | Management) is a research-led political intelligence and strategic advisory firm serving leaders, candidates, and political organisations.',
      quickLinks: 'Firm',
      advisory: 'Advisory',
      contactUs: 'Confidential Desk',
      connect: 'Official Profiles',
      language: 'Language',
      faq: 'FAQs',
      privacy: 'Privacy Policy',
      disclaimerLabel: 'Disclaimer',
      accessibility: 'Accessibility',
    },
    common: {
      readMore: 'Explore details',
      close: 'Close',
      backToHome: 'Back to Home',
      requestBriefing: 'Request Confidential Strategic Briefing',
      verificationNote: 'Figures reproduced from RISE dossier pending final client verification against official records prior to public release.',
    },
  },
  te: {
    topBarTagline: 'స్వతంత్ర, పక్షపాతరహిత రాజకీయ నిఘా & వ్యూహాత్మక సలహా సంస్థ',
    nav: {
      home: 'హోమ్',
      about: 'మా గురించి',
      aboutUs: 'RISE గురించి',
      founder: 'వ్యవస్థాపకులు',
      whyRise: 'RISE ఎందుకు?',
      services: 'సేవలు',
      process: 'మా విధానం',
      proof: 'ఫలితాలు',
      trackRecord: 'ట్రాక్ రికార్డ్',
      caseStudies: 'కేస్ స్టడీస్',
      verification: 'ప్రజా రికార్డు & ప్రభావం',
      insights: 'పరిశోధనలు',
      media: 'మీడియా & పురస్కారాలు',
      team: 'బృందం',
      contact: 'సంప్రదించండి',
      requestBriefing: 'బ్రీఫింగ్ కోరండి',
      requestBriefingFull: 'గోప్యమైన వ్యూహాత్మక బ్రీఫింగ్ కోరండి',
    },
    footer: {
      bio: 'RISE (పరిశోధన | కన్సల్టింగ్ | నిర్వహణ) రాజకీయ నాయకులు, అభ్యర్థులు మరియు సంస్థల కోసం పనిచేసే పరిశోధన ఆధారిత వ్యూహాత్మక సలహా సంస్థ.',
      quickLinks: 'సంస్థ',
      advisory: 'సలహా సేవలు',
      contactUs: 'గోప్య సంప్రదింపులు',
      connect: 'అధికారిక ఖాతాలు',
      language: 'భాష',
      faq: 'ప్రశ్నలు',
      privacy: 'గోప్యతా విధానం',
      disclaimerLabel: 'డిస్‌క్లెయిమర్',
      accessibility: 'యాక్సెసిబిలిటీ',
    },
    common: {
      readMore: 'వివరాలు చూడండి',
      close: 'మూసివేయండి',
      backToHome: 'హోమ్‌కి తిరిగి వెళ్లండి',
      requestBriefing: 'గోప్యమైన వ్యూహాత్మక బ్రీఫింగ్ కోరండి',
      verificationNote: 'ఈ గణాంకాలు RISE బ్రోచర్ నుండి తీసుకున్నవి; తుది ప్రచురణకు ముందు అధికారిక రికార్డులతో క్లయింట్ ధృవీకరణ అవసరం.',
    },
  },
};
