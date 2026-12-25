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
    fellowship: string;
    careers: string;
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
    topBarTagline: 'RISE – Indian Political Research & Analysis · Research. Intelligence. Strategy. Execution.',
    nav: {
      home: 'Home',
      about: 'About Us',
      aboutUs: 'About RISE',
      founder: 'Founder',
      whyRise: 'Why Choose RISE',
      services: 'Our Services',
      process: 'Our Process',
      proof: 'Results',
      trackRecord: 'Track Record Achievements',
      caseStudies: 'Case Studies',
      verification: 'Public Record',
      insights: 'Insights',
      media: 'Media & Awards',
      team: 'Our Team',
      fellowship: 'Fellowship',
      careers: 'Careers',
      contact: 'Contact',
      requestBriefing: 'Contact Us',
      requestBriefingFull: 'Contact Us',
    },
    footer: {
      bio: 'RISE – Indian Political Research & Analysis. Research. Intelligence. Strategy. Execution. Turning Public Sentiment into Strategic Leadership.',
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
      requestBriefing: 'Contact Us',
      verificationNote: 'Figures reproduced from RISE dossier pending final client verification against official records prior to public release.',
    },
  },
  te: {
    topBarTagline: 'RISE – భారత రాజకీయ పరిశోధన & విశ్లేషణ · పరిశోధన. నిఘా. వ్యూహం. అమలు.',
    nav: {
      home: 'హోమ్',
      about: 'మా గురించి',
      aboutUs: 'RISE గురించి',
      founder: 'వ్యవస్థాపకులు',
      whyRise: 'RISE ఎందుకు?',
      services: 'మా సేవలు',
      process: 'మా విధానం',
      proof: 'ఫలితాలు',
      trackRecord: 'ట్రాక్ రికార్డ్ విజయాలు',
      caseStudies: 'కేస్ స్టడీస్',
      verification: 'ప్రజా రికార్డు',
      insights: 'పరిశోధనలు',
      media: 'మీడియా & పురస్కారాలు',
      team: 'మా బృందం',
      fellowship: 'ఫెలోషిప్',
      careers: 'ఉద్యోగాలు',
      contact: 'సంప్రదించండి',
      requestBriefing: 'సంప్రదించండి',
      requestBriefingFull: 'సంప్రదించండి',
    },
    footer: {
      bio: 'RISE – భారత రాజకీయ పరిశోధన & విశ్లేషణ. పరిశోధన. నిఘా. వ్యూహం. అమలు. ప్రజాభిప్రాయాన్ని వ్యూహాత్మక నాయకత్వంగా మార్చడం.',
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
      requestBriefing: 'సంప్రదించండి',
      verificationNote: 'ఈ గణాంకాలు RISE బ్రోచర్ నుండి తీసుకున్నవి; తుది ప్రచురణకు ముందు అధికారిక రికార్డులతో క్లయింట్ ధృవీకరణ అవసరం.',
    },
  },
};
