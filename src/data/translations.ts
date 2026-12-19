export type Lang = 'en' | 'te';

export interface Translations {
  topBarTagline: string;
  nav: {
    home: string;
    about: string;
    work: string;
    research: string;
    newsroom: string;
    media: string;
    contact: string;
    getInTouch: string;
    workItems: {
      research: { title: string; desc: string };
      consulting: { title: string; desc: string };
      management: { title: string; desc: string };
      initiatives: { title: string; desc: string };
    };
    mediaItems: {
      gallery: { title: string; desc: string };
      field: { title: string; desc: string };
      press: { title: string; desc: string };
    };
  };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    titleLine3Prefix: string;
    titleLine3Highlight: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
    locationBadge: string;
  };
  pillars: {
    headingLine1: string;
    headingLine2: string;
    research: { title: string; desc: string };
    consulting: { title: string; desc: string };
    management: { title: string; desc: string };
  };
  latest: {
    heading: string;
    viewAll: string;
  };
  publications: {
    heading: string;
    description: string;
    cta: string;
    chips: {
      reports: string;
      studies: string;
      briefings: string;
    };
    coverTitleLine1: string;
    coverTitleLine2: string;
    coverTitleLine3: string;
  };
  inTheField: {
    heading: string;
    viewAll: string;
  };
  newsroom: {
    heading: string;
    viewAll: string;
  };
  gallery: {
    heading: string;
    viewAll: string;
  };
  regions: {
    heading: string;
    description: string;
    cta: string;
    northAndhra: { name: string; desc: string };
    coastalAndhra: { name: string; desc: string };
    rayalaseema: { name: string; desc: string };
  };
  footer: {
    bio: string;
    quickLinks: string;
    contactUs: string;
    followUs: string;
    language: string;
    address: string;
    email: string;
    phone: string;
    links: {
      home: string;
      about: string;
      work: string;
      research: string;
      newsroom: string;
      media: string;
      getInvolved: string;
      contact: string;
    };
    copyright: string;
    privacy: string;
    terms: string;
    accessibility: string;
  };
  common: {
    readMore: string;
    close: string;
    backToHome: string;
    searchPlaceholder: string;
    all: string;
    submit: string;
    downloadPdf: string;
    keyHighlights: string;
    previous: string;
    next: string;
    regionFilter: string;
  };
}

export const translations: Record<Lang, Translations> = {
  en: {
    topBarTagline: 'A People-Centric Research & Public Engagement Organisation',
    nav: {
      home: 'Home',
      about: 'About',
      work: 'Work',
      research: 'Research',
      newsroom: 'Newsroom',
      media: 'Media',
      contact: 'Contact',
      getInTouch: 'Get in touch',
      workItems: {
        research: { title: 'Research', desc: 'Field studies, constituency insights & policy analysis' },
        consulting: { title: 'Consulting', desc: 'Strategic guidance & stakeholder outreach' },
        management: { title: 'Management', desc: 'Programme execution & impact tracking' },
        initiatives: { title: 'Field Initiatives', desc: 'Grassroots programmes across Andhra Pradesh' },
      },
      mediaItems: {
        gallery: { title: 'Photo Gallery', desc: 'Moments from communities across the state' },
        field: { title: 'In the Field', desc: 'Dialogues, outreach camps & civic action' },
        press: { title: 'Press & Coverage', desc: 'Media coverage, press notes & briefings' },
      },
    },
    hero: {
      eyebrow: 'RESEARCH / CONSULTING / MANAGEMENT',
      titleLine1: 'Ideas grounded',
      titleLine2: 'in people. Work',
      titleLine3Prefix: 'guided by ',
      titleLine3Highlight: 'evidence.',
      description:
        'RISE works at the intersection of research, policy, and grassroots engagement to generate insights, design solutions and support effective public action.',
      ctaPrimary: 'Explore our work',
      ctaSecondary: 'About RISE',
      locationBadge: 'Field engagement · Andhra Pradesh',
    },
    pillars: {
      headingLine1: 'What RISE',
      headingLine2: 'works on',
      research: {
        title: 'Research',
        desc: 'Field studies, policy analysis and evidence-based insights.',
      },
      consulting: {
        title: 'Consulting',
        desc: 'Strategic guidance, stakeholder outreach and programme design.',
      },
      management: {
        title: 'Management',
        desc: 'Programme execution, coordination and impact tracking.',
      },
    },
    latest: {
      heading: 'Latest from RISE',
      viewAll: 'View all updates',
    },
    publications: {
      heading: 'Research & publications',
      description: 'Explore published studies, field research and methodology from RISE.',
      cta: 'Browse publications',
      chips: {
        reports: 'Reports',
        studies: 'Studies',
        briefings: 'Briefings',
      },
      coverTitleLine1: 'RISE',
      coverTitleLine2: 'Research',
      coverTitleLine3: 'Report',
    },
    inTheField: {
      heading: 'In the field',
      viewAll: 'View all activities',
    },
    newsroom: {
      heading: 'Newsroom',
      viewAll: 'View all news',
    },
    gallery: {
      heading: 'Photo gallery',
      viewAll: 'View gallery',
    },
    regions: {
      heading: 'Where we work',
      description: 'On-the-ground engagement across key regions of Andhra Pradesh.',
      cta: 'View regional activities',
      northAndhra: {
        name: 'North Andhra',
        desc: 'Community engagement & field studies',
      },
      coastalAndhra: {
        name: 'Coastal Andhra',
        desc: 'Local initiatives & stakeholder dialogue',
      },
      rayalaseema: {
        name: 'Rayalaseema',
        desc: 'Development & outreach programmes',
      },
    },
    footer: {
      bio: 'RISE is a research, consulting and management organisation focused on people, evidence and effective public action.',
      quickLinks: 'Quick Links',
      contactUs: 'Contact Us',
      followUs: 'Follow Us',
      language: 'Language',
      address: 'Andhra Pradesh, India',
      email: 'info@rise.org',
      phone: '+91 00000 00000',
      links: {
        home: 'Home',
        about: 'About',
        work: 'Work',
        research: 'Research',
        newsroom: 'Newsroom',
        media: 'Media',
        getInvolved: 'Get Involved',
        contact: 'Contact',
      },
      copyright: '© 2026 RISE. All rights reserved.',
      privacy: 'Privacy Policy',
      terms: 'Terms of Use',
      accessibility: 'Accessibility',
    },
    common: {
      readMore: 'Read details',
      close: 'Close',
      backToHome: 'Back to Home',
      searchPlaceholder: 'Search reports, topics, or regions…',
      all: 'All',
      submit: 'Send message',
      downloadPdf: 'Preview Summary',
      keyHighlights: 'Key Highlights',
      previous: 'Previous',
      next: 'Next',
      regionFilter: 'Filter by region',
    },
  },
  te: {
    topBarTagline: 'ప్రజా కేంద్రిత పరిశోధన & ప్రజా భాగస్వామ్య సంస్థ',
    nav: {
      home: 'హోమ్',
      about: 'మా గురించి',
      work: 'మా పని',
      research: 'పరిశోధన',
      newsroom: 'న్యూస్‌రూమ్',
      media: 'మీడియా',
      contact: 'సంప్రదించండి',
      getInTouch: 'సంప్రదించండి',
      workItems: {
        research: { title: 'పరిశోధన', desc: 'క్షేత్రస్థాయి అధ్యయనాలు & విధాన విశ్లేషణ' },
        consulting: { title: 'కన్సల్టింగ్', desc: 'వ్యూహాత్మక మార్గదర్శకత్వం & సమన్వయం' },
        management: { title: 'నిర్వహణ', desc: 'కార్యక్రమాల అమలు & ప్రభావ పర్యవేక్షణ' },
        initiatives: { title: 'క్షేత్రస్థాయి కార్యక్రమాలు', desc: 'ఆంధ్రప్రదేశ్ వ్యాప్తంగా ప్రజా కార్యక్రమాలు' },
      },
      mediaItems: {
        gallery: { title: 'ఫోటో గ్యాలరీ', desc: 'రాష్ట్రవ్యాప్తంగా క్షేత్రస్థాయి దృశ్యాలు' },
        field: { title: 'క్షేత్రస్థాయిలో', desc: 'ప్రజా సంభాషణలు, వైద్య శిబిరాలు & సేవలు' },
        press: { title: 'పత్రికా సమాచారం', desc: 'మీడియా కథనాలు & పత్రికా ప్రకటనలు' },
      },
    },
    hero: {
      eyebrow: 'పరిశోధన / కన్సల్టింగ్ / నిర్వహణ',
      titleLine1: 'ప్రజల్లో పుట్టిన',
      titleLine2: 'ఆలోచనలు. ఆధారాలతో',
      titleLine3Prefix: 'నడిచే ',
      titleLine3Highlight: 'పని.',
      description:
        'పరిశోధన, విధాన రూపకల్పన మరియు క్షేత్రస్థాయి ప్రజా భాగస్వామ్య సమన్వయంతో సమర్థవంతమైన ప్రజా చర్యలకు RISE తోడ్పడుతుంది.',
      ctaPrimary: 'మా పనిని చూడండి',
      ctaSecondary: 'RISE గురించి',
      locationBadge: 'క్షేత్రస్థాయి పని · ఆంధ్రప్రదేశ్',
    },
    pillars: {
      headingLine1: 'RISE పనిచేసే',
      headingLine2: 'రంగాలు',
      research: {
        title: 'పరిశోధన',
        desc: 'క్షేత్రస్థాయి అధ్యయనాలు, విధాన విశ్లేషణ మరియు ఆధారిత అంతర్దృష్టులు.',
      },
      consulting: {
        title: 'కన్సల్టింగ్',
        desc: 'వ్యూహాత్మక మార్గదర్శకత్వం, భాగస్వాముల సంప్రదింపులు మరియు కార్యక్రమ రూపకల్పన.',
      },
      management: {
        title: 'నిర్వహణ',
        desc: 'కార్యక్రమాల అమలు, సమన్వయం మరియు ప్రభావ పర్యవేక్షణ.',
      },
    },
    latest: {
      heading: 'RISE నుండి తాజా విశేషాలు',
      viewAll: 'అన్ని అప్‌డేట్‌లు చూడండి',
    },
    publications: {
      heading: 'పరిశోధన & ప్రచురణలు',
      description: 'RISE ప్రచురించిన అధ్యయనాలు, క్షేత్ర పరిశోధనలు మరియు పద్ధతులను అన్వేషించండి.',
      cta: 'ప్రచురణలు చూడండి',
      chips: {
        reports: 'నివేదికలు',
        studies: 'అధ్యయనాలు',
        briefings: 'సంక్షిప్తాలు',
      },
      coverTitleLine1: 'RISE',
      coverTitleLine2: 'Research',
      coverTitleLine3: 'Report',
    },
    inTheField: {
      heading: 'క్షేత్రస్థాయిలో',
      viewAll: 'అన్ని కార్యక్రమాలు చూడండి',
    },
    newsroom: {
      heading: 'న్యూస్‌రూమ్',
      viewAll: 'అన్ని వార్తలు చూడండి',
    },
    gallery: {
      heading: 'ఫోటో గ్యాలరీ',
      viewAll: 'గ్యాలరీ చూడండి',
    },
    regions: {
      heading: 'మేము పనిచేసే ప్రాంతాలు',
      description: 'ఆంధ్రప్రదేశ్‌లోని ప్రధాన ప్రాంతాలలో క్షేత్రస్థాయి భాగస్వామ్యం.',
      cta: 'ప్రాంతీయ కార్యక్రమాలు చూడండి',
      northAndhra: {
        name: 'ఉత్తరాంధ్ర',
        desc: 'ప్రజా భాగస్వామ్యం & క్షేత్రస్థాయి అధ్యయనాలు',
      },
      coastalAndhra: {
        name: 'కోస్తాంధ్ర',
        desc: 'స్థానిక కార్యక్రమాలు & భాగస్వాముల సంభాషణ',
      },
      rayalaseema: {
        name: 'రాయలసీమ',
        desc: 'అభివృద్ధి & ప్రజా సంప్రదింపు కార్యక్రమాలు',
      },
    },
    footer: {
      bio: 'ప్రజలు, ఆధారాలు మరియు సమర్థవంతమైన ప్రజా చర్యలపై దృష్టి సారించే పరిశోధన, కన్సల్టింగ్ మరియు నిర్వహణ సంస్థ RISE.',
      quickLinks: 'త్వరిత లింకులు',
      contactUs: 'సంప్రదించండి',
      followUs: 'మమ్మల్ని అనుసరించండి',
      language: 'భాష',
      address: 'ఆంధ్రప్రదేశ్, భారతదేశం',
      email: 'info@rise.org',
      phone: '+91 00000 00000',
      links: {
        home: 'హోమ్',
        about: 'మా గురించి',
        work: 'మా పని',
        research: 'పరిశోధన',
        newsroom: 'న్యూస్‌రూమ్',
        media: 'మీడియా',
        getInvolved: 'భాగస్వాములు అవ్వండి',
        contact: 'సంప్రదించండి',
      },
      copyright: '© 2026 RISE. సర్వ హక్కులు ప్రత్యేకించబడినవి.',
      privacy: 'గోప్యతా విధానం',
      terms: 'వినియోగ నిబంధనలు',
      accessibility: 'యాక్సెసిబిలిటీ',
    },
    common: {
      readMore: 'వివరాలు చదవండి',
      close: 'మూసివేయండి',
      backToHome: 'హోమ్‌కి తిరిగి వెళ్లండి',
      searchPlaceholder: 'నివేదికలు, అంశాలు లేదా ప్రాంతాలను వెతకండి…',
      all: 'అన్నీ',
      submit: 'సందేశం పంపండి',
      downloadPdf: 'సారాంశం చూడండి',
      keyHighlights: 'ముఖ్య అంశాలు',
      previous: 'మునుపటిది',
      next: 'తదుపరిది',
      regionFilter: 'ప్రాంతం వారీగా వడపోత',
    },
  },
};
