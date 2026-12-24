/**
 * Page titles and descriptions shown on Google and in shared links.
 * Used twice: in the browser when a visitor changes page (components/PageSeo.tsx)
 * and at build time, when each page gets its own HTML file (vite.config.ts).
 *
 * Keep unconfirmed performance figures out of this file.
 */
export type SeoLang = 'en' | 'te';

interface SeoText {
  title: string;
  description: string;
}

export const PAGE_SEO: Record<string, Record<SeoLang, SeoText> & { noindex?: boolean }> = {
  '': {
    en: {
      title: 'Political Consultant for MLA & MP Aspirants in AP, TS | RISE',
      description:
        'RISE helps aspiring MLAs and MPs in Andhra Pradesh and Telangana plan their campaigns with constituency research, surveys and election strategy.',
    },
    te: {
      title: 'ఎమ్మెల్యే, ఎంపీ అభ్యర్థులకు రాజకీయ సలహా సంస్థ | RISE',
      description:
        'ఆంధ్రప్రదేశ్, తెలంగాణలో ఎమ్మెల్యే, ఎంపీ ఆశావహులకు నియోజకవర్గ పరిశోధన, సర్వేలు మరియు ఎన్నికల వ్యూహంతో RISE సహాయం చేస్తుంది.',
    },
  },
  about: {
    en: {
      title: 'About RISE & Dr. Praveen Pullata, Political Strategist',
      description:
        'Meet RISE, a non-partisan political research and strategy firm based in Vijayawada, and its founder Dr. Praveen Pullata. See how we work with candidates.',
    },
    te: {
      title: 'RISE & డా. ప్రవీణ్ పుల్లట గురించి | రాజకీయ వ్యూహకర్త',
      description:
        'విజయవాడ కేంద్రంగా పనిచేసే పక్షపాతరహిత రాజకీయ పరిశోధన, వ్యూహ సంస్థ RISE మరియు వ్యవస్థాపకులు డా. ప్రవీణ్ పుల్లట గురించి తెలుసుకోండి.',
    },
  },
  services: {
    en: {
      title: 'Election Campaign Strategy, Surveys & War Room | RISE',
      description:
        'Constituency profiling, voter surveys, leadership audits, campaign messaging and war-room support for MLA and MP candidates in the Telugu states.',
    },
    te: {
      title: 'ఎన్నికల వ్యూహం, సర్వేలు & వార్ రూమ్ సేవలు | RISE',
      description:
        'తెలుగు రాష్ట్రాల ఎమ్మెల్యే, ఎంపీ అభ్యర్థులకు నియోజకవర్గ ప్రొఫైలింగ్, ఓటర్ సర్వేలు, నాయకత్వ ఆడిట్‌లు, ప్రచార సందేశాలు మరియు వార్ రూమ్ మద్దతు.',
    },
  },
  'track-record': {
    en: {
      title: 'Election Case Studies & Constituency Work | RISE',
      description:
        'Read RISE case studies on elections and constituencies in Andhra Pradesh, Telangana and other states, and see how research shapes campaign decisions.',
    },
    te: {
      title: 'ఎన్నికల కేస్ స్టడీస్ & నియోజకవర్గ పని | RISE',
      description:
        'ఆంధ్రప్రదేశ్, తెలంగాణ మరియు ఇతర రాష్ట్రాల ఎన్నికలు, నియోజకవర్గాలపై RISE కేస్ స్టడీస్ చదవండి. పరిశోధన ప్రచార నిర్ణయాలను ఎలా మలుస్తుందో చూడండి.',
    },
  },
  verification: {
    en: {
      title: 'Public Record & Community Work in Srikakulam | RISE',
      description:
        'Company registrations, official election data sources, community programmes in Srikakulam and press coverage, gathered so you can check RISE for yourself.',
    },
    te: {
      title: 'ప్రజా రికార్డు & శ్రీకాకుళం సేవా కార్యక్రమాలు | RISE',
      description:
        'RISE సంస్థ నమోదులు, అధికారిక ఎన్నికల గణాంకాల మూలాలు, శ్రీకాకుళం ప్రజా కార్యక్రమాలు మరియు మీడియా కథనాలు ఒకే చోట.',
    },
  },
  media: {
    en: {
      title: 'Dr. Praveen Pullata in the News: Press & Awards | RISE',
      description:
        'Press articles, award ceremony photos and published statements featuring Dr. Praveen Pullata and RISE on elections and politics in the Telugu states.',
    },
    te: {
      title: 'వార్తల్లో డా. ప్రవీణ్ పుల్లట: మీడియా & పురస్కారాలు | RISE',
      description:
        'తెలుగు రాష్ట్రాల ఎన్నికలు, రాజకీయాలపై డా. ప్రవీణ్ పుల్లట మరియు RISE మీడియా కథనాలు, పురస్కార వేడుకల ఫోటోలు మరియు ప్రకటనలు.',
    },
  },
  team: {
    en: {
      title: 'Our Team: Political Consultants & Strategists | RISE',
      description: 'Meet the people behind RISE political research, constituency mapping and campaign strategy, led by founder Dr. Praveen Pullata.',
    },
    te: {
      title: 'మా బృందం: రాజకీయ సలహాదారులు & వ్యూహకర్తలు | RISE',
      description: 'డా. ప్రవీణ్ పుల్లట నాయకత్వంలో RISE రాజకీయ పరిశోధన, నియోజకవర్గ మ్యాపింగ్ మరియు ప్రచార వ్యూహ బృందాన్ని కలవండి.',
    },
  },
  fellowship: {
    en: {
      title: 'RISE Fellowship: Register for Political Research | RISE',
      description: 'Register for the RISE Fellowship if you want to learn political research, surveys and campaign strategy with a team based in Vijayawada.',
    },
    te: {
      title: 'RISE ఫెలోషిప్: రాజకీయ పరిశోధన కోసం నమోదు | RISE',
      description: 'రాజకీయ పరిశోధన, సర్వేలు మరియు ప్రచార వ్యూహం నేర్చుకోవాలనుకుంటున్నారా? RISE ఫెలోషిప్ కోసం నమోదు చేసుకోండి.',
    },
  },
  careers: {
    en: {
      title: 'Careers in Political Consulting & Research | RISE',
      description: 'Build with RISE. Send your details to work in political research, field surveys, data analysis or campaign strategy in the Telugu states.',
    },
    te: {
      title: 'రాజకీయ సలహా & పరిశోధన రంగంలో ఉద్యోగాలు | RISE',
      description: 'RISEతో ఎదగండి. రాజకీయ పరిశోధన, క్షేత్ర సర్వేలు, డేటా విశ్లేషణ లేదా ప్రచార వ్యూహంలో పనిచేయడానికి మీ వివరాలు పంపండి.',
    },
  },
  contact: {
    en: {
      title: 'Contact RISE | Political Consultants in Vijayawada',
      description:
        'Planning to contest as an MLA or MP? Talk to RISE in private about surveys, constituency research and campaign support. Call, WhatsApp or send an enquiry.',
    },
    te: {
      title: 'సంప్రదించండి | విజయవాడ రాజకీయ సలహా సంస్థ RISE',
      description:
        'ఎమ్మెల్యే లేదా ఎంపీగా పోటీ చేయాలనుకుంటున్నారా? సర్వేలు, నియోజకవర్గ పరిశోధన, ప్రచార మద్దతుపై RISEతో గోప్యంగా మాట్లాడండి.',
    },
  },
  faq: {
    en: {
      title: 'Political Consulting FAQs for Candidates | RISE',
      description:
        'Answers for candidates and parties on how RISE works, which states it covers, how engagements are set up and how your information is kept confidential.',
    },
    te: {
      title: 'అభ్యర్థుల తరచు ప్రశ్నలు: రాజకీయ సలహా సేవలు | RISE',
      description:
        'RISE ఎలా పనిచేస్తుంది, ఏ రాష్ట్రాల్లో సేవలందిస్తుంది, మీ సమాచారం ఎలా గోప్యంగా ఉంటుంది అనే ప్రశ్నలకు సమాధానాలు.',
    },
  },
  privacy: {
    en: {
      title: 'Privacy Policy | RISE Political Consulting',
      description: 'How RISE collects, uses and protects the details you share when you send an enquiry or request a briefing.',
    },
    te: {
      title: 'గోప్యతా విధానం | RISE',
      description: 'మీరు విచారణ లేదా బ్రీఫింగ్ కోసం పంపే వివరాలను RISE ఎలా సేకరిస్తుంది, వాడుతుంది మరియు రక్షిస్తుంది.',
    },
  },
  disclaimer: {
    en: {
      title: 'Non-Partisan Disclaimer | RISE Political Consulting',
      description: 'RISE is an independent, non-partisan advisory firm. Read our notes on election statistics, research and sample dashboards.',
    },
    te: {
      title: 'డిస్‌క్లెయిమర్ | RISE',
      description: 'RISE స్వతంత్ర, పక్షపాతరహిత సలహా సంస్థ. ఎన్నికల గణాంకాలు, పరిశోధన మరియు నమూనా డ్యాష్‌బోర్డ్‌లపై గమనికలు.',
    },
  },
  terms: {
    en: {
      title: 'Terms of Use | RISE Political Consulting',
      description: 'The terms that apply when you use the RISE website and its published political research material.',
    },
    te: {
      title: 'వినియోగ నిబంధనలు | RISE',
      description: 'RISE వెబ్‌సైట్ మరియు ప్రచురిత రాజకీయ పరిశోధన సమాచార వినియోగ నిబంధనలు.',
    },
  },
  accessibility: {
    en: {
      title: 'Accessibility Statement | RISE Political Consulting',
      description: 'Text size, high contrast, keyboard navigation and English or Telugu reading options on the RISE website.',
    },
    te: {
      title: 'యాక్సెసిబిలిటీ ప్రకటన | RISE',
      description: 'RISE వెబ్‌సైట్‌లో అక్షరాల పరిమాణం, హై కాంట్రాస్ట్, కీబోర్డ్ నావిగేషన్ మరియు ఇంగ్లీష్, తెలుగు సౌకర్యాలు.',
    },
  },
};

/** Finds the text for an address such as /te/services. Unknown addresses use the home page's. */
export function seoForPath(pathname: string) {
  const [first, ...rest] = pathname.split('/').filter(Boolean);
  const lang: SeoLang = first === 'te' ? 'te' : 'en';
  const requested = rest.join('/');
  const slug = requested in PAGE_SEO ? requested : '';
  return {
    ...PAGE_SEO[slug][lang],
    lang,
    noindex: PAGE_SEO[slug].noindex ?? false,
    path: `/${lang}${slug && `/${slug}`}`,
  };
}
