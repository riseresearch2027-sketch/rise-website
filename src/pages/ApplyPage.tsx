import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowDown,
  ArrowRight,
  BarChart3,
  Briefcase,
  CheckCircle2,
  ClipboardList,
  Compass,
  GraduationCap,
  Mail,
  Map as MapIcon,
  MessageSquareText,
  Phone,
  Radio,
  Send,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
} from 'lucide-react';
import { WhatsAppIcon } from '../components/BrandIcons';
import { SITE_CONFIG } from '../config/siteFlags';
import { pick, type BiText } from '../data/blueprintData';
import { useLanguage } from '../context/LanguageContext';

export type ApplyKind = 'fellowship' | 'careers';

type FieldName =
  | 'fullName'
  | 'phone'
  | 'email'
  | 'location'
  | 'background'
  | 'interest'
  | 'link'
  | 'message';

interface Field {
  name: FieldName;
  label: BiText;
  type?: 'text' | 'tel' | 'email' | 'url';
  autoComplete?: string;
  optional?: boolean;
}

interface PillarCard {
  icon: React.ComponentType<{ className?: string }>;
  title: BiText;
  desc: BiText;
}

interface TrackItem {
  value: string;
  label: BiText;
  desc: BiText;
  image: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface StepItem {
  code: string;
  title: BiText;
  desc: BiText;
}

interface PageContent {
  eyebrow: BiText;
  title: BiText;
  highlight: BiText;
  description: BiText;
  breadcrumb: BiText;
  heroImage: string;
  heroCaption: BiText;
  heroTag: BiText;
  primaryCta: BiText;
  secondaryCta: BiText;
  overviewEyebrow: BiText;
  overviewTitle: BiText;
  overviewBody: BiText[];
  pillars: PillarCard[];
  tracksEyebrow: BiText;
  tracksTitle: BiText;
  tracksIntro: BiText;
  whoEyebrow: BiText;
  whoTitle: BiText;
  whoIntro: BiText;
  whoPoints: BiText[];
  processEyebrow: BiText;
  processTitle: BiText;
  steps: StepItem[];
  formTitle: BiText;
  formSubtitle: BiText;
  background: Field;
  interestLabel: BiText;
  link: Field;
  messageLabel: BiText;
  submit: BiText;
  success: BiText;
  sideTitle: BiText;
  sideNote: BiText;
}

/** Shared track list whose English value matches what /api/apply expects. */
const TRACKS: TrackItem[] = [
  {
    value: 'Political research and analysis',
    label: { en: 'Political research and analysis', te: 'రాజకీయ పరిశోధన & విశ్లేషణ' },
    desc: {
      en: 'Constituency history, local issues, leadership reviews, and clear briefing notes.',
      te: 'నియోజకవర్గ చరిత్ర, స్థానిక సమస్యలు, నాయకత్వ సమీక్షలు & స్పష్టమైన బ్రీఫింగ్ నోట్స్.',
    },
    image: '/images/services/opposition-intel.webp',
    icon: Compass,
  },
  {
    value: 'Field surveys',
    label: { en: 'Field surveys', te: 'క్షేత్రస్థాయి సర్వేలు' },
    desc: {
      en: 'Ground opinion surveys, voter conversations, field checks, and quality monitoring.',
      te: 'క్షేత్రస్థాయి అభిప్రాయ సేకరణ, ఓటర్ల సంభాషణలు, ఫీల్డ్ తనిఖీలు & నాణ్యత పర్యవేక్షణ.',
    },
    image: '/images/services/public-opinion.webp',
    icon: ClipboardList,
  },
  {
    value: 'Data and GIS mapping',
    label: { en: 'Data and GIS mapping', te: 'డేటా & GIS మ్యాపింగ్' },
    desc: {
      en: 'Booth-level trends, past voting patterns, turnout tables, and visual constituency maps.',
      te: 'బూత్ స్థాయి ధోరణులు, గత ఓటింగ్ సరళి, పోలింగ్ పట్టికలు & నియోజకవర్గ మ్యాప్స్.',
    },
    image: '/images/services/constituency-gis.webp',
    icon: MapIcon,
  },
  {
    value: 'Campaign strategy and war room',
    label: { en: 'Campaign strategy and war room', te: 'ప్రచార వ్యూహం & వార్ రూమ్' },
    desc: {
      en: 'Mandal planning, daily coordination, field reporting, and rapid campaign tracking.',
      te: 'మండల స్థాయి ప్రణాళిక, రోజువారీ సమన్వయం, క్షేత్ర నివేదికలు & ప్రచార పర్యవేక్షణ.',
    },
    image: '/images/services/war-room.webp',
    icon: Radio,
  },
  {
    value: 'Communications and digital media',
    label: { en: 'Communications and digital media', te: 'కమ్యూనికేషన్ & డిజిటల్ మీడియా' },
    desc: {
      en: 'Issue-led messaging, public listening, content planning, and social channel support.',
      te: 'సమస్యల ఆధారిత సందేశాలు, ప్రజాభిప్రాయ పరిశీలన, కంటెంట్ ప్లానింగ్ & డిజిటల్ మద్దతు.',
    },
    image: '/images/services/strategic-comms.webp',
    icon: MessageSquareText,
  },
  {
    value: 'Other',
    label: { en: 'Other', te: 'ఇతర' },
    desc: {
      en: 'Operations, administration, reporting support, or another strength you bring to RISE.',
      te: 'ఆపరేషన్స్, నిర్వహణ, రిపోర్టింగ్ సహకారం లేదా మీరు RISEకు అందించగల ఇతర నైపుణ్యాలు.',
    },
    image: '/images/services/leadership-audit.webp',
    icon: BarChart3,
  },
];

const WORK_AREAS: BiText[] = TRACKS.map((t) => ({ en: t.value, te: t.label.te }));

const CONTENT: Record<ApplyKind, PageContent> = {
  fellowship: {
    eyebrow: { en: 'RISE Fellowship', te: 'RISE ఫెలోషిప్' },
    title: { en: 'Learn Politics', te: 'రాజకీయ పరిశోధనను' },
    highlight: { en: 'From the Ground Up.', te: 'క్షేత్రస్థాయి నుండి నేర్చుకోండి.' },
    description: {
      en: 'A hands-on learning program for curious minds who want real exposure to political research, ground surveys, constituency data, and campaign planning across South India and beyond.',
      te: 'రాజకీయ పరిశోధన, క్షేత్రస్థాయి సర్వేలు, నియోజకవర్గ డేటా మరియు ప్రచార ప్రణాళికపై ప్రత్యక్ష అవగాహన కోరుకునే ఆసక్తిగల యువత కోసం రూపొందించిన ఫెలోషిప్ కార్యక్రమం.',
    },
    breadcrumb: { en: 'Fellowship', te: 'ఫెలోషిప్' },
    heroImage: '/images/services/public-opinion.webp',
    heroCaption: {
      en: 'Fieldwork · Research · Strategy',
      te: 'క్షేత్రస్థాయి పని · పరిశోధన · వ్యూహం',
    },
    heroTag: { en: 'Open Registration', te: 'నమోదు అందుబాటులో ఉంది' },
    primaryCta: { en: 'Register for Fellowship', te: 'ఫెలోషిప్‌కు నమోదు చేయండి' },
    secondaryCta: { en: 'Explore Tracks', te: 'విభాగాలు చూడండి' },
    overviewEyebrow: { en: 'Program Overview', te: 'కార్యక్రమ పరిచయం' },
    overviewTitle: {
      en: 'Where classroom curiosity meets real constituency work',
      te: 'విషయ అవగాహనతో పాటు నిజమైన నియోజకవర్గ పని అనుభవం',
    },
    overviewBody: [
      {
        en: 'RISE works with political leaders, parties, and public campaigns to turn people’s real concerns into clear research and organised plans. The RISE Fellowship opens a practical doorway into this world.',
        te: 'ప్రజల వాస్తవ సమస్యలను స్పష్టమైన పరిశోధనగా మరియు క్రమబద్ధమైన ప్రణాళికగా మార్చడంలో RISE రాజకీయ నాయకులు మరియు పార్టీలతో కలిసి పనిచేస్తుంది. ఈ రంగంలోకి ప్రవేశించాలనుకునే వారికి RISE ఫెలోషిప్ ఆచరణాత్మక అవకాశం కల్పిస్తుంది.',
      },
      {
        en: 'Instead of watching from a distance, fellows contribute to structured studies, field discussions, booth-level data sheets, and campaign notes alongside experienced researchers and coordinators.',
        te: 'కేవలం సిద్ధాంతాలను చదవడమే కాకుండా, అనుభవజ్ఞులైన పరిశోధకులు మరియు సమన్వయకర్తలతో కలిసి అధ్యయనాలు, క్షేత్రస్థాయి చర్చలు, బూత్ డేటా విశ్లేషణ మరియు ప్రచార నోట్స్‌పై ప్రత్యక్షంగా పనిచేయవచ్చు.',
      },
    ],
    pillars: [
      {
        icon: Compass,
        title: { en: 'Ground-Level Exposure', te: 'క్షేత్రస్థాయి అనుభవం' },
        desc: {
          en: 'Understand how real voters think at village, mandal, and constituency levels.',
          te: 'గ్రామం, మండలం మరియు నియోజకవర్గ స్థాయిలో ఓటర్ల ఆలోచనలను ప్రత్యక్షంగా తెలుసుకోండి.',
        },
      },
      {
        icon: GraduationCap,
        title: { en: 'Guided Mentorship', te: 'అనుభవజ్ఞుల మార్గదర్శకత్వం' },
        desc: {
          en: 'Work closely with RISE researchers, analysts, and senior campaign planners.',
          te: 'RISE పరిశోధకులు, విశ్లేషకులు మరియు సీనియర్ ప్రచార నిపుణుల మార్గదర్శకత్వంలో పనిచేయండి.',
        },
      },
      {
        icon: Target,
        title: { en: 'Structured Work Tracks', te: 'స్పష్టమైన పని విభాగాలు' },
        desc: {
          en: 'Choose a focus area that matches your strengths—research, surveys, data, or comms.',
          te: 'మీ నైపుణ్యాలకు తగ్గట్టుగా పరిశోధన, సర్వేలు, డేటా లేదా కమ్యూనికేషన్స్ ఎంచుకోండి.',
        },
      },
      {
        icon: Sparkles,
        title: { en: 'Multi-State Perspective', te: 'బహుళ-రాష్ట్ర దృక్కోణం' },
        desc: {
          en: 'See how political issues and voter priorities differ across Telugu and Indian states.',
          te: 'తెలుగు రాష్ట్రాలతో పాటు ఇతర రాష్ట్రాల్లో ప్రజా సమస్యలు ఎలా మారుతాయో గమనించండి.',
        },
      },
    ],
    tracksEyebrow: { en: 'Focus Areas', te: 'ఆసక్తి విభాగాలు' },
    tracksTitle: {
      en: 'Pick the track where you want to learn and contribute',
      te: 'మీరు నేర్చుకుని సహకరించాలనుకునే విభాగాన్ని ఎంచుకోండి',
    },
    tracksIntro: {
      en: 'Select any card below to pre-fill your area of interest in the registration form.',
      te: 'కింది ఏదైనా కార్డును ఎంచుకుంటే నమోదు ఫారమ్‌లో ఆ విభాగం స్వయంచాలకంగా ఎంపికవుతుంది.',
    },
    whoEyebrow: { en: 'Who Should Apply', te: 'ఎవరు దరఖాస్తు చేసుకోవచ్చు' },
    whoTitle: {
      en: 'Built for students, graduates, and early-career thinkers',
      te: 'విద్యార్థులు, గ్రాడ్యుయేట్లు మరియు ప్రారంభ దశ ఆలోచనాపరులకు',
    },
    whoIntro: {
      en: 'You do not need a political background to begin. What matters most is sincerity, curiosity, and readiness to learn directly from people.',
      te: 'ప్రారంభించడానికి రాజకీయ నేపథ్యం అవసరం లేదు. నిజాయితీ, ఆసక్తి మరియు ప్రజల నుండి నేరుగా నేర్చుకునే తత్వం ఉంటే చాలు.',
    },
    whoPoints: [
      {
        en: 'Final-year students, graduates, and postgraduates from any discipline',
        te: 'ఏ విభాగానికైనా చెందిన చివరి సంవత్సర విద్యార్థులు, గ్రాడ్యుయేట్లు & పోస్ట్‌గ్రాడ్యుయేట్లు',
      },
      {
        en: 'Genuine interest in public issues, elections, governance, or research',
        te: 'ప్రజా సమస్యలు, ఎన్నికలు, పాలన లేదా పరిశోధనపై నిజమైన ఆసక్తి',
      },
      {
        en: 'Comfort reading data, writing clearly, or speaking with people on the ground',
        te: 'డేటా విశ్లేషణ, స్పష్టమైన రచన లేదా ప్రజలతో మాట్లాడే సౌలభ్యం',
      },
      {
        en: 'Willingness to travel for field work and follow ethical research standards',
        te: 'క్షేత్రస్థాయి పర్యటనలకు సిద్ధంగా ఉండి నైతిక పరిశోధన ప్రమాణాలు పాటించడం',
      },
      {
        en: 'Fluency in Telugu, English, or other regional languages is a strong advantage',
        te: 'తెలుగు, ఇంగ్లీష్ లేదా ఇతర ప్రాంతీయ భాషలపై పట్టు ఉంటే అదనపు బలం',
      },
    ],
    processEyebrow: { en: 'Selection Journey', te: 'ఎంపిక విధానం' },
    processTitle: {
      en: 'Four simple steps from registration to onboarding',
      te: 'నమోదు నుండి చేరే వరకు నాలుగు సులభమైన దశలు',
    },
    steps: [
      {
        code: '01',
        title: { en: 'Register Online', te: 'ఆన్‌లైన్ నమోదు' },
        desc: {
          en: 'Share your basic details, education, preferred track, and a short note on why you want to join.',
          te: 'మీ ప్రాథమిక వివరాలు, విద్య, ఆసక్తి విభాగం మరియు చేరాలనుకునే కారణాన్ని పంచుకోండి.',
        },
      },
      {
        code: '02',
        title: { en: 'Profile Review', te: 'ప్రొఫైల్ సమీక్ష' },
        desc: {
          en: 'Our team carefully reviews your background, interests, and location availability.',
          te: 'మా బృందం మీ నేపథ్యం, ఆసక్తులు మరియు లభ్యతను జాగ్రత్తగా పరిశీలిస్తుంది.',
        },
      },
      {
        code: '03',
        title: { en: 'Short Interaction', te: 'సంభాషణ / ఇంటర్వ్యూ' },
        desc: {
          en: 'Shortlisted applicants are invited for a brief conversation to align on interests and roles.',
          te: 'షార్ట్‌లిస్ట్ చేసిన అభ్యర్థులతో ఆసక్తులు మరియు పాత్రలపై చిన్న సంభాషణ ఉంటుంది.',
        },
      },
      {
        code: '04',
        title: { en: 'Onboarding', te: 'చేరిక & శిక్షణ' },
        desc: {
          en: 'Selected fellows receive orientation, team placement, and project guidance from RISE.',
          te: 'ఎంపికైన వారికి RISE నుండి పరిచయం, బృంద కేటాయింపు మరియు ప్రాజెక్ట్ మార్గదర్శకత్వం అందుతుంది.',
        },
      },
    ],
    formTitle: { en: 'Register for the fellowship', te: 'ఫెలోషిప్ కోసం నమోదు చేసుకోండి' },
    formSubtitle: {
      en: 'Interested in political research, surveys and campaign strategy? Fill in your details and our team will get in touch.',
      te: 'రాజకీయ పరిశోధన, సర్వేలు & ప్రచార వ్యూహంపై ఆసక్తి ఉందా? మీ వివరాలు నమోదు చేయండి, మా బృందం మిమ్మల్ని సంప్రదిస్తుంది.',
    },
    background: {
      name: 'background',
      label: { en: 'Education (course and college)', te: 'విద్య (కోర్సు & కళాశాల)' },
    },
    interestLabel: { en: 'Area of interest', te: 'ఆసక్తి ఉన్న విభాగం' },
    link: {
      name: 'link',
      type: 'url',
      optional: true,
      label: { en: 'LinkedIn or résumé link', te: 'LinkedIn లేదా రెజ్యూమె లింక్' },
    },
    messageLabel: { en: 'Why do you want to join?', te: 'మీరు ఎందుకు చేరాలనుకుంటున్నారు?' },
    submit: { en: 'Submit registration', te: 'నమోదు పంపండి' },
    success: {
      en: 'Thank you. RISE has received your fellowship registration.',
      te: 'ధన్యవాదాలు. మీ ఫెలోషిప్ నమోదు RISEకు చేరింది.',
    },
    sideTitle: { en: 'Before you register', te: 'నమోదు చేసుకునే ముందు' },
    sideNote: {
      en: 'Every registration is reviewed directly by the RISE team. Keep your phone number and email accurate so we can reach you easily.',
      te: 'ప్రతి నమోదును RISE బృందం నేరుగా పరిశీలిస్తుంది. మిమ్మల్ని సులభంగా సంప్రదించడానికి సరైన ఫోన్ నంబర్ మరియు ఇమెయిల్ ఇవ్వండి.',
    },
  },
  careers: {
    eyebrow: { en: 'Build with RISE', te: 'RISEతో ఎదగండి' },
    title: { en: 'Shape Strategy.', te: 'వ్యూహాన్ని నిర్మించండి.' },
    highlight: { en: 'Work Where It Matters.', te: 'ప్రభావవంతమైన పని చేయండి.' },
    description: {
      en: 'Join a focused team of researchers, field specialists, data analysts, and campaign coordinators turning real public insight into decisive political leadership.',
      te: 'ప్రజాభిప్రాయాన్ని స్పష్టమైన రాజకీయ వ్యూహంగా మార్చే పరిశోధకులు, క్షేత్రస్థాయి నిపుణులు, డేటా విశ్లేషకులు మరియు ప్రచార సమన్వయకర్తల బృందంతో కలిసి పనిచేయండి.',
    },
    breadcrumb: { en: 'Careers', te: 'ఉద్యోగాలు' },
    heroImage: '/images/services/war-room.webp',
    heroCaption: {
      en: 'Research · Analytics · Campaign Execution',
      te: 'పరిశోధన · విశ్లేషణ · ప్రచార అమలు',
    },
    heroTag: { en: 'Open Applications', te: 'దరఖాస్తులు స్వీకరిస్తున్నాం' },
    primaryCta: { en: 'Submit Application', te: 'దరఖాస్తు పంపండి' },
    secondaryCta: { en: 'Explore Teams', te: 'బృందాలను చూడండి' },
    overviewEyebrow: { en: 'Life at RISE', te: 'RISE లో పని సంస్కృతి' },
    overviewTitle: {
      en: 'Serious research, fast-moving teams, real responsibility',
      te: 'లోతైన పరిశోధన, చురుకైన బృందాలు, నిజమైన బాధ్యత',
    },
    overviewBody: [
      {
        en: 'Political research and campaign advisory move quickly and demand clarity under pressure. At RISE, every role connects directly to decisions on the ground—there is no busywork hidden behind layers.',
        te: 'రాజకీయ పరిశోధన మరియు ప్రచార సలహా రంగం వేగంగా కదులుతూ స్పష్టమైన ఆలోచనను కోరుతుంది. RISEలో ప్రతి పాత్ర నేరుగా క్షేత్రస్థాయి నిర్ణయాలతో ముడిపడి ఉంటుంది.',
      },
      {
        en: 'We value people who listen carefully, respect facts, collaborate across disciplines, and take pride in honest, well-structured work.',
        te: 'జాగ్రత్తగా వినడం, వాస్తవాలను గౌరవించడం, బృందంతో కలిసి పనిచేయడం మరియు నిజాయితీతో కూడిన క్రమబద్ధమైన పనిని మేము ప్రోత్సహిస్తాము.',
      },
    ],
    pillars: [
      {
        icon: ShieldCheck,
        title: { en: 'Research Integrity', te: 'పరిశోధన నిజాయితీ' },
        desc: {
          en: 'Our recommendations begin with honest ground data—never guesswork or hype.',
          te: 'మా సూచనలు ఎప్పుడూ అంచనాలపై కాదు, నిజమైన క్షేత్ర డేటాపై ఆధారపడి ఉంటాయి.',
        },
      },
      {
        icon: Users,
        title: { en: 'Cross-Functional Teams', te: 'సమన్వయ బృందాలు' },
        desc: {
          en: 'Work side by side with analysts, field leads, writers, and strategists.',
          te: 'విశ్లేషకులు, ఫీల్డ్ లీడ్స్, రచయితలు మరియు వ్యూహకర్తలతో కలిసి పనిచేయండి.',
        },
      },
      {
        icon: Briefcase,
        title: { en: 'High Ownership', te: 'ప్రత్యక్ష బాధ్యత' },
        desc: {
          en: 'Own real deliverables across constituencies, research reports, and live campaigns.',
          te: 'నియోజకవర్గాలు, పరిశోధన నివేదికలు మరియు ప్రచారాలలో ప్రత్యక్ష బాధ్యత తీసుకోండి.',
        },
      },
      {
        icon: Sparkles,
        title: { en: 'Meaningful Growth', te: 'వృత్తిపరమైన వృద్ధి' },
        desc: {
          en: 'Build rare practical skill across research, strategy, communications, and ops.',
          te: 'పరిశోధన, వ్యూహం, కమ్యూనికేషన్ మరియు నిర్వహణలో విలువైన అనుభవాన్ని పొందండి.',
        },
      },
    ],
    tracksEyebrow: { en: 'Teams & Work Areas', te: 'బృందాలు & పని విభాగాలు' },
    tracksTitle: {
      en: 'Where your skills can make an immediate impact',
      te: 'మీ నైపుణ్యాలు తక్షణ ప్రభావం చూపే విభాగాలు',
    },
    tracksIntro: {
      en: 'Select any work area below to pre-fill it in your application form.',
      te: 'కింది ఏదైనా పని విభాగాన్ని ఎంచుకుంటే దరఖాస్తు ఫారమ్‌లో అది స్వయంచాలకంగా ఎంపికవుతుంది.',
    },
    whoEyebrow: { en: 'What We Look For', te: 'మేము చూసే లక్షణాలు' },
    whoTitle: {
      en: 'Thoughtful builders who stay calm and clear on the ground',
      te: 'క్షేత్రస్థాయిలో స్పష్టతతో పనిచేసే అంకితభావం గల నిపుణులు',
    },
    whoIntro: {
      en: 'We welcome experienced professionals as well as strong specialists from adjacent fields like journalism, market research, data, policy, and digital media.',
      te: 'అనుభవజ్ఞులతో పాటు జర్నలిజం, మార్కెట్ రీసెర్చ్, డేటా, పబ్లిక్ పాలసీ మరియు డిజిటల్ మీడియా రంగాల నిపుణులను మేము ఆహ్వానిస్తున్నాం.',
    },
    whoPoints: [
      {
        en: 'Clear analytical thinking and comfort turning findings into simple action points',
        te: 'స్పష్టమైన విశ్లేషణ సామర్థ్యం మరియు పరిశోధనను సరళమైన చర్యలుగా మార్చే నైపుణ్యం',
      },
      {
        en: 'Respect for confidentiality, professional ethics, and team accountability',
        te: 'గోప్యత, వృత్తిపరమైన నైతికత మరియు బృంద బాధ్యతపై గౌరవం',
      },
      {
        en: 'Ability to work reliably in dynamic election and research environments',
        te: 'మారుతున్న ఎన్నికల మరియు పరిశోధన వాతావరణంలో నమ్మకంగా పనిచేసే సామర్థ్యం',
      },
      {
        en: 'Strong written or spoken communication in Telugu, English, or regional languages',
        te: 'తెలుగు, ఇంగ్లీష్ లేదా ప్రాంతీయ భాషలలో స్పష్టమైన కమ్యూనికేషన్',
      },
      {
        en: 'Hands-on mindset ready to collaborate across office and field teams',
        te: 'ఆఫీసు మరియు క్షేత్రస్థాయి బృందాలతో కలిసి పనిచేసే ఆచరణాత్మక దృక్పథం',
      },
    ],
    processEyebrow: { en: 'How We Hire', te: 'నియామక విధానం' },
    processTitle: {
      en: 'Transparent, straightforward hiring in four stages',
      te: 'నాలుగు స్పష్టమైన దశల్లో నియామక ప్రక్రియ',
    },
    steps: [
      {
        code: '01',
        title: { en: 'Send Application', te: 'దరఖాస్తు పంపండి' },
        desc: {
          en: 'Share your current role, experience, work area, résumé link, and a note about your work.',
          te: 'మీ ప్రస్తుత హోదా, అనుభవం, పని విభాగం, రెజ్యూమె లింక్ మరియు మీ పని వివరాలను పంపండి.',
        },
      },
      {
        code: '02',
        title: { en: 'Screening Review', te: 'పరిశీలన' },
        desc: {
          en: 'Our team reviews relevant experience, strengths, and fit for active engagements.',
          te: 'మా బృందం మీ అనుభవం, బలాలు మరియు ప్రస్తుత అవసరాలకు సరిపోతుందో పరిశీలిస్తుంది.',
        },
      },
      {
        code: '03',
        title: { en: 'Role Discussion', te: 'ఇంటర్వ్యూ సంభాషణ' },
        desc: {
          en: 'Meet with functional leads to talk through past work, approach, and practical tasks.',
          te: 'మీ గత పని, విధానం మరియు ఆచరణాత్మక నైపుణ్యాలపై బృంద నాయకులతో చర్చ.',
        },
      },
      {
        code: '04',
        title: { en: 'Offer & Joining', te: 'ఎంపిక & చేరిక' },
        desc: {
          en: 'Final alignment on role scope, location, expectations, and team start date.',
          te: 'పాత్ర పరిధి, పని ప్రదేశం, అంచనాలు మరియు చేరే తేదీపై తుది నిర్ణయం.',
        },
      },
    ],
    formTitle: { en: 'Send your application', te: 'మీ దరఖాస్తు పంపండి' },
    formSubtitle: {
      en: 'Want to work with us? Tell us about your experience and the work you are looking for.',
      te: 'మాతో పనిచేయాలనుకుంటున్నారా? మీ అనుభవం మరియు మీరు కోరుకునే పని గురించి తెలియజేయండి.',
    },
    background: {
      name: 'background',
      label: { en: 'Current role and years of experience', te: 'ప్రస్తుత హోదా & అనుభవం (సంవత్సరాలు)' },
    },
    interestLabel: { en: 'Area of work', te: 'పని విభాగం' },
    link: {
      name: 'link',
      type: 'url',
      optional: true,
      label: { en: 'LinkedIn or résumé link', te: 'LinkedIn లేదా రెజ్యూమె లింక్' },
    },
    messageLabel: { en: 'Tell us about your work', te: 'మీ పని గురించి చెప్పండి' },
    submit: { en: 'Submit application', te: 'దరఖాస్తు పంపండి' },
    success: {
      en: 'Thank you. RISE has received your application.',
      te: 'ధన్యవాదాలు. మీ దరఖాస్తు RISEకు చేరింది.',
    },
    sideTitle: { en: 'Application tips', te: 'దరఖాస్తు సూచనలు' },
    sideNote: {
      en: 'Keep your summary clear and specific. Mention the states, campaigns, or research tools you have worked on so our team can route your profile faster.',
      te: 'మీ అనుభవాన్ని స్పష్టంగా మరియు సంక్షిప్తంగా రాయండి. మీరు పనిచేసిన రాష్ట్రాలు, ప్రాజెక్ట్‌లు లేదా పరిశోధన విభాగాలను పేర్కొనండి.',
    },
  },
};

const PERSONAL_FIELDS: Field[] = [
  { name: 'fullName', label: { en: 'Full name', te: 'పూర్తి పేరు' }, autoComplete: 'name' },
  { name: 'phone', type: 'tel', label: { en: 'Phone number', te: 'ఫోన్ నంబర్' }, autoComplete: 'tel' },
  { name: 'email', type: 'email', label: { en: 'Email', te: 'ఇమెయిల్' }, autoComplete: 'email' },
  { name: 'location', label: { en: 'City and state', te: 'నగరం & రాష్ట్రం' } },
];

const EMPTY: Record<FieldName, string> = {
  fullName: '',
  phone: '',
  email: '',
  location: '',
  background: '',
  interest: '',
  link: '',
  message: '',
};

const INPUT =
  'w-full rounded-lg border border-[#CFD6E2] bg-white px-4 py-3 text-[14px] text-[#0B1D3A] focus:border-[#0B1D3A] focus:outline-none focus:ring-2 focus:ring-[#FF6A00]/25';
const LABEL = 'mb-1.5 block text-[13px] font-semibold text-[#0B1D3A]';

type Status =
  | 'idle'
  | 'submitting'
  | 'success'
  | 'invalid_phone'
  | 'invalid_email'
  | 'invalid_link'
  | 'error';

export const ApplyPage: React.FC<{ kind: ApplyKind }> = ({ kind }) => {
  const { lang, localePath } = useLanguage();
  const content = CONTENT[kind];
  const [values, setValues] = useState(EMPTY);
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(''); // honeypot
  const [status, setStatus] = useState<Status>('idle');

  const set = (name: FieldName, value: string) => setValues((v) => ({ ...v, [name]: value }));

  const jumpToFormWithTrack = (trackValue?: string) => {
    if (trackValue) set('interest', trackValue);
    const el = document.getElementById('register');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      const res = await fetch('/api/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind, ...values, consent, website, lang }),
      });
      const contentType = res.headers.get('content-type') || '';
      const data = contentType.includes('application/json') ? await res.json() : null;
      if (res.ok && data?.ok) {
        setStatus('success');
        setValues(EMPTY);
        setConsent(false);
        return;
      }
      setStatus(
        ['invalid_phone', 'invalid_email', 'invalid_link'].includes(data?.code) ? data.code : 'error'
      );
    } catch {
      setStatus('error');
    }
  };

  const { emailDisplay, phoneDisplay, whatsappHref } = SITE_CONFIG.contact;
  const problems: Partial<Record<Status, BiText>> = {
    invalid_phone: {
      en: 'Please enter a valid phone number.',
      te: 'దయచేసి సరైన ఫోన్ నంబర్ ఇవ్వండి.',
    },
    invalid_email: {
      en: 'Please enter a valid email address.',
      te: 'దయచేసి సరైన ఇమెయిల్ చిరునామా ఇవ్వండి.',
    },
    invalid_link: {
      en: 'Please enter a full link that starts with https://',
      te: 'దయచేసి https:// తో మొదలయ్యే పూర్తి లింక్ ఇవ్వండి.',
    },
    error: {
      en: `Your form was not sent. Please try again, email ${emailDisplay} or call ${phoneDisplay}.`,
      te: `మీ ఫారమ్ పంపబడలేదు. దయచేసి మళ్లీ ప్రయత్నించండి, ${emailDisplay} కు ఇమెయిల్ చేయండి లేదా ${phoneDisplay} కు కాల్ చేయండి.`,
    },
  };
  const problem = problems[status];

  const renderField = (field: Field) => (
    <div key={field.name}>
      <label htmlFor={field.name} className={LABEL}>
        {pick(field.label, lang)}
        {field.optional ? (lang === 'te' ? ' (ఐచ్ఛికం)' : ' (optional)') : ' *'}
      </label>
      <input
        id={field.name}
        name={field.name}
        type={field.type ?? 'text'}
        required={!field.optional}
        autoComplete={field.autoComplete}
        placeholder={field.type === 'url' ? 'https://' : undefined}
        value={values[field.name]}
        onChange={(e) => set(field.name, e.target.value)}
        className={INPUT}
      />
    </div>
  );

  return (
    <div className="bg-white">
      {/* ========== CINEMATIC DARK HERO ========== */}
      <section className="relative overflow-hidden bg-[#090B0E] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_70%_at_80%_30%,rgba(255,106,0,0.22),transparent_65%),radial-gradient(45%_55%_at_10%_80%,rgba(207,169,98,0.14),transparent_65%)]"
        />
        <div className="rise-container relative z-10 py-14 lg:py-20">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-[12px] text-white/60">
            <Link to={localePath('/')} className="hover:text-white">
              {lang === 'te' ? 'హోమ్' : 'Home'}
            </Link>
            <span>›</span>
            <span className="font-semibold text-[#FFA452]">{pick(content.breadcrumb, lang)}</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#FF6A00]/40 bg-[#FF6A00]/12 px-3.5 py-1.5">
                <span className="h-2 w-2 rounded-full bg-[#FF6A00]" />
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#FFA452]">
                  {pick(content.eyebrow, lang)} · {pick(content.heroTag, lang)}
                </span>
              </div>

              <h1 className="mt-5 text-[36px] font-extrabold leading-[1.08] tracking-[-0.025em] text-white sm:text-[46px] lg:text-[54px]">
                <span className="block">{pick(content.title, lang)}</span>
                <span className="mt-1 block italic text-[#FF7A1A]">
                  {pick(content.highlight, lang)}
                </span>
              </h1>

              <p className="mt-5 max-w-2xl text-[15.5px] leading-[1.72] text-white/80 sm:text-[16.5px]">
                {pick(content.description, lang)}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => jumpToFormWithTrack()}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-[9px] bg-gradient-to-r from-[#FF6A00] to-[#F36B13] px-6 py-3.5 text-[14.5px] font-bold text-white shadow-[0_14px_34px_-10px_rgba(255,106,0,0.65)] transition-all hover:-translate-y-0.5 hover:brightness-110"
                >
                  <span>{pick(content.primaryCta, lang)}</span>
                  <ArrowDown className="h-4 w-4" />
                </button>
                <a
                  href="#tracks"
                  className="inline-flex items-center gap-2 rounded-[9px] border border-white/25 bg-white/[0.04] px-6 py-3.5 text-[14.5px] font-semibold text-white transition-colors hover:border-[#FF7A1A]/70 hover:bg-white/[0.08]"
                >
                  <span>{pick(content.secondaryCta, lang)}</span>
                </a>
              </div>
            </div>

            {/* Right Visual Showcase */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#12161E] shadow-[0_28px_70px_-20px_rgba(0,0,0,0.85)]">
                <div className="aspect-[16/11] w-full overflow-hidden">
                  <img
                    src={content.heroImage}
                    alt={pick(content.eyebrow, lang)}
                    className="h-full w-full object-cover"
                    loading="eager"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090B0E]/90 via-transparent to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#FFA452]">
                    {pick(content.heroCaption, lang)}
                  </p>
                  <p className="mt-1 text-[13.5px] font-medium text-white/90">
                    {lang === 'te'
                      ? 'RISE – భారత రాజకీయ పరిశోధన & విశ్లేషణ'
                      : 'RISE – Indian Political Research & Analysis'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== OVERVIEW & PILLARS ========== */}
      <section id="overview" className="scroll-mt-28 border-b border-[#E2E5EC] bg-white py-16 lg:py-20">
        <div className="rise-container">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#B8924A]">
                {pick(content.overviewEyebrow, lang)}
              </span>
              <h2 className="mt-3 text-[28px] font-bold leading-tight tracking-tight text-[#0B1D3A] sm:text-[34px]">
                {pick(content.overviewTitle, lang)}
              </h2>
              <div className="mt-5 space-y-4 text-[15px] leading-[1.78] text-[#3C434F]">
                {content.overviewBody.map((p, idx) => (
                  <p key={idx}>{pick(p, lang)}</p>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {content.pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title.en}
                    className="rounded-2xl border border-[#DCE1EA] bg-[#F7F6F3] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF6A00]/45 hover:bg-white hover:shadow-md"
                  >
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B1D3A] text-[#FFA452]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 text-[17px] font-bold text-[#0B1D3A]">
                      {pick(pillar.title, lang)}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.65] text-[#4C5565]">
                      {pick(pillar.desc, lang)}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ========== TRACKS / WORK AREAS ========== */}
      <section id="tracks" className="scroll-mt-28 border-b border-[#E2E5EC] bg-[#F7F6F3] py-16 lg:py-20">
        <div className="rise-container">
          <div className="max-w-2xl">
            <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#B8924A]">
              {pick(content.tracksEyebrow, lang)}
            </span>
            <h2 className="mt-3 text-[28px] font-bold leading-tight tracking-tight text-[#0B1D3A] sm:text-[34px]">
              {pick(content.tracksTitle, lang)}
            </h2>
            <p className="mt-3 text-[15px] leading-[1.7] text-[#4C5565]">
              {pick(content.tracksIntro, lang)}
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {TRACKS.map((track) => {
              const Icon = track.icon;
              const selected = values.interest === track.value;
              return (
                <article
                  key={track.value}
                  className={`group flex flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${
                    selected ? 'border-[#FF6A00] ring-2 ring-[#FF6A00]/20' : 'border-[#DCE1EA]'
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B1D3A]">
                    <img
                      src={track.image}
                      alt={pick(track.label, lang)}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090B0E]/70 via-transparent to-transparent"
                    />
                    <span className="absolute bottom-3 left-3 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/25 bg-[#090B0E]/80 text-[#FFA452] backdrop-blur-xs">
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-[17px] font-bold text-[#0B1D3A]">
                      {pick(track.label, lang)}
                    </h3>
                    <p className="mt-2 flex-1 text-[14px] leading-[1.65] text-[#4C5565]">
                      {pick(track.desc, lang)}
                    </p>
                    <button
                      type="button"
                      onClick={() => jumpToFormWithTrack(track.value)}
                      className="mt-5 inline-flex cursor-pointer items-center gap-1.5 text-[13px] font-bold text-[#D85400] transition-colors hover:text-[#0B1D3A]"
                    >
                      <span>
                        {selected
                          ? lang === 'te'
                            ? 'ఫారమ్‌లో ఎంపికైంది'
                            : 'Selected in form'
                          : lang === 'te'
                            ? 'ఈ విభాగంతో నమోదు చేయండి'
                            : 'Choose this area'}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========== WHO SHOULD APPLY / WHAT WE LOOK FOR + SELECTION STEPS ========== */}
      <section className="border-b border-[#E2E5EC] bg-white py-16 lg:py-20">
        <div className="rise-container">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Dark Navy Eligibility / Profile Card */}
            <div className="rounded-2xl border border-[#0B1D3A] bg-[#0B1D3A] p-7 text-white shadow-xl lg:col-span-5 lg:p-9">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#FFA452]">
                {pick(content.whoEyebrow, lang)}
              </span>
              <h2 className="mt-3 text-[24px] font-bold leading-snug text-white sm:text-[26px]">
                {pick(content.whoTitle, lang)}
              </h2>
              <p className="mt-3 text-[14.5px] leading-[1.7] text-white/80">
                {pick(content.whoIntro, lang)}
              </p>

              <ul className="mt-6 space-y-3.5">
                {content.whoPoints.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-[14px] leading-[1.6] text-white/90">
                    <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#FFA452]" />
                    <span>{pick(pt, lang)}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 4-Step Journey */}
            <div id="process" className="scroll-mt-28 lg:col-span-7">
              <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#B8924A]">
                {pick(content.processEyebrow, lang)}
              </span>
              <h2 className="mt-3 text-[26px] font-bold leading-tight tracking-tight text-[#0B1D3A] sm:text-[32px]">
                {pick(content.processTitle, lang)}
              </h2>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {content.steps.map((step) => (
                  <div
                    key={step.code}
                    className="rounded-2xl border border-[#DCE1EA] bg-[#F7F6F3] p-6"
                  >
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#FF6A00]/12 font-mono text-[13px] font-extrabold text-[#D85400]">
                      {step.code}
                    </span>
                    <h3 className="mt-4 text-[17px] font-bold text-[#0B1D3A]">
                      {pick(step.title, lang)}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.65] text-[#4C5565]">
                      {pick(step.desc, lang)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-xl border border-[#DFD0B2] bg-[#FAF7F0] px-5 py-4 text-[13.5px] leading-relaxed text-[#3C434F]">
                <strong className="text-[#0B1D3A]">
                  {lang === 'te' ? 'గమనిక: ' : 'Note: '}
                </strong>
                {kind === 'fellowship'
                  ? lang === 'te'
                    ? 'నమోదు పూర్తయిన తర్వాత తదుపరి బ్యాచ్, సమయం మరియు పని ప్రదేశం వివరాలను RISE బృందం మీకు నేరుగా తెలియజేస్తుంది.'
                    : 'Schedule, posting location, and program details are shared directly by the RISE team with shortlisted applicants.'
                  : lang === 'te'
                    ? 'ఉద్యోగ స్థానం, పని స్వరూపం మరియు తదుపరి దశల వివరాలను ఎంపికైన అభ్యర్థులతో RISE బృందం పంచుకుంటుంది.'
                    : 'Specific role scope, location, and compensation details are discussed directly with shortlisted candidates.'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== REGISTRATION / APPLICATION FORM ========== */}
      <section id="register" className="scroll-mt-24 bg-[#F7F6F3] py-16 lg:py-20">
        <div className="rise-container">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left Info Rail */}
            <div className="space-y-5 lg:col-span-4">
              <div className="rounded-2xl border border-[#DCE1EA] bg-white p-6">
                <h3 className="text-[18px] font-bold text-[#0B1D3A]">
                  {pick(content.sideTitle, lang)}
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.7] text-[#4C5565]">
                  {pick(content.sideNote, lang)}
                </p>

                <div className="mt-5 space-y-3 border-t border-[#E2E5EC] pt-5 text-[13.5px]">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 font-semibold text-[#198C47] hover:underline"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0" />
                    <span>WhatsApp · +91 70950 58999</span>
                  </a>
                  <a
                    href={`mailto:${emailDisplay}`}
                    className="flex items-center gap-2.5 font-medium text-[#0B1D3A] hover:underline"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#B8924A]" />
                    <span>{emailDisplay}</span>
                  </a>
                  <a
                    href={`tel:${phoneDisplay.replace(/\s+/g, '')}`}
                    className="flex items-center gap-2.5 font-medium text-[#0B1D3A] hover:underline"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#B8924A]" />
                    <span>{phoneDisplay}</span>
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border border-[#DCE1EA] bg-[#0B1D3A] p-6 text-white">
                <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#FFA452]">
                  {kind === 'fellowship'
                    ? lang === 'te'
                      ? 'ఉద్యోగాల కోసం చూస్తున్నారా?'
                      : 'Already Experienced?'
                    : lang === 'te'
                      ? 'విద్యార్థి లేదా కొత్తవారా?'
                      : 'Student or Graduate?'}
                </p>
                <p className="mt-2 text-[14px] leading-relaxed text-white/80">
                  {kind === 'fellowship'
                    ? lang === 'te'
                      ? 'మీకు ఇప్పటికే పరిశోధన లేదా ప్రచార రంగంలో అనుభవం ఉంటే మా కెరీర్ పేజీ ద్వారా దరఖాస్తు చేయండి.'
                      : 'If you already have experience in research, data, or campaigns, apply through our Careers page.'
                    : lang === 'te'
                      ? 'మీరు ఈ రంగానికి కొత్త అయితే మా RISE ఫెలోషిప్ కార్యక్రమం ద్వారా నమోదు చేసుకోండి.'
                      : 'Looking for a learning-focused entry point into political research? Explore the RISE Fellowship.'}
                </p>
                <Link
                  to={localePath(kind === 'fellowship' ? '/careers' : '/fellowship')}
                  className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#FFA452] hover:text-white"
                >
                  <span>
                    {kind === 'fellowship'
                      ? lang === 'te'
                        ? 'కెరీర్ పేజీకి వెళ్లండి'
                        : 'Go to Careers'
                      : lang === 'te'
                        ? 'ఫెలోషిప్ పేజీకి వెళ్లండి'
                        : 'Explore Fellowship'}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right Form Card (exact fields & /api/apply contract preserved) */}
            <div className="rounded-2xl border border-[#DCE1EA] bg-white p-6 shadow-lg sm:p-10 lg:col-span-8">
              <h2 className="text-[24px] font-bold text-[#0B1D3A]">
                {pick(content.formTitle, lang)}
              </h2>
              <p className="mt-1.5 text-[14px] text-[#5D6675]">
                {pick(content.formSubtitle, lang)}
              </p>

              <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                {/* Honeypot field hidden from human visitors */}
                <div className="hidden" aria-hidden="true">
                  <input
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  {PERSONAL_FIELDS.map(renderField)}
                  {renderField(content.background)}
                  <div>
                    <label htmlFor="interest" className={LABEL}>
                      {pick(content.interestLabel, lang)} *
                    </label>
                    <select
                      id="interest"
                      name="interest"
                      required
                      value={values.interest}
                      onChange={(e) => set('interest', e.target.value)}
                      className={INPUT}
                    >
                      <option value="" disabled>
                        {lang === 'te' ? 'ఎంచుకోండి' : 'Choose one'}
                      </option>
                      {WORK_AREAS.map((o) => (
                        <option key={o.en} value={o.en}>
                          {pick(o, lang)}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {renderField(content.link)}

                <div>
                  <label htmlFor="message" className={LABEL}>
                    {pick(content.messageLabel, lang)} *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={values.message}
                    onChange={(e) => set('message', e.target.value)}
                    className={INPUT}
                  />
                </div>

                <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#E2E5EC] bg-[#F7F6F3] p-4 text-[13px] leading-relaxed text-[#3C434F]">
                  <input
                    type="checkbox"
                    required
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-1 h-4 w-4 accent-[#0B1D3A]"
                  />
                  <span>
                    {lang === 'te'
                      ? 'నా దరఖాస్తును పరిశీలించి నన్ను సంప్రదించేందుకు RISE ఈ వివరాలను ఉపయోగించడానికి అంగీకరిస్తున్నాను ('
                      : 'I agree that RISE may use these details to consider my application and contact me ('}
                    <Link
                      to={localePath('/privacy')}
                      className="font-semibold text-[#0B1D3A] underline decoration-[#B8924A]"
                    >
                      {lang === 'te' ? 'గోప్యతా విధానం' : 'Privacy Policy'}
                    </Link>
                    ).
                  </span>
                </label>

                <div role="status">
                  {status === 'success' && (
                    <p className="flex items-start gap-3 rounded-xl border border-[#CFA962]/55 bg-[#0B1D3A] p-4 text-[14.5px] font-semibold text-white">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#CFA962]" />
                      {pick(content.success, lang)}
                    </p>
                  )}
                  {problem && (
                    <p className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-[13.5px] text-red-900">
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                      {pick(problem, lang)}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-[8px] bg-[#0B1D3A] px-6 py-3.5 text-[14.5px] font-bold text-white shadow-md transition-colors hover:bg-[#142C52] disabled:opacity-65 sm:w-auto"
                >
                  <Send className="h-4 w-4 text-[#CFA962]" />
                  <span>
                    {status === 'submitting'
                      ? lang === 'te'
                        ? 'పంపబడుతోంది...'
                        : 'Submitting...'
                      : pick(content.submit, lang)}
                  </span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
