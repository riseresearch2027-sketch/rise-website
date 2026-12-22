import type { Lang } from './translations';

export interface BiText {
  en: string;
  te: string;
}

export function pick(text: BiText, lang: Lang): string {
  return lang === 'te' ? text.te : text.en;
}

/** Section 5.3 — Five homepage number cards */
export const KEY_METRICS: {
  id: string;
  value: string;
  label: BiText;
  sublabel: BiText;
  needsVerification?: boolean;
}[] = [
  {
    id: 'mlas',
    value: '62+',
    label: { en: 'Contested MLA Strategies', te: 'ఎమ్మెల్యే వ్యూహాత్మక పోరాటాలు' },
    sublabel: { en: '100% strategy success rate', te: '100% వ్యూహాత్మక విజయ రేటు' },
    needsVerification: true,
  },
  {
    id: 'margin',
    value: '95,235',
    label: { en: 'Highest 2024 AP Margin', te: '2024 ఏపీ అత్యధిక మెజారిటీ' },
    sublabel: { en: 'Gajuwaka Assembly Constituency', te: 'గాజువాక అసెంబ్లీ నియోజకవర్గం' },
    needsVerification: true,
  },
  {
    id: 'accuracy',
    value: '90%',
    label: { en: 'Survey Projection Accuracy', te: 'సర్వే అంచనాల ఖచ్చితత్వం' },
    sublabel: { en: '2024 AP Assembly projections', te: '2024 ఏపీ అసెంబ్లీ అంచనాలు' },
    needsVerification: true,
  },
  {
    id: 'states',
    value: '6',
    label: { en: 'States Covered', te: 'రాష్ట్రాలలో సేవలు' },
    sublabel: {
      en: 'AP · TS · TN · KA · Delhi · Maharashtra',
      te: 'AP · TS · TN · KA · ఢిల్లీ · మహారాష్ట్ర',
    },
  },
  {
    id: 'tiers',
    value: '5',
    label: { en: 'Intelligence Tiers', te: 'నిఘా విశ్లేషణ స్థాయిలు' },
    sublabel: { en: 'State · PC · AC · Booth · Sentiment', te: 'రాష్ట్రం · ఎంపీ · ఎమ్మెల్యే · బూత్ · అభిప్రాయం' },
  },
];

/** Regional Footprint (AP, TS, KA, TN, DL, MH) */
export interface RegionalFootprintItem {
  code: string;
  state: BiText;
  statusTag: BiText;
  headlineMetric: BiText;
  summary: BiText;
  highlights: BiText[];
  queryState: string;
  isExpansion?: boolean;
}

export const REGIONAL_FOOTPRINT: RegionalFootprintItem[] = [
  {
    code: 'AP',
    state: { en: 'Andhra Pradesh', te: 'ఆంధ్రప్రదేశ్' },
    statusTag: { en: 'HQ · Primary Core State', te: 'ప్రధాన కార్యాలయం · కీలక రాష్ట్రం' },
    headlineMetric: { en: '2024 Assembly · 90% Accuracy', te: '2024 అసెంబ్లీ · 90% ఖచ్చితత్వం' },
    summary: {
      en: 'Headquartered in Vijayawada with deep statewide research, booth-level GIS pilots, and multi-cycle election advisory.',
      te: 'విజయవాడ ప్రధాన కేంద్రంగా రాష్ట్రవ్యాప్త పరిశోధన, బూత్ స్థాయి GIS పైలట్‌లు మరియు ఎన్నికల వ్యూహాత్మక సలహా.',
    },
    highlights: [
      { en: 'Gajuwaka 2024: 95,235 vote margin (#1 in AP)', te: 'గాజువాక 2024: 95,235 ఓట్ల మెజారిటీ (ఏపీ #1)' },
      { en: 'Srikakulam GIS pilot & East Godavari local body zones', te: 'శ్రీకాకుళం GIS పైలట్ & తూర్పు గోదావరి జోన్ మ్యాపింగ్' },
    ],
    queryState: 'Andhra Pradesh',
  },
  {
    code: 'TS',
    state: { en: 'Telangana', te: 'తెలంగాణ' },
    statusTag: { en: 'Core Track Record · Hyd Presence', te: 'కీలక ట్రాక్ రికార్డ్ · హైదరాబాద్' },
    headlineMetric: { en: '2023 Assembly · 100% Prediction', te: '2023 అసెంబ్లీ · 100% అంచనా' },
    summary: {
      en: 'Delivered high-precision predictive analysis navigating multi-cornered contests and shifting regional alliances.',
      te: 'బహుముఖ పోటీ మరియు మారుతున్న ప్రాంతీయ పొత్తులను ఖచ్చితంగా అంచనా వేసిన ఎన్నికల విశ్లేషణ.',
    },
    highlights: [
      { en: '2023 Assembly prediction model accuracy', te: '2023 అసెంబ్లీ ఎన్నికల మోడల్ ఖచ్చితత్వం' },
      { en: 'Registered group presence (ROC Hyderabad)', te: 'ROC హైదరాబాద్ పరిధిలో గ్రూప్ నమోదు' },
    ],
    queryState: 'Telangana',
  },
  {
    code: 'KA',
    state: { en: 'Karnataka', te: 'కర్ణాటక' },
    statusTag: { en: 'Core Track Record', te: 'కీలక ట్రాక్ రికార్డ్' },
    headlineMetric: { en: '2023 Assembly · Survey Report', te: '2023 అసెంబ్లీ · సర్వే నివేదిక' },
    summary: {
      en: 'Data-verified survey study capturing anti-incumbency undercurrents and shifting demographic loyalties.',
      te: 'ప్రభుత్వ వ్యతిరేక ధోరణులు మరియు మారుతున్న సామాజిక సమీకరణలను గుర్తించిన సర్వే అధ్యయనం.',
    },
    highlights: [
      { en: 'Early anti-incumbency signal detection', te: 'ముందస్తు ప్రభుత్వ వ్యతిరేక సంకేతాల గుర్తింపు' },
      { en: 'Demographic & loyalty shift tracking', te: 'సామాజిక & ఓటర్ల మద్దతు మార్పుల ట్రాకింగ్' },
    ],
    queryState: 'Karnataka',
  },
  {
    code: 'TN',
    state: { en: 'Tamil Nadu', te: 'తమిళనాడు' },
    statusTag: { en: 'South India', te: 'దక్షిణ భారతదేశం' },
    headlineMetric: { en: 'Surveys & Strategy', te: 'సర్వేలు & వ్యూహం' },
    summary: {
      en: 'Constituency research, ground surveys, and voter sentiment tracking across Tamil Nadu.',
      te: 'తమిళనాడులో నియోజకవర్గ పరిశోధన, క్షేత్రస్థాయి సర్వేలు మరియు ఓటర్ల అభిప్రాయ సేకరణ.',
    },
    highlights: [
      { en: 'Constituency profiling & opinion studies', te: 'నియోజకవర్గ ప్రొఫైలింగ్ & ప్రజాభిప్రాయ సర్వేలు' },
      { en: 'Available for upcoming election mandates', te: 'రాబోయే ఎన్నికల అవసరాలకు అందుబాటులో' },
    ],
    queryState: 'Tamil Nadu',
  },
  {
    code: 'DL',
    state: { en: 'Delhi', te: 'ఢిల్లీ' },
    statusTag: { en: 'North India', te: 'ఉత్తర భారతదేశం' },
    headlineMetric: { en: 'Research & Strategy', te: 'పరిశోధన & వ్యూహం' },
    summary: {
      en: 'Available for constituency research, public opinion surveys, and election strategy assignments in Delhi.',
      te: 'ఢిల్లీలో నియోజకవర్గ పరిశోధన, ప్రజాభిప్రాయ సర్వేలు మరియు ఎన్నికల వ్యూహ సేవలకు అందుబాటులో ఉన్నాం.',
    },
    highlights: [
      { en: 'Survey design & voter sentiment tracking', te: 'సర్వే రూపకల్పన & ఓటర్ల అభిప్రాయ ట్రాకింగ్' },
      { en: 'Campaign planning & monitoring support', te: 'ప్రచార ప్రణాళిక & పర్యవేక్షణ మద్దతు' },
    ],
    queryState: 'Delhi',
  },
  {
    code: 'MH',
    state: { en: 'Maharashtra', te: 'మహారాష్ట్ర' },
    statusTag: { en: 'West India', te: 'పశ్చిమ భారతదేశం' },
    headlineMetric: { en: 'Research & Strategy', te: 'పరిశోధన & వ్యూహం' },
    summary: {
      en: 'Available for constituency profiling, ground surveys, and campaign management mandates across Maharashtra.',
      te: 'మహారాష్ట్రలో నియోజకవర్గ ప్రొఫైలింగ్, క్షేత్రస్థాయి సర్వేలు మరియు ప్రచార నిర్వహణ సేవలకు అందుబాటులో ఉన్నాం.',
    },
    highlights: [
      { en: 'Constituency & booth-level analysis', te: 'నియోజకవర్గ & బూత్ స్థాయి విశ్లేషణ' },
      { en: 'War-room setup & field coordination', te: 'వార్-రూమ్ ఏర్పాటు & క్షేత్ర సమన్వయం' },
    ],
    queryState: 'Maharashtra',
  },
];

/** Section 4 — Six Integrated Service Modules */
export interface ServiceModule {
  id: string;
  code: string;
  image: string;
  title: BiText;
  shortDesc: BiText;
  whatItIs: BiText;
  whoItIsFor: BiText;
  deliverables: BiText[];
}

export const SERVICE_MODULES: ServiceModule[] = [
  {
    id: 'constituency-intelligence',
    code: '01',
    image: '/images/services/constituency-gis.jpg',
    title: {
      en: 'Constituency Profiling & Analysis',
      te: 'నియోజకవర్గ ప్రొఫైలింగ్ & విశ్లేషణ',
    },
    shortDesc: {
      en: 'Mandal-wise and booth-level research, turnout history, and margin analysis.',
      te: 'మండలం & బూత్ స్థాయి పరిశోధన, పోలింగ్ చరిత్ర మరియు మెజారిటీ విశ్లేషణ.',
    },
    whatItIs: {
      en: 'Detailed research at state, parliamentary constituency, assembly constituency, mandal, and booth levels—covering demographics, historical election results, voting patterns, turnout, and margins.',
      te: 'రాష్ట్రం, పార్లమెంట్, అసెంబ్లీ, మండలం మరియు బూత్ స్థాయిలో జనసంఖ్య వివరాలు, గత ఎన్నికల ఫలితాలు, ఓటింగ్ ధోరణులు, పోలింగ్ శాతం మరియు మెజారిటీ విశ్లేషణ.',
    },
    whoItIsFor: {
      en: 'Contesting candidates, sitting MLAs/MPs, and party campaign teams.',
      te: 'పోటీ చేసే అభ్యర్థులు, సిట్టింగ్ ఎమ్మెల్యేలు/ఎంపీలు మరియు ప్రచార బృందాలు.',
    },
    deliverables: [
      { en: 'Constituency Election Reports', te: 'నియోజకవర్గ ఎన్నికల నివేదికలు' },
      { en: 'Mandal-wise & booth-level analysis', te: 'మండలం & బూత్ స్థాయి విశ్లేషణ' },
      { en: 'Historical results & margin analysis', te: 'గత ఫలితాలు & మెజారిటీ విశ్లేషణ' },
      { en: 'Constituency strengths & weaknesses', te: 'నియోజకవర్గ బలాలు & బలహీనతలు' },
    ],
  },
  {
    id: 'public-opinion',
    code: '02',
    image: '/images/services/public-opinion.jpg',
    title: {
      en: 'Surveys & Public Opinion Research',
      te: 'సర్వేలు & ప్రజాభిప్రాయ పరిశోధన',
    },
    shortDesc: {
      en: 'Opinion polls, ground surveys, and voter sentiment tracking.',
      te: 'ఒపీనియన్ పోల్స్, క్షేత్రస్థాయి సర్వేలు & ఓటర్ల అభిప్రాయ ట్రాకింగ్.',
    },
    whatItIs: {
      en: 'Opinion surveys, ground surveys, and structured public-issue studies to understand what voters think, what issues matter most, and how public sentiment is changing.',
      te: 'ఓటర్లు ఏమి ఆలోచిస్తున్నారు, ఏ సమస్యలు ముఖ్యమైనవి మరియు ప్రజాభిప్రాయం ఎలా మారుతుందో తెలుసుకునేందుకు ఒపీనియన్ పోల్స్ మరియు క్షేత్రస్థాయి సర్వేలు.',
    },
    whoItIsFor: {
      en: 'Political parties, MLAs, MPs, and candidates tracking voter mood.',
      te: 'ఓటర్ల మనోభావాన్ని తెలుసుకోవాలనుకునే పార్టీలు, ఎమ్మెల్యేలు, ఎంపీలు & అభ్యర్థులు.',
    },
    deliverables: [
      { en: 'Opinion & ground survey reports', te: 'ఒపీనియన్ & క్షేత్రస్థాయి సర్వే నివేదికలు' },
      { en: 'Public-issue mapping', te: 'ప్రజా సమస్యల గుర్తింపు' },
      { en: 'Government satisfaction tracking', te: 'ప్రభుత్వ పనితీరు సంతృప్తి ట్రాకింగ్' },
      { en: 'Political sentiment tracking', te: 'రాజకీయ సెంటిమెంట్ ట్రాకింగ్' },
    ],
  },
  {
    id: 'leadership-audits',
    code: '03',
    image: '/images/services/leadership-audit.jpg',
    title: {
      en: 'Candidate & Leadership Assessment',
      te: 'అభ్యర్థి & నాయకత్వ మూల్యాంకనం',
    },
    shortDesc: {
      en: 'MLA and MP performance reports and leadership perception studies.',
      te: 'ఎమ్మెల్యే & ఎంపీ పనితీరు నివేదికలు మరియు నాయకత్వ అభిప్రాయ అధ్యయనాలు.',
    },
    whatItIs: {
      en: 'Practical evaluation of sitting MLAs, MPs, and candidates on constituency development, public accessibility, responsiveness to public issues, legislative performance, and organizational strength.',
      te: 'నియోజకవర్గ అభివృద్ధి, ప్రజా అందుబాటు, సమస్యల పరిష్కారం, చట్టసభ పనితీరు మరియు సంస్థాగత బలం ఆధారంగా ఎమ్మెల్యేలు, ఎంపీలు మరియు అభ్యర్థుల మూల్యాంకనం.',
    },
    whoItIsFor: {
      en: 'Political parties, sitting MLAs/MPs, and contesting candidates.',
      te: 'రాజకీయ పార్టీలు, సిట్టింగ్ ఎమ్మెల్యేలు/ఎంపీలు మరియు పోటీ అభ్యర్థులు.',
    },
    deliverables: [
      { en: 'MLA Performance Reports', te: 'ఎమ్మెల్యే పనితీరు నివేదికలు' },
      { en: 'MP Performance Reports', te: 'ఎంపీ పనితీరు నివేదికలు' },
      { en: 'Leadership perception studies', te: 'నాయకత్వ అభిప్రాయ అధ్యయనాలు' },
    ],
  },
  {
    id: 'opposition-intelligence',
    code: '04',
    image: '/images/services/opposition-intel.jpg',
    title: {
      en: 'Opposition Analysis & Political Research',
      te: 'ప్రతిపక్ష విశ్లేషణ & రాజకీయ పరిశోధన',
    },
    shortDesc: {
      en: 'Opposition activity, local competition, strengths, and weaknesses.',
      te: 'ప్రతిపక్ష కార్యకలాపాలు, స్థానిక పోటీ, బలాలు మరియు బలహీనతల విశ్లేషణ.',
    },
    whatItIs: {
      en: 'Clear analysis of local political competition, opposition activity, party strengths and weaknesses, and voter perception trends to support better campaign decisions.',
      te: 'స్థానిక రాజకీయ పోటీ, ప్రతిపక్ష కార్యకలాపాలు, బలాలు మరియు బలహీనతలు, ఓటర్ల అభిప్రాయ ధోరణులపై స్పష్టమైన విశ్లేషణ.',
    },
    whoItIsFor: {
      en: 'Campaign teams, candidates, and senior party leaders.',
      te: 'ప్రచార బృందాలు, అభ్యర్థులు మరియు సీనియర్ పార్టీ నాయకులు.',
    },
    deliverables: [
      { en: 'Opposition activity analysis', te: 'ప్రతిపక్ష కార్యకలాపాల విశ్లేషణ' },
      { en: 'Strengths & weaknesses summary', te: 'బలాలు & బలహీనతల సారాంశం' },
      { en: 'Local political competition reports', te: 'స్థానిక రాజకీయ పోటీ నివేదికలు' },
      { en: 'Strategic recommendations', te: 'వ్యూహాత్మక సూచనలు' },
    ],
  },
  {
    id: 'strategic-comms',
    code: '05',
    image: '/images/services/strategic-comms.jpg',
    title: {
      en: 'Public Issues & Messaging Strategy',
      te: 'ప్రజా సమస్యలు & సందేశ వ్యూహం',
    },
    shortDesc: {
      en: 'Constituency-specific messaging, media sentiment, and issue-based campaigns.',
      te: 'నియోజకవర్గ ఆధారిత సందేశాలు, మీడియా విశ్లేషణ మరియు సమస్య-ఆధారిత ప్రచారాలు.',
    },
    whatItIs: {
      en: 'Identifying public issues that affect citizens directly, tracking media and social-media trends, and preparing constituency-specific messaging and issue-based campaign inputs.',
      te: 'ప్రజలను ప్రభావితం చేసే సమస్యలను గుర్తించడం, మీడియా మరియు సోషల్ మీడియా ధోరణులను ట్రాక్ చేయడం, మరియు నియోజకవర్గ ఆధారిత సందేశాలు రూపొందించడం.',
    },
    whoItIsFor: {
      en: 'Spokespersons, digital campaign teams, and candidate offices.',
      te: 'అధికార ప్రతినిధులు, డిజిటల్ ప్రచార బృందాలు మరియు అభ్యర్థుల కార్యాలయాలు.',
    },
    deliverables: [
      { en: 'Public-issue mapping reports', te: 'ప్రజా సమస్యల గుర్తింపు నివేదికలు' },
      { en: 'Constituency-specific messaging', te: 'నియోజకవర్గ ఆధారిత సందేశాలు' },
      { en: 'Media & social-media trend updates', te: 'మీడియా & సోషల్ మీడియా ధోరణులు' },
      { en: 'Digital campaign strategy inputs', te: 'డిజిటల్ ప్రచార వ్యూహ సూచనలు' },
    ],
  },
  {
    id: 'war-room',
    code: '06',
    image: '/images/services/war-room.jpg',
    title: {
      en: 'Campaign Management & Election War Room',
      te: 'ప్రచార నిర్వహణ & ఎన్నికల వార్ రూమ్',
    },
    shortDesc: {
      en: 'War-room design, field-team coordination, volunteer planning & daily monitoring.',
      te: 'వార్-రూమ్ రూపకల్పన, క్షేత్ర సమన్వయం, వాలంటీర్ ప్రణాళిక & రోజువారీ పర్యవేక్షణ.',
    },
    whatItIs: {
      en: 'Practical election war-room design turning field feedback into daily, weekly, and monthly updates—covering field-team coordination, volunteer network planning, and campaign performance monitoring.',
      te: 'క్షేత్ర సమాచారాన్ని రోజువారీ, వారపు మరియు నెలవారీ నివేదికలుగా మార్చే వార్-రూమ్ రూపకల్పన, క్షేత్ర బృంద సమన్వయం, వాలంటీర్ ప్రణాళిక మరియు ప్రచార పర్యవేక్షణ.',
    },
    whoItIsFor: {
      en: 'Political leaders, candidates, and election campaign teams.',
      te: 'రాజకీయ నాయకులు, అభ్యర్థులు మరియు ఎన్నికల ప్రచార బృందాలు.',
    },
    deliverables: [
      { en: 'Daily political & ground updates', te: 'రోజువారీ రాజకీయ & క్షేత్ర అప్‌డేట్లు' },
      { en: 'Weekly campaign effectiveness reports', te: 'వారపు ప్రచార ప్రభావ నివేదికలు' },
      { en: 'Monthly trend & issue reports', te: 'నెలవారీ ధోరణి & సమస్యల నివేదికలు' },
      { en: 'Feedback & monitoring systems', te: 'ఫీడ్‌బ్యాక్ & పర్యవేక్షణ వ్యవస్థలు' },
    ],
  },
];

/** Section 5.1 — 7-Verb Loop Graphic + 6-Step Working Process Timeline */
export const PROCESS_LOOP_VERBS: BiText[] = [
  { en: 'Research', te: 'పరిశోధన' },
  { en: 'Analyse', te: 'విశ్లేషణ' },
  { en: 'Identify', te: 'గుర్తింపు' },
  { en: 'Strategize', te: 'వ్యూహం' },
  { en: 'Execute', te: 'అమలు' },
  { en: 'Monitor', te: 'పర్యవేక్షణ' },
  { en: 'Correct', te: 'సవరణ' },
];

/** Detailed 7-step continuous intelligence explanations synced to the scroll-completing circle */
export const PROCESS_LOOP_DETAILS: {
  step: number;
  verb: BiText;
  headline: BiText;
  desc: BiText;
  output: BiText;
}[] = [
  {
    step: 1,
    verb: { en: 'Research', te: 'పరిశోధన' },
    headline: {
      en: 'Ground-up voter & constituency data collection',
      te: 'క్షేత్రస్థాయి ఓటర్ & నియోజకవర్గ సమాచార సేకరణ',
    },
    desc: {
      en: 'Systematic baseline opinion surveys, face-to-face household interviews, focus groups, and historical booth-wise vote-share ingestion establish an unbiased starting point.',
      te: 'బేస్‌లైన్ ప్రజాభిప్రాయ సర్వేలు, ముఖాముఖి ఇంటర్వ్యూలు, ఫోకస్ గ్రూపులు మరియు గత బూత్ స్థాయి ఓటింగ్ శాతం వివరాల సేకరణతో నిష్పాక్షిక ప్రారంభ స్థితిని నిర్మిస్తాం.',
    },
    output: { en: 'Baseline Dataset & Field Logs', te: 'బేస్‌లైన్ డేటాసెట్ & ఫీల్డ్ లాగ్స్' },
  },
  {
    step: 2,
    verb: { en: 'Analyse', te: 'విశ్లేషణ' },
    headline: {
      en: 'Booth-level mapping & election data analysis',
      te: 'బూత్ స్థాయి మ్యాపింగ్ & ఎన్నికల డేటా విశ్లేషణ',
    },
    desc: {
      en: 'Raw field responses are turned into clear constituency reports across all 5 levels—State, Parliamentary, Assembly, Booth, and Voter Sentiment.',
      te: 'సేకరించిన డేటాను రాష్ట్రం, పార్లమెంట్, అసెంబ్లీ, బూత్ మరియు ఓటర్ల మనోభావాల 5 స్థాయిలలో స్పష్టమైన నివేదికలుగా మారుస్తాం.',
    },
    output: { en: '5-Tier Intelligence & GIS Layers', te: '5-స్థాయి నిఘా & GIS లేయర్లు' },
  },
  {
    step: 3,
    verb: { en: 'Identify', te: 'గుర్తింపు' },
    headline: {
      en: 'Pinpoint risk zones, issues & leadership gaps',
      te: 'రిస్క్ జోన్‌లు, సమస్యలు & నాయకత్వ లోటుపాట్ల గుర్తింపు',
    },
    desc: {
      en: 'Surface swing booth clusters, anti-incumbency drivers, local grievance priorities, opposition vulnerabilities, and candidate acceptability gaps before they widen.',
      te: 'స్వింగ్ బూత్ క్లస్టర్లు, ప్రభుత్వ వ్యతిరేకత కారణాలు, స్థానిక సమస్యల తీవ్రత, ప్రతిపక్ష బలహీనతలు మరియు అభ్యర్థి ఆమోదయోగ్యత లోపాలను ముందే గుర్తిస్తాం.',
    },
    output: { en: 'Risk Matrix & Issue Heat Ranking', te: 'రిస్క్ మ్యాట్రిక్స్ & సమస్యల ర్యాంకింగ్' },
  },
  {
    step: 4,
    verb: { en: 'Strategize', te: 'వ్యూహం' },
    headline: {
      en: 'Formulate winning narrative & resource plans',
      te: 'విజయవంతమైన కథనం & వనరుల ప్రణాళిక రూపకల్పన',
    },
    desc: {
      en: 'Translate evidence into constituency-specific messaging roadmaps, coalition outreach priorities, counter-scenario playbooks, and targeted leadership schedules.',
      te: 'ఆధారాలను నియోజకవర్గ ఆధారిత సందేశ ప్రణాళికలు, కూటమి సమీకరణలు, ప్రతివ్యూహాలు మరియు నాయకత్వ పర్యటన రోడ్‌మ్యాప్‌లుగా మారుస్తాం.',
    },
    output: { en: 'Campaign Strategy Book & Playbook', te: 'ప్రచార వ్యూహ పుస్తకం & రోడ్‌మ్యాప్' },
  },
  {
    step: 5,
    verb: { en: 'Execute', te: 'అమలు' },
    headline: {
      en: 'Deploy command centre & field coordination',
      te: 'కమాండ్ సెంటర్ & క్షేత్రస్థాయి సమన్వయం',
    },
    desc: {
      en: 'Operationalise war-room workflows aligning field coordinators, digital spokespersons, booth teams, and rapid-response desks around one disciplined plan.',
      te: 'వార్-రూమ్ ద్వారా క్షేత్ర సమన్వయకర్తలు, డిజిటల్ ప్రతినిధులు మరియు బూత్ బృందాలను ఒకే క్రమశిక్షణ కలిగిన ప్రణాళిక కింద అమలు చేస్తాం.',
    },
    output: { en: 'Live War-Room Operations', te: 'లైవ్ వార్-రూమ్ కార్యకలాపాలు' },
  },
  {
    step: 6,
    verb: { en: 'Monitor', te: 'పర్యవేక్షణ' },
    headline: {
      en: 'Continuous daily tracking through Election Day',
      te: 'ఎన్నికల రోజు వరకు నిరంతర రోజువారీ పర్యవేక్షణ',
    },
    desc: {
      en: 'Track shifting voter sentiment, media narratives, scheme feedback, and opposition activity via daily briefings and weekly effectiveness dashboards.',
      te: 'రోజువారీ బ్రీఫింగ్స్ మరియు వారపు డ్యాష్‌బోర్డ్‌ల ద్వారా మారుతున్న ఓటర్ల మనోభావాలు, మీడియా కథనాలు మరియు ప్రతిపక్ష కదలికలను పర్యవేక్షిస్తాం.',
    },
    output: { en: 'Daily Briefings & Sentiment Alerts', te: 'రోజువారీ బ్రీఫింగ్స్ & అలర్ట్‌లు' },
  },
  {
    step: 7,
    verb: { en: 'Correct', te: 'సవరణ' },
    headline: {
      en: 'Rapid mid-course calibration & post-poll audit',
      te: 'తక్షణ వ్యూహాత్మక సవరణలు & ఫలితాల అనంతర ఆడిట్',
    },
    desc: {
      en: 'Close the loop: convert emerging field signals into immediate Strategic Action Memos, redeploy resources to priority booths, and feed every lesson back into the next cycle.',
      te: 'కొత్త క్షేత్ర సంకేతాలను తక్షణ కార్యాచరణ మెమోలుగా మార్చి, ప్రాధాన్యత బూత్‌లపై దృష్టి సారిస్తూ ప్రతి ఫలితాన్ని తదుపరి చక్రంలో మెరుగుపరుస్తాం.',
    },
    output: { en: 'Strategic Action Memos & Audit', te: 'వ్యూహాత్మక కార్యాచరణ మెమోలు & ఆడిట్' },
  },
];

export const PROCESS_STEPS: {
  step: number;
  name: BiText;
  whatHappens: BiText;
  clientReceives: BiText;
}[] = [
  {
    step: 1,
    name: { en: 'Baseline Diagnostic', te: 'బేస్‌లైన్ డయాగ్నస్టిక్' },
    whatHappens: {
      en: 'Constituency profiling, historical vote-share analysis, baseline opinion and ground surveys, issue mapping.',
      te: 'నియోజకవర్గ ప్రొఫైలింగ్, గత ఓటింగ్ శాతం విశ్లేషణ, బేస్‌లైన్ అభిప్రాయ మరియు క్షేత్రస్థాయి సర్వేలు, సమస్యల మ్యాపింగ్.',
    },
    clientReceives: {
      en: 'Baseline Diagnostic Report, Constituency Health Assessment, Priority Action List.',
      te: 'బేస్‌లైన్ డయాగ్నస్టిక్ నివేదిక, నియోజకవర్గ స్థితిగతుల అంచనా, ప్రాధాన్యత కార్యాచరణ జాబితా.',
    },
  },
  {
    step: 2,
    name: { en: 'Spatial & Micro-Targeting', te: 'స్పేషియల్ & మైక్రో-టార్గెటింగ్' },
    whatHappens: {
      en: 'Mandal-wise and booth-level research, voting-pattern analysis, historical margin review.',
      te: 'మండల మరియు బూత్ స్థాయి పరిశోధన, ఓటింగ్ సరళి విశ్లేషణ, గత మెజారిటీ సమీక్ష.',
    },
    clientReceives: {
      en: 'Booth intelligence database, micro-target profiles, turnout maps.',
      te: 'బూత్ నిఘా డేటాబేస్, మైక్రో-టార్గెట్ ప్రొఫైల్స్, పోలింగ్ మ్యాప్‌లు.',
    },
  },
  {
    step: 3,
    name: { en: 'Issue Mapping & Leadership Audit', te: 'సమస్యల మ్యాపింగ్ & నాయకత్వ ఆడిట్' },
    whatHappens: {
      en: 'Candidate positioning, MLA/MP reviews, sentiment drivers, grievance ranking.',
      te: 'అభ్యర్థి పొజిషనింగ్, ఎమ్మెల్యే/ఎంపీ సమీక్షలు, ప్రజాభిప్రాయ కారకాలు, సమస్యల ర్యాంకింగ్.',
    },
    clientReceives: {
      en: 'Candidate Acceptability Index, MLA/MP Performance Audit, Local Issue Heat Map.',
      te: 'అభ్యర్థి ఆమోదయోగ్యత సూచీ, ఎమ్మెల్యే/ఎంపీ పనితీరు ఆడిట్, స్థానిక సమస్యల హీట్ మ్యాప్.',
    },
  },
  {
    step: 4,
    name: { en: 'Strategy & Narrative Formulation', te: 'వ్యూహం & కథన రూపకల్పన' },
    whatHappens: {
      en: 'Constituency messaging, campaign roadmaps, opposition counter-strategy, resource plans.',
      te: 'నియోజకవర్గ సందేశం, ప్రచార రోడ్‌మ్యాప్‌లు, ప్రతిపక్ష ప్రతివ్యూహం, వనరుల ప్రణాళిక.',
    },
    clientReceives: {
      en: 'Campaign Strategy Book, Message Framing Guide, Field Resource Plan.',
      te: 'ప్రచార వ్యూహ పుస్తకం, సందేశ మార్గదర్శి, క్షేత్ర వనరుల ప్రణాళిక.',
    },
  },
  {
    step: 5,
    name: { en: 'War Room & Command Operations', te: 'వార్ రూమ్ & కమాండ్ కార్యకలాపాలు' },
    whatHappens: {
      en: 'Command centre deployment, daily field feedback, media monitoring, field coordination.',
      te: 'కమాండ్ సెంటర్ ఏర్పాటు, రోజువారీ క్షేత్ర ఫీడ్‌బ్యాక్, మీడియా పర్యవేక్షణ, బృందాల సమన్వయం.',
    },
    clientReceives: {
      en: 'Daily War-Room Briefings, real-time alerts, weekly dashboards.',
      te: 'రోజువారీ వార్-రూమ్ బ్రీఫింగ్స్, రియల్-టైమ్ అలర్ట్‌లు, వారపు డ్యాష్‌బోర్డ్‌లు.',
    },
  },
  {
    step: 6,
    name: { en: 'Continuous Tracking & Post-Result Audit', te: 'నిరంతర ట్రాకింగ్ & ఫలితాల అనంతర ఆడిట్' },
    whatHappens: {
      en: 'Sentiment tracking to Election Day, mid-course corrections, post-election audit.',
      te: 'ఎన్నికల రోజు వరకు సెంటిమెంట్ ట్రాకింగ్, మధ్యంతర సవరణలు, ఎన్నికల అనంతర సమీక్ష.',
    },
    clientReceives: {
      en: 'Strategic Action Memos, post-election review, long-term tracking setup.',
      te: 'వ్యూహాత్మక కార్యాచరణ మెమోలు, ఎన్నికల అనంతర సమీక్ష, దీర్ఘకాలిక ట్రాకింగ్ సెటప్.',
    },
  },
];

export interface SourceLink {
  label: string;
  url: string;
  tag?: BiText;
  tier?: 'official' | 'press' | 'syndicated';
}

/** Section 5.2 — Track Record Table */
export const TRACK_RECORD_ROWS: {
  year: string;
  campaign: BiText;
  role: BiText;
  outcome: BiText;
  needsVerification?: boolean;
  sources?: SourceLink[];
}[] = [
  {
    year: '2024',
    campaign: { en: 'Andhra Pradesh Assembly Elections', te: 'ఆంధ్రప్రదేశ్ అసెంబ్లీ ఎన్నికలు' },
    role: { en: 'Strategic advisory, survey reports, booth intelligence', te: 'వ్యూహాత్మక సలహా, సర్వే నివేదికలు, బూత్ నిఘా' },
    outcome: { en: 'Early survey projections with 90% accuracy against final outcomes', te: 'తుది ఫలితాలతో 90% ఖచ్చితత్వం కలిగిన ముందస్తు సర్వే అంచనాలు' },
    needsVerification: true,
    sources: [
      {
        label: 'India Herald',
        url: 'https://www.indiaherald.com/Breaking/Read/994713121/Praveen-Pullata-Complete-Analysis-with-Creditability',
        tag: { en: 'Coverage', te: 'కవరేజ్' },
        tier: 'press',
      },
      {
        label: 'Daily Excelsior',
        url: 'https://www.dailyexcelsior.com/dr-praveen-pullata-enters-the-world-book-of-records/',
        tag: { en: 'PNN PR', te: 'PNN ప్రెస్' },
        tier: 'syndicated',
      },
    ],
  },
  {
    year: '2024',
    campaign: { en: 'Gajuwaka Assembly Constituency (AP)', te: 'గాజువాక అసెంబ్లీ నియోజకవర్గం (ఆం.ప్ర.)' },
    role: { en: 'Candidate strategy and constituency intelligence', te: 'అభ్యర్థి వ్యూహం మరియు నియోజకవర్గ నిఘా' },
    outcome: { en: '95,235-vote margin, highest MLA margin in AP 2024 (Palla Srinivasa Rao, TDP)', te: '95,235 ఓట్ల మెజారిటీ — 2024 ఏపీ అత్యధిక ఎమ్మెల్యే మెజారిటీ (పల్లా శ్రీనివాసరావు, TDP)' },
    needsVerification: true,
    sources: [
      {
        label: 'ECI Official PDF',
        url: 'https://www.eci.gov.in/eci-backend/public/all_files/AE-2024-statistical-report-AP/8-Constituency-Data-Summery-Report.pdf',
        tag: { en: 'Official', te: 'అధికారికం' },
        tier: 'official',
      },
      {
        label: 'Deccan Chronicle',
        url: 'https://www.deccanchronicle.com/news/politics/pawan-and-lokesh-in-top-10-majorities-jagan-in-20th-place-and-naidu-at-36th-slot-897877',
        tag: { en: 'Press', te: 'ప్రెస్' },
        tier: 'press',
      },
      {
        label: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Palla_Srinivasa_Rao',
        tag: { en: 'Reference', te: 'రిఫరెన్స్' },
        tier: 'press',
      },
    ],
  },
  {
    year: '2024',
    campaign: { en: 'Contested MLA & MP Cohort', te: 'పోటీ చేసిన ఎమ్మెల్యే & ఎంపీ బృందం' },
    role: { en: 'Strategy development', te: 'వ్యూహాత్మక రూపకల్పన' },
    outcome: { en: '100% success rate across 62 MLAs and 8 MPs', te: '62 ఎమ్మెల్యేలు & 8 ఎంపీలలో 100% విజయ రేటు' },
    needsVerification: true,
    sources: [
      {
        label: 'Daily Excelsior',
        url: 'https://www.dailyexcelsior.com/dr-praveen-pullata-enters-the-world-book-of-records/',
        tag: { en: 'PNN PR', te: 'PNN ప్రెస్' },
        tier: 'syndicated',
      },
      {
        label: 'Founder Magazine',
        url: 'https://foundermagazine.in/crafting-political-success-the-rise-of-praveen-pullata/',
        tag: { en: 'Earlier: 49/6', te: 'పాతది: 49/6' },
        tier: 'press',
      },
    ],
  },
  {
    year: '2023',
    campaign: { en: 'Telangana Assembly Elections', te: 'తెలంగాణ అసెంబ్లీ ఎన్నికలు' },
    role: { en: 'Prediction modelling, regional analysis', te: 'అంచనా మోడలింగ్, ప్రాంతీయ విశ్లేషణ' },
    outcome: { en: '100% successful prediction model', te: '100% విజయవంతమైన అంచనా మోడల్' },
    needsVerification: true,
    sources: [
      {
        label: 'India Herald',
        url: 'https://www.indiaherald.com/Breaking/Read/994713121/Praveen-Pullata-Complete-Analysis-with-Creditability',
        tag: { en: 'Coverage', te: 'కవరేజ్' },
        tier: 'press',
      },
      {
        label: 'Daily Excelsior',
        url: 'https://www.dailyexcelsior.com/dr-praveen-pullata-enters-the-world-book-of-records/',
        tag: { en: 'PNN PR', te: 'PNN ప్రెస్' },
        tier: 'syndicated',
      },
    ],
  },
  {
    year: '2023',
    campaign: { en: 'Karnataka Assembly Elections', te: 'కర్ణాటక అసెంబ్లీ ఎన్నికలు' },
    role: { en: 'Survey report, demographic modelling', te: 'సర్వే నివేదిక, సామాజిక మోడలింగ్' },
    outcome: { en: 'Identified anti-incumbency trends and shifting demographic loyalties', te: 'ప్రభుత్వ వ్యతిరేక ధోరణులు & మారుతున్న ఓటర్ల సమీకరణల గుర్తింపు' },
    sources: [
      {
        label: 'India Herald',
        url: 'https://www.indiaherald.com/Breaking/Read/994713121/Praveen-Pullata-Complete-Analysis-with-Creditability',
        tag: { en: 'Coverage', te: 'కవరేజ్' },
        tier: 'press',
      },
    ],
  },
];

/** Five Strategic Lenses (About page) */
export const FIVE_LENSES: {
  key: string;
  num: string;
  title: BiText;
  desc: BiText;
}[] = [
  {
    key: 'people',
    num: '01',
    title: { en: 'People', te: 'ప్రజలు' },
    desc: {
      en: 'Everyday household priorities, livelihoods, welfare reach, and lived realities before political narratives.',
      te: 'రాజకీయ కథనాల కంటే ముందు కుటుంబాల అవసరాలు, జీవనోపాధి మరియు పథకాల అందుబాటు.',
    },
  },
  {
    key: 'politics',
    num: '02',
    title: { en: 'Politics', te: 'రాజకీయాలు' },
    desc: {
      en: 'Party structures, alliance arithmetic, factional currents, historical margins, and booth-level coalitions.',
      te: 'పార్టీ నిర్మాణాలు, పొత్తుల సమీకరణాలు, గత మెజారిటీలు మరియు బూత్ స్థాయి కూటములు.',
    },
  },
  {
    key: 'performance',
    num: '03',
    title: { en: 'Performance', te: 'పనితీరు' },
    desc: {
      en: 'Measurable delivery across legislative work, constituency presence, grievance resolution, and scheme execution.',
      te: 'చట్టసభ పనితీరు, నియోజకవర్గ అందుబాటు, సమస్యల పరిష్కారం మరియు పథకాల అమలు కొలమానం.',
    },
  },
  {
    key: 'perception',
    num: '04',
    title: { en: 'Perception', te: 'అభిప్రాయం' },
    desc: {
      en: 'How leadership credibility, local media coverage, and issue ownership shape voter trust in real time.',
      te: 'నాయకత్వ విశ్వసనీయత, మీడియా కవరేజ్ మరియు అంశాలపై ప్రజా విశ్వాసం.',
    },
  },
  {
    key: 'polling',
    num: '05',
    title: { en: 'Polling', te: 'పోలింగ్' },
    desc: {
      en: 'Opinion surveys, ground surveys, focus groups, and sentiment tracking to read voter mood clearly.',
      te: 'అభిప్రాయ సర్వేలు, క్షేత్ర స్థాయి సర్వేలు, ఫోకస్ గ్రూపులు మరియు సెంటిమెంట్ ట్రాకింగ్.',
    },
  },
];

/** Five Intelligence Hierarchy Tiers */
export const INTELLIGENCE_TIERS: {
  tier: string;
  title: BiText;
  detail: BiText;
}[] = [
  { tier: 'T1', title: { en: 'State Level', te: 'రాష్ట్ర స్థాయి' }, detail: { en: 'Macro swings, alliances & statewide wave tracking', te: 'రాష్ట్రవ్యాప్త ధోరణులు & పొత్తుల సమీకరణ' } },
  { tier: 'T2', title: { en: 'Parliamentary Constituency (PC)', te: 'పార్లమెంట్ నియోజకవర్గం (PC)' }, detail: { en: 'Cross-segment vote transfer & regional sentiment', te: 'అసెంబ్లీ విభాగాల మధ్య ఓటు బదిలీ & ప్రాంతీయ అభిప్రాయం' } },
  { tier: 'T3', title: { en: 'Assembly Constituency (AC)', te: 'అసెంబ్లీ నియోజకవర్గం (AC)' }, detail: { en: 'Candidate acceptability, MLA audit & anti-incumbency', te: 'అభ్యర్థి ఆమోదయోగ్యత & ఎమ్మెల్యే పనితీరు ఆడిట్' } },
  { tier: 'T4', title: { en: 'Mandal / Ward & Booth', te: 'మండలం / వార్డు & బూత్' }, detail: { en: 'Booth-level trends, turnout analysis & key pockets', te: 'బూత్ స్థాయి ధోరణులు, పోలింగ్ విశ్లేషణ & కీలక ప్రాంతాలు' } },
  { tier: 'T5', title: { en: 'Voter Sentiment', te: 'ఓటర్ల మనోభావాలు' }, detail: { en: 'Hyper-local issue heat & household grievance signals', te: 'స్థానిక సమస్యల తీవ్రత & కుటుంబ స్థాయి అభిప్రాయాలు' } },
];

/** Page 7 — Case Studies */
export const CASE_STUDIES: {
  id: string;
  tag: BiText;
  year: string;
  title: BiText;
  metric: string;
  metricLabel: BiText;
  challenge: BiText;
  approach: BiText;
  outcome: BiText;
  needsVerification?: boolean;
  sources?: SourceLink[];
}[] = [
  {
    id: 'gajuwaka-2024',
    tag: { en: 'Assembly Constituency · AP', te: 'అసెంబ్లీ నియోజకవర్గం · ఆం.ప్ర.' },
    year: '2024',
    title: { en: 'Gajuwaka Assembly Constituency', te: 'గాజువాక అసెంబ్లీ నియోజకవర్గం' },
    metric: '95,235',
    metricLabel: { en: 'Vote Margin (2024 AP · ECI Result)', te: 'ఓట్ల మెజారిటీ (2024 ఏపీ · ECI)' },
    challenge: {
      en: 'High-stakes urban-industrial seat requiring granular alignment across diverse voter cohorts, shifting alliance expectations, and disciplined booth-level execution.',
      te: 'విభిన్న ఓటర్ల వర్గాలు ఉన్న కీలక పట్టణ-పారిశ్రామిక నియోజకవర్గంలో ఖచ్చితమైన బూత్ స్థాయి సమన్వయం మరియు ఓటర్ల ప్రాధాన్యతల విశ్లేషణ అవసరం.',
    },
    approach: {
      en: 'Deployed micro-geographic constituency intelligence, demographic coalition profiling, continuous sentiment monitoring, and structured candidate positioning feedback through Election Day.',
      te: 'సూక్ష్మ-భౌగోళిక నిఘా, సామాజిక సమీకరణ ప్రొఫైలింగ్, నిరంతర సెంటిమెంట్ పర్యవేక్షణ మరియు వ్యూహాత్మక అభ్యర్థి పొజిషనింగ్ వ్యవస్థను అమలు చేయడం.',
    },
    outcome: {
      en: 'Election Commission of India (ECI) reports confirm Palla Srinivasa Rao (TDP) won by 95,235 votes — the highest MLA victory margin across all 175 Andhra Pradesh seats in 2024.',
      te: 'పల్లా శ్రీనివాసరావు (TDP) 95,235 ఓట్ల మెజారిటీతో గెలిచినట్లు మరియు ఇది 2024 ఏపీలో అత్యధిక ఎమ్మెల్యే మెజారిటీ అని అధికారిక ECI గణాంకాలు నిర్ధారిస్తున్నాయి.',
    },
    needsVerification: true,
    sources: [
      {
        label: 'ECI Official 2024 AP PDF',
        url: 'https://www.eci.gov.in/eci-backend/public/all_files/AE-2024-statistical-report-AP/8-Constituency-Data-Summery-Report.pdf',
        tag: { en: 'Official', te: 'అధికారికం' },
        tier: 'official',
      },
      {
        label: 'Deccan Chronicle',
        url: 'https://www.deccanchronicle.com/news/politics/pawan-and-lokesh-in-top-10-majorities-jagan-in-20th-place-and-naidu-at-36th-slot-897877',
        tag: { en: 'Press', te: 'ప్రెస్' },
        tier: 'press',
      },
      {
        label: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Palla_Srinivasa_Rao',
        tag: { en: 'Reference', te: 'రిఫరెన్స్' },
        tier: 'press',
      },
    ],
  },
  {
    id: 'srikakulam-pilot',
    tag: { en: 'District Pilot · Srikakulam, AP', te: 'జిల్లా పైలట్ · శ్రీకాకుళం, ఆం.ప్ర.' },
    year: 'Pilot',
    title: { en: 'Srikakulam Constituency Intelligence Pilot', te: 'శ్రీకాకుళం నియోజకవర్గ నిఘా పైలట్' },
    metric: '5-Tier',
    metricLabel: { en: 'Living Dashboard Architecture', te: 'లైవ్ డ్యాష్‌బోర్డ్ నిర్మాణం' },
    challenge: {
      en: 'Replacing delayed, static paper polling snapshots with a live intelligence framework capable of tracking hyper-local voter sentiment and service-delivery gaps in rural and semi-urban mandals.',
      te: 'ఆలస్యంగా వచ్చే సాధారణ పోలింగ్ నివేదికలకు బదులుగా, గ్రామీణ మరియు పట్టణ మండలాల్లో స్థానిక సమస్యలు, ఓటర్ల అభిప్రాయాలను తక్షణమే చూసే వ్యవస్థ అవసరం.',
    },
    approach: {
      en: 'Built a constituency intelligence dashboard uniting GIS booth mapping, structured field sentiment logs, and grievance ranking for decision-makers and field coordinators.',
      te: 'GIS బూత్ మ్యాపింగ్, క్షేత్రస్థాయి సెంటిమెంట్ లాగ్‌లు మరియు సమస్యల ర్యాంకింగ్‌తో కూడిన నియోజకవర్గ నిఘా డ్యాష్‌బోర్డ్‌ను రూపొందించడం.',
    },
    outcome: {
      en: 'Established a repeatable blueprint for continuous tracking and evidence-led decision support across North Andhra constituencies, complemented by public RISE education and healthcare initiatives in Srikakulam district.',
      te: 'ఉత్తరాంధ్ర నియోజకవర్గాల్లో నిరంతర ట్రాకింగ్ మరియు ఆధారిత నిర్ణయాలకు ప్రామాణిక నమూనాగా నిలిచింది; శ్రీకాకుళం జిల్లాలో RISE విద్యా మరియు ఆరోగ్య సేవలతో బలమైన క్షేత్ర ఉనికి.',
    },
    needsVerification: true,
    sources: [
      {
        label: 'HMTV Live · Ichchapuram',
        url: 'https://www.hmtvlive.com/telugu-news/srikakulam/minister-atchannaidu-unveils-rise-global-campus-logo-in-ichchapuram-185828',
        tag: { en: 'Global Campus', te: 'గ్లోబల్ క్యాంపస్' },
        tier: 'press',
      },
      {
        label: 'HMTV Live · Sompeta',
        url: 'https://assets.hmtvlive.com/telugu-news/srikakulam/free-mega-cancer-screening-camp-for-women-and-men-219430',
        tag: { en: 'Health Camp', te: 'ఆరోగ్య శిబిరం' },
        tier: 'press',
      },
    ],
  },
];

/** Page 8 — Five Decision Products with rich detail breakdowns */
export interface DecisionProductItem {
  id: string;
  code: string;
  title: BiText;
  cadence: BiText;
  desc: BiText;
  whoUses: BiText;
  howToApply: BiText;
  scopeParam: string;
  includes: BiText[];
  visualType: 'report' | 'scorecard' | 'matrix' | 'heatmap' | 'memo';
}

export const DECISION_PRODUCTS: DecisionProductItem[] = [
  {
    id: 'prod-ci-report',
    code: 'DP-01',
    title: { en: 'Constituency Intelligence Reports', te: 'నియోజకవర్గ నిఘా నివేదికలు' },
    cadence: { en: 'Baseline & Quarterly', te: 'బేస్‌లైన్ & త్రైమాసికం' },
    desc: {
      en: 'Booth-level profiles, turnout analysis, historical vote margins, and voter-group findings prepared for campaign planning.',
      te: 'ప్రచార ప్రణాళిక కోసం బూత్ స్థాయి వివరాలు, పోలింగ్ విశ్లేషణ, గత మెజారిటీలు మరియు ఓటర్ల సమూహాల నివేదికలు.',
    },
    whoUses: {
      en: 'Contesting candidates, sitting MLAs/MPs & central strategy rooms',
      te: 'పోటీ అభ్యర్థులు, సిట్టింగ్ ఎమ్మెల్యేలు/ఎంపీలు & కేంద్ర వ్యూహ బృందాలు',
    },
    howToApply: {
      en: 'Focus outreach, volunteer energy, and campaign budget strictly on high-swing mandal and booth clusters instead of spreading resources evenly.',
      te: 'వనరులను అందరికీ సమానంగా కాకుండా, ఫలితాన్ని మార్చే కీలక స్వింగ్ మండలాలు & బూత్ క్లస్టర్లపైనే కేంద్రీకరించండి.',
    },
    scopeParam: 'constituency-intelligence',
    includes: [
      { en: 'Historical 3-cycle vote share & margin map', te: 'గత 3 ఎన్నికల ఓటు శాతం & మెజారిటీ మ్యాప్' },
      { en: 'GIS booth-cluster Green / Amber / Red tiers', te: 'GIS బూత్ క్లస్టర్ గ్రీన్ / ఆంబర్ / రెడ్ జోన్లు' },
      { en: 'Demographic & community coalition weights', te: 'సామాజిక & వర్గ సమీకరణల బలాబలాలు' },
      { en: 'Key ward-level civic & welfare priorities', te: 'కీలక వార్డు స్థాయి సమస్యల ప్రాధాన్యతలు' },
    ],
    visualType: 'report',
  },
  {
    id: 'prod-mla-audit',
    code: 'DP-02',
    title: { en: 'MLA / MP Performance Reports', te: 'ఎమ్మెల్యే / ఎంపీ పనితీరు నివేదికలు' },
    cadence: { en: 'Semi-Annual / Pre-Nomination', te: 'అర్ధ-వార్షికం / నామినేషన్ ముందు' },
    desc: {
      en: 'Objective scorecards evaluating accessibility, scheme delivery, constituency visibility, legislative track record, and anti-incumbency risk.',
      te: 'ప్రజా అందుబాటు, పథకాల అమలు, చట్టసభ పనితీరు మరియు రిస్క్ సూచీలతో నిష్పాక్షిక స్కోర్‌కార్డులు.',
    },
    whoUses: {
      en: 'Party leadership, nomination committees & sitting representatives',
      te: 'పార్టీ అధిష్టానం, టికెట్ ఎంపిక కమిటీలు & సిట్టింగ్ ప్రజాప్రతినిధులు',
    },
    howToApply: {
      en: 'Spot early anti-incumbency friction months before polls so incumbents can fix local perception—or parties can make informed nomination calls.',
      te: 'ఎన్నికలకు నెలల ముందే లోపాలను సరిదిద్దుకోవడానికి లేదా సరైన అభ్యర్థి ఎంపిక నిర్ణయాలకు ఉపయోగపడుతుంది.',
    },
    scopeParam: 'leadership-audits',
    includes: [
      { en: 'Accessibility & grievance responsiveness index', te: 'ప్రజా అందుబాటు & సమస్యల పరిష్కార సూచీ' },
      { en: 'Welfare scheme reach & satisfaction score', te: 'సంక్షేమ పథకాల అమలు & సంతృప్తి స్కోర్' },
      { en: 'Mandal visit regularity & visibility audit', te: 'మండలాల వారీ పర్యటనలు & గుర్తింపు ఆడిట్' },
      { en: 'Net acceptability vs. key opposition contender', te: 'ప్రతిపక్ష అభ్యర్థితో పోలిస్తే ఆమోదయోగ్యత అంచనా' },
    ],
    visualType: 'scorecard',
  },
  {
    id: 'prod-matrix',
    code: 'DP-03',
    title: { en: 'Candidate Positioning Matrices', te: 'అభ్యర్థి పొజిషనింగ్ మ్యాట్రిక్స్' },
    cadence: { en: 'Pre-Selection & Campaign', te: 'ఎంపిక & ప్రచార దశ' },
    desc: {
      en: 'Side-by-side comparison measuring candidate acceptability, voter reach, and local image against rival candidates.',
      te: 'ప్రత్యర్థి అభ్యర్థులతో పోల్చి అభ్యర్థి ఆమోదయోగ్యత, ప్రజా మద్దతు మరియు స్థానిక ఇమేజ్ తులనాత్మక విశ్లేషణ.',
    },
    whoUses: {
      en: 'Ticket screening panels, aspirants & campaign directors',
      te: 'టికెట్ పరిశీలన కమిటీలు, ఆశావహులు & ప్రచార నిర్వాహకులు',
    },
    howToApply: {
      en: 'Sharpen your unique electoral advantage against rival profiles and tailor speeches, themes, and local endorsements for persuadable voters.',
      te: 'ప్రత్యర్థులపై స్పష్టమైన ఆధిక్యతను చూపేందుకు ప్రసంగాలు, కథనం మరియు కూటమి మద్దతును సమర్థవంతంగా రూపొందించండి.',
    },
    scopeParam: 'opposition-intelligence',
    includes: [
      { en: 'Side-by-side candidate acceptability quadrants', te: 'అభ్యర్థుల ఆమోదయోగ్యత తులనాత్మక క్వాడ్రంట్లు' },
      { en: 'Strength, vulnerability & reputational SWOT', te: 'బలాలు, బలహీనతలు & ఇమేజ్ SWOT విశ్లేషణ' },
      { en: 'Alliance transfer & cross-bloc pull scores', te: 'పొత్తుల ఓట్ల బదిలీ & వర్గాల ఆకర్షణ స్కోర్లు' },
      { en: 'Recommended positioning & counter-narratives', te: 'సూచించిన పొజిషనింగ్ & ప్రతికథనాలు' },
    ],
    visualType: 'matrix',
  },
  {
    id: 'prod-heat',
    code: 'DP-04',
    title: { en: 'Issue Heat Trackers', te: 'సమస్యల తీవ్రత (Issue Heat) ట్రాకర్లు' },
    cadence: { en: 'Weekly / Real-Time', te: 'వారపు / రియల్-టైమ్' },
    desc: {
      en: 'Mandal-by-mandal grievance intensity monitoring flagging emerging civic, welfare, and livelihood friction points before they escalate.',
      te: 'మండలాల వారీగా పెరుగుతున్న ప్రజా సమస్యలను ముందే గుర్తించే ట్రాకింగ్ డ్యాష్‌బోర్డ్.',
    },
    whoUses: {
      en: 'War-room desks, spokespersons, digital & field coordinators',
      te: 'వార్-రూమ్ బృందాలు, అధికార ప్రతినిధులు & క్షేత్ర సమన్వయకర్తలు',
    },
    howToApply: {
      en: 'Address rising local anger quickly through targeted outreach, relief follow-up, or proactive messaging before rivals seize the issue.',
      te: 'ప్రత్యర్థులు అంశాన్ని వాడుకునే ముందే స్థానిక సమస్యలపై తక్షణ చర్యలు మరియు సరైన సందేశాలను అందించండి.',
    },
    scopeParam: 'strategic-comms',
    includes: [
      { en: 'Weekly mandal/ward grievance heat rankings', te: 'వారపు మండలం/వార్డ్ సమస్యల తీవ్రత ర్యాంకింగ్స్' },
      { en: 'Multilingual media & social sentiment alerts', te: 'బహుభాషా మీడియా & సోషల్ సెంటిమెంట్ అలర్ట్‌లు' },
      { en: 'Emotion polarity trends (trust, anger, worry)', te: 'భావోద్వేగ మార్పులు (విశ్వాసం, ఆగ్రహం, ఆందోళన)' },
      { en: 'Fast-action spokesperson talking points', te: 'ప్రతినిధుల కోసం తక్షణ ప్రసంగ అంశాలు' },
    ],
    visualType: 'heatmap',
  },
  {
    id: 'prod-memo',
    code: 'DP-05',
    title: { en: 'Strategic Action Memos', te: 'వ్యూహాత్మక కార్యాచరణ మెమోలు' },
    cadence: { en: 'Daily / Event-Driven', te: 'రోజువారీ / తక్షణ అవసరం' },
    desc: {
      en: 'Concise two-page executive decision briefs translating verified field signals into immediate operational adjustments.',
      te: 'క్షేత్రస్థాయి సంకేతాలను తక్షణ కార్యాచరణ నిర్ణయాలుగా మార్చే సంక్షిప్త ఎగ్జిక్యూటివ్ మెమోలు.',
    },
    whoUses: {
      en: 'Senior principals, MLAs/MPs & core campaign decision-makers',
      te: 'సీనియర్ నాయకత్వం, ఎమ్మెల్యేలు/ఎంపీలు & ముఖ్య ప్రచార నిర్ణేతలు',
    },
    howToApply: {
      en: 'Read in under 3 minutes each morning to assign clear owners, approve course corrections, and stay one move ahead of the opposition.',
      te: 'ప్రతి ఉదయం 3 నిమిషాల్లో చదివి స్పష్టమైన బాధ్యతలు అప్పగించి ప్రత్యర్థి కంటే ఒక అడుగు ముందుండండి.',
    },
    scopeParam: 'war-room',
    includes: [
      { en: '1-page headline summary & risk priority flags', te: '1-పేజీ ముఖ్య సారాంశం & రిస్క్ అలర్ట్‌లు' },
      { en: 'Verified ground alerts vs. rumor separation', te: 'వాస్తవ క్షేత్ర సమాచారం & పుకార్ల విభజన' },
      { en: 'Specific recommended actions with owners', te: 'స్పష్టమైన కార్యాచరణ సూచనలు & బాధ్యులు' },
      { en: 'Rapid response windows for opposition moves', te: 'ప్రత్యర్థి వ్యూహాలకు తక్షణ స్పందన ప్రణాళిక' },
    ],
    visualType: 'memo',
  },
];

/** Comparison Table: One-Time Surveys vs RISE Ongoing Support */
export const COMPARISON_ROWS: {
  dimension: BiText;
  staticPolling: BiText;
  riseAdvantage: BiText;
}[] = [
  {
    dimension: { en: 'Updates', te: 'అప్‌డేట్లు' },
    staticPolling: { en: 'One-time survey report before elections', te: 'ఎన్నికల ముందు ఒకేసారి చేసే సర్వే నివేదిక' },
    riseAdvantage: { en: 'Regular daily, weekly, and monthly tracking', te: 'రోజువారీ, వారపు మరియు నెలవారీ నిరంతర ట్రాకింగ్' },
  },
  {
    dimension: { en: 'Research Depth', te: 'పరిశోధన లోతు' },
    staticPolling: { en: 'General state or district summaries', te: 'సాధారణ రాష్ట్ర లేదా జిల్లా సారాంశాలు' },
    riseAdvantage: { en: 'Assembly, mandal, and booth-level analysis', te: 'అసెంబ్లీ, మండలం మరియు బూత్ స్థాయి విశ్లేషణ' },
  },
  {
    dimension: { en: 'Issue Focus', te: 'సమస్యల గుర్తింపు' },
    staticPolling: { en: 'Broad percentages without local detail', te: 'స్థానిక వివరాలు లేని సాధారణ శాతాలు' },
    riseAdvantage: { en: 'Public-issue mapping based on ground feedback', te: 'క్షేత్రస్థాయి ఫీడ్‌బ్యాక్ ఆధారిత ప్రజా సమస్యల గుర్తింపు' },
  },
  {
    dimension: { en: 'Campaign Support', te: 'ప్రచార మద్దతు' },
    staticPolling: { en: 'Only survey numbers, no follow-up plan', te: 'కేవలం సర్వే సంఖ్యలు మాత్రమే' },
    riseAdvantage: { en: 'Campaign planning, war-room design & monitoring', te: 'ప్రచార ప్రణాళిక, వార్-రూమ్ రూపకల్పన & పర్యవేక్షణ' },
  },
  {
    dimension: { en: 'Privacy', te: 'గోప్యత' },
    staticPolling: { en: 'Reports often shared publicly or broadly', te: 'నివేదికలు చాలాసార్లు బహిరంగంగా పంచుకుంటారు' },
    riseAdvantage: { en: 'Private and confidential client discussions', te: 'పూర్తిగా గోప్యమైన క్లయింట్ చర్చలు & నివేదికలు' },
  },
];

/** Official FAQs */
export const OFFICIAL_FAQS: { q: BiText; a: BiText }[] = [
  {
    q: { en: 'What kind of work does RISE do?', te: 'RISE ఏ రకమైన పనులు చేస్తుంది?' },
    a: {
      en: 'Political research, opinion and ground surveys, constituency profiling, MLA/MP performance reports, opposition analysis, campaign planning, and election war-room management.',
      te: 'రాజకీయ పరిశోధన, అభిప్రాయ & క్షేత్రస్థాయి సర్వేలు, నియోజకవర్గ ప్రొఫైలింగ్, ఎమ్మెల్యే/ఎంపీ పనితీరు నివేదికలు, ప్రతిపక్ష విశ్లేషణ, ప్రచార ప్రణాళిక మరియు వార్-రూమ్ నిర్వహణ.',
    },
  },
  {
    q: { en: 'How is RISE different from regular survey agencies?', te: 'సాధారణ సర్వే ఏజెన్సీల కంటే RISE ఎలా భిన్నంగా ఉంటుంది?' },
    a: {
      en: 'Instead of relying only on one-time pre-election surveys, RISE combines historical election data, ground feedback, public-issue mapping, and regular monitoring.',
      te: 'ఎన్నికల ముందు ఒకేసారి చేసే సర్వేలకే పరిమితం కాకుండా, గత ఎన్నికల డేటా, క్షేత్రస్థాయి ఫీడ్‌బ్యాక్, ప్రజా సమస్యల గుర్తింపు మరియు నిరంతర పర్యవేక్షణను అందిస్తుంది.',
    },
  },
  {
    q: { en: 'What levels do you study?', te: 'మీరు ఏ స్థాయిలలో విశ్లేషణ చేస్తారు?' },
    a: {
      en: 'Five levels: State, Parliamentary Constituency, Assembly Constituency, Booth, and Voter Sentiment.',
      te: 'ఐదు స్థాయిలు: రాష్ట్రం, పార్లమెంట్ నియోజకవర్గం, అసెంబ్లీ నియోజకవర్గం, బూత్ మరియు ఓటర్ల అభిప్రాయం.',
    },
  },
  {
    q: { en: 'Which states do you work in?', te: 'మీరు ఏ రాష్ట్రాలలో సేవలు అందిస్తారు?' },
    a: {
      en: 'Our documented election research covers Andhra Pradesh, Telangana, and Karnataka, and we also welcome inquiries for Tamil Nadu, Delhi, and Maharashtra.',
      te: 'మా ఎన్నికల పరిశోధన అనుభవం ఆంధ్రప్రదేశ్, తెలంగాణ మరియు కర్ణాటకలలో ఉంది; తమిళనాడు, ఢిల్లీ మరియు మహారాష్ట్రలలో కూడా సేవలకు అందుబాటులో ఉన్నాం.',
    },
  },
  {
    q: { en: 'Is our discussion kept private?', te: 'మా చర్చలు గోప్యంగా ఉంచబడతాయా?' },
    a: {
      en: 'Yes. All constituency research, reports, and leadership discussions are handled privately and confidentially.',
      te: 'అవును. అన్ని నియోజకవర్గ పరిశోధనలు, నివేదికలు మరియు నాయకత్వ చర్చలు పూర్తిగా గోప్యంగా ఉంచబడతాయి.',
    },
  },
];

/** Founder & RISE Group Footprint */
export const FOUNDER_DATA = {
  name: { en: 'Dr. Praveen Pullata', te: 'డా. ప్రవీణ్ పుల్లట' },
  role: {
    en: 'Chairman & Managing Director, RISE Group · Founder, RISE Political Research & Analysis',
    te: 'చైర్మన్ & మేనేజింగ్ డైరెక్టర్, RISE గ్రూప్ · వ్యవస్థాపకులు, RISE పొలిటికల్ రీసెర్చ్ & అనాలిసిస్',
  },
  portraitCutout: '/images/client/praveen-pullata-cutout.png',
  portraitSquare: '/images/client/praveen-pullata.jpg',
  quote: {
    en: 'People first. Data before assumptions. Ground reality before perception. Performance before publicity.',
    te: 'ప్రజలే ప్రథమం. ఊహాగానాల కంటే డేటా. భావనల కంటే క్షేత్రస్థాయి వాస్తవం. ప్రచారం కంటే పనితీరు.',
  },
  bio: [
    {
      en: 'Dr. Praveen Pullata serves as Chairman and Managing Director of RISE Group, Founder of RISE Political Research and Analysis, and Chief Political Strategy and Election Management Consultant.',
      te: 'డా. ప్రవీణ్ పుల్లట RISE గ్రూప్ చైర్మన్ మరియు మేనేజింగ్ డైరెక్టర్, RISE పొలిటికల్ రీసెర్చ్ & అనాలిసిస్ వ్యవస్థాపకులు మరియు ముఖ్య ఎన్నికల వ్యూహకర్త.',
    },
    {
      en: 'Transitioning from journalism into structured electoral science, he specialises in psephology, constituency profiling, booth-level research, candidate assessment, survey frameworks and election war rooms across Andhra Pradesh, Telangana, Tamil Nadu and Karnataka.',
      te: 'జర్నలిజం నుండి ఎన్నికల శాస్త్ర రంగంలోకి అడుగుపెట్టిన ఆయన, ఆంధ్రప్రదేశ్, తెలంగాణ, తమిళనాడు మరియు కర్ణాటకలలో సెఫాలజీ, నియోజకవర్గ ప్రొఫైలింగ్, బూత్ స్థాయి పరిశోధన, అభ్యర్థి మూల్యాంకనం మరియు ఎన్నికల వార్ రూమ్‌లలో నిపుణులు.',
    },
  ],
  coreValues: [
    { en: 'People First', te: 'ప్రజలే ప్రథమం' },
    { en: 'Data Before Assumptions', te: 'ఊహాగానాల కంటే డేటా' },
    { en: 'Ground Reality Before Perception', te: 'భావనల కంటే వాస్తవం' },
    { en: 'Performance Before Publicity', te: 'ప్రచారం కంటే పనితీరు' },
  ],
  riseGroupFootprint: [
    {
      title: { en: 'RISE Wellness (NIVAM Ayurvedic Wellness)', te: 'RISE వెల్నెస్ (నివామ్ ఆయుర్వేద వెల్నెస్)' },
      desc: { en: 'Preventive healthcare and wellness initiatives anchored in community trust.', te: 'ప్రజారోగ్య మరియు సంక్షేమ కార్యక్రమాలు.' },
      sources: [
        {
          label: 'The Hans India',
          url: 'https://www.thehansindia.com/business/nivam-ayurvedic-wellness-centre-opened-in-gachibowli-941376',
          tag: { en: '31 Jan 2025', te: '31 జన 2025' },
          tier: 'press' as const,
        },
        {
          label: 'The Tribune',
          url: 'https://www.tribuneindia.com/news/business/national-recognition-for-dr-praveen-pullata-nivam-wellness-wins-indias-leading-ayurveda-wellness-brand-award/',
          tag: { en: 'PR Release', te: 'PR విడుదల' },
          tier: 'syndicated' as const,
        },
      ],
    },
    {
      title: { en: 'RISE Eco Village', te: 'RISE ఎకో విలేజ్' },
      desc: { en: 'Rural tourism and sustainable agriculture development initiatives.', te: 'గ్రామీణ పర్యాటకం మరియు స్థిరమైన వ్యవసాయ అభివృద్ధి.' },
      sources: [] as SourceLink[],
    },
    {
      title: { en: 'RISE Education Initiatives (RISE Global Campus)', te: 'RISE విద్యా కార్యక్రమాలు (RISE గ్లోబల్ క్యాంపస్)' },
      desc: { en: 'Educational outreach, capacity building, and future leadership pathways in Srikakulam.', te: 'శ్రీకాకుళంలో విద్యా వ్యాప్తి మరియు నైపుణ్య అభివృద్ధి కార్యక్రమాలు.' },
      sources: [
        {
          label: 'HMTV Live',
          url: 'https://www.hmtvlive.com/telugu-news/srikakulam/minister-atchannaidu-unveils-rise-global-campus-logo-in-ichchapuram-185828',
          tag: { en: 'Ichchapuram', te: 'ఇచ్ఛాపురం' },
          tier: 'press' as const,
        },
      ],
    },
  ],
};

/** Authentic Client Award Photos already verified & stored locally */
export const AWARDS_GALLERY = [
  {
    id: 'award-wbr-cert',
    image: '/images/awards/world-book-records-cert-2025.jpg',
    caption: {
      en: 'World Book of Records (London) — Certificate, Medal & Trophy, Dubai 2025',
      te: 'వరల్డ్ బుక్ ఆఫ్ రికార్డ్స్ (లండన్) — ధృవపత్రం, పతకం & ట్రోఫీ, దుబాయ్ 2025',
    },
    description: {
      en: 'International citation recognising Dr. Praveen Pullata’s large-scale electoral analytics and constituency survey research across South India.',
      te: 'దక్షిణ భారతదేశంలో భారీ స్థాయి ఎన్నికల విశ్లేషణలు మరియు నియోజకవర్గ సర్వే పరిశోధనలకు లభించిన అంతర్జాతీయ గుర్తింపు.',
    },
    location: { en: 'Dubai, UAE', te: 'దుబాయ్, యూఏఈ' },
    date: '2025',
    contain: true,
  },
  {
    id: 'award-wbr-stage',
    image: '/images/awards/world-book-records-stage-2025.jpg',
    caption: {
      en: 'World Book of Records (London) stage presentation, Dubai 2025',
      te: 'దుబాయ్ 2025 వేదికపై వరల్డ్ బుక్ ఆఫ్ రికార్డ్స్ పురస్కార ప్రదానం',
    },
    description: {
      en: 'Presented at the 2025 international excellence summit honouring data-driven public opinion research and strategic leadership.',
      te: 'డేటా-ఆధారిత ప్రజాభిప్రాయ పరిశోధన మరియు వ్యూహాత్మక నాయకత్వానికి 2025 అంతర్జాతీయ వేడుకలో ప్రదానం చేయబడింది.',
    },
    location: { en: 'Dubai, UAE', te: 'దుబాయ్, యూఏఈ' },
    date: '2025',
    contain: false,
  },
  {
    id: 'award-et-stage',
    image: '/images/awards/et-leadership-stage-2025.jpg',
    caption: {
      en: 'Economic Times Leadership Excellence Awards 2025 (North) — Stage presentation',
      te: 'ET లీడర్‌షిప్ ఎక్సలెన్స్ అవార్డ్స్ 2025 — పురస్కార ప్రదానం',
    },
    description: {
      en: 'Awarded at the Economic Times summit in Dehradun for building institutional credibility in political consulting and research.',
      te: 'రాజకీయ సలహా మరియు పరిశోధన రంగంలో విశ్వసనీయమైన సేవలకు డెహ్రాడూన్ ET వేదికపై గౌరవం లభించింది.',
    },
    location: { en: 'Hyatt Regency, Dehradun', te: 'హయత్ రీజెన్సీ, డెహ్రాడూన్' },
    date: '21 Dec 2025',
    contain: false,
  },
  {
    id: 'award-et-trophy',
    image: '/images/awards/et-leadership-trophy-2025.jpg',
    caption: {
      en: 'Dr. Praveen Pullata with ET Leadership Excellence Awards 2025 trophy',
      te: 'ET లీడర్‌షిప్ ఎక్సలెన్స్ అవార్డ్స్ 2025 ట్రోఫీతో డా. ప్రవీణ్ పుల్లట',
    },
    description: {
      en: 'Recognising disciplined, evidence-based advisory leadership across multi-state election strategy and constituency diagnostics.',
      te: 'బహుళ రాష్ట్రాల ఎన్నికల వ్యూహం మరియు నియోజకవర్గ నిఘాలో ఆధారిత నాయకత్వానికి దక్కిన జాతీయ గుర్తింపు.',
    },
    location: { en: 'Hyatt Regency, Dehradun', te: 'హయత్ రీజెన్సీ, డెహ్రాడూన్' },
    date: '21 Dec 2025',
    contain: false,
  },
  {
    id: 'award-bharat-vibhushan',
    image: '/images/awards/bharat-vibhushan-puraskar.jpg',
    caption: {
      en: 'Bharat Vibhushan Puraskar honour presented at ICSRR ceremony',
      te: 'ICSRR వేడుకలో భారత్ విభూషణ్ పురస్కార సత్కారం',
    },
    description: {
      en: 'Honouring impactful contributions to public affairs research, strategic governance insights, and community-centric outreach.',
      te: 'ప్రజా వ్యవహారాల పరిశోధన, వ్యూహాత్మక పాలన విశ్లేషణలు మరియు సామాజిక సేవలకు గుర్తింపుగా అందజేసిన పురస్కారం.',
    },
    location: { en: 'New Delhi, India', te: 'న్యూఢిల్లీ, భారతదేశం' },
    date: 'Ceremony Archive',
    contain: false,
  },
  {
    id: 'award-et-now',
    image: '/images/awards/et-now-award-ceremony.jpg',
    caption: {
      en: 'Citation & medal honour featured on ET NOW',
      te: 'ET NOW వేదికపై పతకం & ప్రశంసా పత్రం సత్కారం',
    },
    description: {
      en: 'Featured recognition celebrating excellence in leadership, analytical precision, and strategic consulting impact.',
      te: 'నాయకత్వ ప్రతిభ, విశ్లేషణ ఖచ్చితత్వం మరియు వ్యూహాత్మక సలహా ప్రభావానికి లభించిన ప్రశంస.',
    },
    location: { en: 'India', te: 'భారతదేశం' },
    date: 'Ceremony Archive',
    contain: false,
  },
];

/** Verified external press articles (no party-flag images used) */
export const VERIFIED_PRESS = [
  {
    id: 'press-wbr',
    outlet: 'Daily Excelsior',
    date: '25 Jan 2025',
    dateTe: '25 జన 2025',
    title: {
      en: 'Dr. Praveen Pullata enters the World Book of Records',
      te: 'వరల్డ్ బుక్ ఆఫ్ రికార్డ్స్‌లో డా. ప్రవీణ్ పుల్లట',
    },
    summary: {
      en: 'Coverage of Dr. Praveen Pullata’s induction into the World Book of Records (UK) for election survey analytics.',
      te: 'ఎన్నికల సర్వే విశ్లేషణలలో కృషికి వరల్డ్ బుక్ ఆఫ్ రికార్డ్స్ గుర్తింపు.',
    },
    note: {
      en: 'Note: Original Daily Excelsior page carries a PNN syndicated press-release disclaimer.',
      te: 'గమనిక: అసలు కథనం PNN ప్రెస్ రిలీజ్ అరేంజ్‌మెంట్ కింద ప్రచురించబడింది.',
    },
    image: '/images/awards/world-book-records-stage-2025.jpg',
    url: 'https://www.dailyexcelsior.com/dr-praveen-pullata-enters-the-world-book-of-records/',
  },
  {
    id: 'press-oneindia-mla',
    outlet: 'OneIndia Telugu',
    date: '15 Jun 2026',
    dateTe: '15 జూన్ 2026',
    title: {
      en: 'RISE Survey 2026: Andhra Pradesh Top 10 Performing MLAs',
      te: 'RISE సర్వే 2026: ఏపీలో టాప్ 10 పనితీరు ఎమ్మెల్యేలు',
    },
    summary: {
      en: 'Statewide constituency evaluation ranking Vijayawada East MLA Gadde Rama Mohan first on leadership and public service.',
      te: 'విజయవాడ తూర్పు ఎమ్మెల్యే గద్దె రామ్మోహన్‌కు ప్రథమ స్థానం లభించిన రాష్ట్రస్థాయి సర్వే.',
    },
    image: '/images/media/oneindia_mla.jpg',
    url: 'https://telugu.oneindia.com/news/andhra-pradesh/rise-survey-2026-top-10-performing-mlas-of-andhra-pradesh-announced-gadde-rama-mohan-ranks-first-492141.html',
  },
  {
    id: 'press-founder-mag',
    outlet: 'Founder Magazine',
    date: '10 Jul 2024',
    dateTe: '10 జులై 2024',
    title: {
      en: 'Crafting Political Success: The Rise of Praveen Pullata',
      te: 'రాజకీయ వ్యూహాలలో RISE & ప్రవీణ్ పుల్లట ప్రస్థానం',
    },
    summary: {
      en: 'Profile chronicling RISE’s transition from journalism roots into structured political strategy and campaign analytics.',
      te: 'జర్నలిజం నుండి వ్యూహాత్మక రాజకీయ పరిశోధనా సంస్థగా RISE ప్రయాణం.',
    },
    image: '/images/media/foundermag.jpg',
    url: 'https://foundermagazine.in/crafting-political-success-the-rise-of-praveen-pullata/',
  },
  {
    id: 'press-asiaconnect',
    outlet: 'AsiaConnect Magazine',
    date: '10 Jul 2024',
    dateTe: '10 జులై 2024',
    title: {
      en: 'Mastering Political Landscapes: RISE & Praveen Pullata',
      te: 'రాజకీయ వ్యూహాల్లో RISE & ప్రవీణ్ పుల్లట విజయగాథ',
    },
    summary: {
      en: 'Executive feature highlighting data-driven campaign consultancy and 2022–2024 industry recognition.',
      te: 'డేటా ఆధారిత కన్సల్టింగ్ మరియు 2022–2024 మధ్య లభించిన పురస్కారాలు.',
    },
    image: '/images/media/asiaconnect.jpg',
    url: 'https://asiaconnectmagazine.com/mastering-political-landscapes-the-success-story-of-praveen-pullata/',
  },
  {
    id: 'press-hmtv-sompeta',
    outlet: 'HMTV Live',
    date: '01 Dec 2026',
    dateTe: '01 డిసెం 2026',
    title: {
      en: 'Free mega cancer screening camp in Sompeta, Srikakulam',
      te: 'సోంపేటలో ఉచిత మెగా క్యాన్సర్ స్క్రీనింగ్ శిబిరం',
    },
    summary: {
      en: 'Joint healthcare outreach by RISE and Mahatma Gandhi Cancer Hospital deploying a 15-member medical team at Sompeta Government Hospital.',
      te: 'మహాత్మా గాంధీ క్యాన్సర్ ఆసుపత్రి సహకారంతో 15 మంది ప్రత్యేక వైద్య బృందం సేవలందించిన ఉచిత వైద్య శిబిరం.',
    },
    image: '/images/media/hmtv_sompeta.jpg',
    url: 'https://assets.hmtvlive.com/telugu-news/srikakulam/free-mega-cancer-screening-camp-for-women-and-men-219430',
  },
  {
    id: 'press-oneindia-tuni',
    outlet: 'OneIndia Telugu',
    date: '23 Oct 2025',
    dateTe: '23 అక్టో 2025',
    title: {
      en: 'Non-Partisan Public Safety Appeal to CM Chandrababu Naidu (Tuni & Kandukuru)',
      te: 'తుని & కందుకూరు ఘటనలపై సీఎం చంద్రబాబుకు డా. ప్రవీణ్ పుల్లట పక్షపాతరహిత సూచన',
    },
    summary: {
      en: 'Public statement urging non-political administrative action on women’s safety and law & order — demonstrating RISE’s independent civic stance.',
      te: 'రాజకీయాలకు అతీతంగా మహిళల భద్రత మరియు శాంతిభద్రతలపై తక్షణ చర్యలు కోరుతూ చేసిన బహిరంగ విజ్ఞప్తి.',
    },
    image: '/images/media/oneindia_tuni.jpg',
    url: 'https://telugu.oneindia.com/news/andhra-pradesh/survey-expert-praveen-pullata-key-suggestion-to-cm-chandrababu-on-tuni-kandukuru-incidents-457153.html',
  },
  {
    id: 'press-oktelugu-eg',
    outlet: 'OK Telugu',
    date: '07 Oct 2026',
    dateTe: '07 అక్టో 2026',
    title: {
      en: 'RISE Survey: AP Local Body Elections — East Godavari Zone Mapping',
      te: 'RISE సర్వే: ఏపీ స్థానిక సంస్థల ఎన్నికలు — ఉమ్మడి తూర్పు గోదావరి విశ్లేషణ',
    },
    summary: {
      en: 'Constituency-by-constituency risk, safe, and mixed-zone assessment across Konaseema, East Godavari, and Kakinada ahead of local body polls.',
      te: 'కోనసీమ, తూర్పు గోదావరి & కాకినాడ జిల్లాల్లో రిస్క్, సేఫ్ మరియు మిక్స్‌డ్ జోన్ల వారీగా RISE సర్వే విశ్లేషణ.',
    },
    image: '/images/media/oktelugu_eg.jpg',
    url: 'https://oktelugu.com/andhra-pradesh/ap-local-body-elections-rise-praveen-pullata-east-godavari-survey-644176.html',
  },
];

/** Curated key statements extracted from the 3 client-supplied press URLs */
export const PRESS_STATEMENTS: {
  id: string;
  outlet: string;
  date: string;
  tag: BiText;
  headline: BiText;
  quote: BiText;
  image: string;
  url: string;
  tier: 'press' | 'syndicated';
  note?: BiText;
}[] = [
  {
    id: 'stmt-wbr',
    outlet: 'Daily Excelsior',
    date: '25 Jan 2025',
    tag: { en: 'World Book of Records', te: 'వరల్డ్ బుక్ ఆఫ్ రికార్డ్స్' },
    headline: {
      en: 'Inducted into World Book of Records (UK) for Psephology & Analytics',
      te: 'ఎన్నికల పరిశోధనలో కృషికి వరల్డ్ బుక్ ఆఫ్ రికార్డ్స్ (UK) గుర్తింపు',
    },
    quote: {
      en: 'Supported by over 18,000 pages of data analytics, Dr. Praveen Pullata called the World Book of Records recognition “a rare honor and a responsibility to uphold.”',
      te: '18,000+ పేజీల డేటా విశ్లేషణ ఆధారితంగా లభించిన ఈ గుర్తింపును “అరుదైన గౌరవం మరియు నిలబెట్టుకోవాల్సిన బాధ్యత”గా డా. ప్రవీణ్ పుల్లట పేర్కొన్నారు.',
    },
    image: '/images/awards/world-book-records-stage-2025.jpg',
    url: 'https://www.dailyexcelsior.com/dr-praveen-pullata-enters-the-world-book-of-records/amp',
    tier: 'syndicated',
    note: {
      en: 'Source note: Published under Daily Excelsior’s PNN syndicated press-release arrangement.',
      te: 'గమనిక: ఇది PNN సిండికేటెడ్ ప్రెస్ రిలీజ్ కింద ప్రచురించబడింది.',
    },
  },
  {
    id: 'stmt-oneindia-tuni',
    outlet: 'OneIndia Telugu',
    date: '23 Oct 2025',
    tag: { en: 'Non-Partisan Public Voice', te: 'పక్షపాతరహిత స్పందన' },
    headline: {
      en: 'Direct Civic Appeal to CM Chandrababu Naidu on Public Safety',
      te: 'తుని & కందుకూరు ఘటనలపై సీఎం చంద్రబాబుకు కీలక సూచన',
    },
    quote: {
      en: '“Non-Political and a Responsible Post — please examine this beyond party lines. As a citizen of Andhra Pradesh, this is the moment to act.”',
      te: '“రాజకీయాలకు అతీతంగా పరిశీలించండి. ఆంధ్రప్రదేశ్ పౌరునిగా స్పందించాల్సిన సమయం ఇదే.”',
    },
    image: '/images/media/oneindia_tuni.jpg',
    url: 'https://telugu.oneindia.com/news/andhra-pradesh/survey-expert-praveen-pullata-key-suggestion-to-cm-chandrababu-on-tuni-kandukuru-incidents-457153.html',
    tier: 'press',
  },
  {
    id: 'stmt-oktelugu-eg',
    outlet: 'OK Telugu',
    date: '07 Oct 2026',
    tag: { en: 'Zone-Wise Election Survey', te: 'జోన్-వారీ సర్వే' },
    headline: {
      en: 'RISE Local Body Survey: Risk, Safe & Mixed Zones in East Godavari',
      te: 'ఉమ్మడి తూర్పు గోదావరిలో రిస్క్ & సేఫ్ జోన్లపై RISE సర్వే',
    },
    quote: {
      en: 'Mapped Konaseema, East Godavari, and Kakinada into Risk, Safe, and Mixed zones ahead of local body elections — flagging Razole, P. Gannavaram, and Ramachandrapuram as high-competition seats.',
      te: 'కోనసీమ, తూర్పు గోదావరి & కాకినాడ జిల్లాలలో రాజోలు, పి. గన్నవరం, రామచంద్రాపురం సహా నియోజకవర్గాలను రిస్క్, సేఫ్ మరియు మిక్స్‌డ్ జోన్లుగా వర్గీకరించిన RISE సర్వే.',
    },
    image: '/images/media/oktelugu_eg.jpg',
    url: 'https://oktelugu.com/andhra-pradesh/ap-local-body-elections-rise-praveen-pullata-east-godavari-survey-644176.html',
    tier: 'press',
  },
];

/** Top 10 Performing MLAs reported in OneIndia Telugu (15 Jun 2026) */
export const SURVEY_TOP_10_MLAS = [
  { rank: 1, name: 'Gadde Rama Mohan', nameTe: 'గద్దె రామ్మోహన్', constituency: 'Vijayawada East', constituencyTe: 'విజయవాడ తూర్పు' },
  { rank: 2, name: 'Kotamreddy Sridhar Reddy', nameTe: 'కోటంరెడ్డి శ్రీధర్ రెడ్డి', constituency: 'Nellore Rural', constituencyTe: 'నెల్లూరు రూరల్' },
  { rank: 3, name: 'Nimmala Rama Naidu', nameTe: 'నిమ్మల రామానాయుడు', constituency: 'Palakollu', constituencyTe: 'పాలకొల్లు', note: 'Minister' },
  { rank: 4, name: 'Maddipati Venkataraju', nameTe: 'మద్దిపాటి వెంకటరాజు', constituency: 'Gopalapuram', constituencyTe: 'గోపాలపురం' },
  { rank: 5, name: 'Palla Srinivas', nameTe: 'పల్లా శ్రీనివాస్', constituency: 'Gajuwaka', constituencyTe: 'గాజువాక' },
  { rank: 6, name: 'K. Venkata Prasad', nameTe: 'కె. వెంకట ప్రసాద్', constituency: 'Kadiri', constituencyTe: 'కదిరి' },
  { rank: 7, name: 'Sujana Chowdary', nameTe: 'సుజనా చౌదరి', constituency: 'Vijayawada West', constituencyTe: 'విజయవాడ పశ్చిమ' },
  { rank: 8, name: 'Nandamuri Balakrishna', nameTe: 'నందమూరి బాలకృష్ణ', constituency: 'Hindupur', constituencyTe: 'హిందూపురం' },
  { rank: 9, name: 'Baby Nayana', nameTe: 'బేబీ నాయన', constituency: 'Bobbili', constituencyTe: 'బొబ్బిలి' },
  { rank: 10, name: 'Yarapathineni Srinivas', nameTe: 'యరపతినేని శ్రీనివాస్', constituency: 'Gurazala', constituencyTe: 'గురజాల' },
];

/** MCA-Registered Corporate Records */
export const MCA_RECORDS = [
  {
    name: 'RYT Research and Rise Private Limited',
    cin: 'U42900AP2023PTC112392',
    incorporated: '16 Sep 2023',
    roc: 'ROC Vijayawada · AP',
    url: 'https://www.zaubacorp.com/RYT-RESEARCH-AND-RISE-PRIVATE-LIMITED-U42900AP2023PTC112392',
  },
  {
    name: 'RISE Good Soul Private Limited',
    cin: 'U56290TS2024PTC191588',
    incorporated: '30 Nov 2024',
    roc: 'ROC Hyderabad · TS',
    url: 'https://www.indiafilings.com/search/rise-good-soul-private-limited-cin-U56290TS2024PTC191588',
  },
  {
    name: 'RISE Wellness Private Limited',
    cin: 'U86100AP2024PTC116191',
    incorporated: '30 Sep 2024',
    roc: 'ROC Vijayawada · AP',
    url: 'https://www.indiafilings.com/search/rise-wellness-private-limited-cin-U86100AP2024PTC116191',
  },
];

/** Verified Public Srikakulam District Initiatives */
export const SRIKAKULAM_INITIATIVES: {
  id: string;
  location: BiText;
  date: string;
  title: BiText;
  summary: BiText;
  image?: string;
  sourceLabel: string;
  sourceUrl: string;
}[] = [
  {
    id: 'skl-global-campus',
    location: { en: 'Ichchapuram, Srikakulam', te: 'ఇచ్ఛాపురం, శ్రీకాకుళం' },
    date: '15 Sep 2026',
    title: {
      en: 'RISE Global Campus Logo Unveiled by Minister Kinjarapu Atchannaidu',
      te: 'ఇచ్ఛాపురంలో RISE గ్లోబల్ క్యాంపస్ లోగోను ఆవిష్కరించిన మంత్రి అచ్చెన్నాయుడు',
    },
    summary: {
      en: 'Regional educational expansion promoted under Sankari Educational Society led by Dr. Praveen Pullata, covered independently by HMTV Live.',
      te: 'డా. ప్రవీణ్ పుల్లట నేతృత్వంలోని శంకరి ఎడ్యుకేషనల్ సొసైటీ ద్వారా ఏర్పాటు చేస్తున్న RISE గ్లోబల్ క్యాంపస్‌కు HMTV లైవ్ కవరేజ్.',
    },
    sourceLabel: 'HMTV Live',
    sourceUrl:
      'https://www.hmtvlive.com/telugu-news/srikakulam/minister-atchannaidu-unveils-rise-global-campus-logo-in-ichchapuram-185828',
  },
  {
    id: 'skl-sompeta-camp',
    location: { en: 'Sompeta Govt. Hospital, Srikakulam', te: 'సోంపేట ప్రభుత్వ ఆసుపత్రి, శ్రీకాకుళం' },
    date: '01 Dec 2026',
    title: {
      en: 'Free Mega Cancer Screening Camp — Joint Outreach with Mahatma Gandhi Cancer Hospital',
      te: 'మహాత్మా గాంధీ క్యాన్సర్ ఆసుపత్రితో ఉచిత మెగా క్యాన్సర్ స్క్రీనింగ్ శిబిరం',
    },
    summary: {
      en: '15-member specialized medical team delivering free breast, cervical, Pap smear, and oral cancer screenings at Sompeta Government Hospital; Dr. Bendalam Ashok attended as chief guest.',
      te: '15 మంది వైద్య నిపుణుల బృందంతో మహిళలు & పురుషులకు ఉచిత క్యాన్సర్ స్క్రీనింగ్ సేవలు; ముఖ్య అతిథిగా డా. బెందాళం అశోక్.',
    },
    image: '/images/media/hmtv_sompeta.jpg',
    sourceLabel: 'HMTV Live',
    sourceUrl:
      'https://assets.hmtvlive.com/telugu-news/srikakulam/free-mega-cancer-screening-camp-for-women-and-men-219430',
  },
];

/** Unified Public Verification Ledger (single source of truth for /verification) */
export interface LedgerRecord {
  id: string;
  group: 'official' | 'srikakulam' | 'press' | 'syndicated';
  tier: 'official' | 'press' | 'syndicated';
  status: 'verified' | 'partial' | 'context';
  title: BiText;
  claimNote: BiText;
  sourceName: string;
  date: string;
  url: string;
}

export const VERIFICATION_LEDGER: LedgerRecord[] = [
  {
    id: 'led-eci-gajuwaka',
    group: 'official',
    tier: 'official',
    status: 'verified',
    title: {
      en: 'Gajuwaka 2024 Result & #1 Highest Margin in AP (95,235 Votes)',
      te: 'గాజువాక 2024 ఫలితం & ఏపీ అత్యధిక మెజారిటీ (95,235 ఓట్లు)',
    },
    claimNote: {
      en: 'Official Election Commission of India statistical report verifying Palla Srinivasa Rao (TDP) won by 95,235 votes across 175 AP assembly seats.',
      te: 'పల్లా శ్రీనివాసరావు (TDP) 95,235 ఓట్ల మెజారిటీతో గెలిచినట్లు ECI అధికారిక గణాంక నివేదిక నిర్ధారిస్తుంది.',
    },
    sourceName: 'Election Commission of India (PDF)',
    date: '2024',
    url: 'https://www.eci.gov.in/eci-backend/public/all_files/AE-2024-statistical-report-AP/8-Constituency-Data-Summery-Report.pdf',
  },
  {
    id: 'led-mca-ryt',
    group: 'official',
    tier: 'official',
    status: 'verified',
    title: {
      en: 'RYT Research and Rise Pvt. Ltd. (CIN U42900AP2023PTC112392)',
      te: 'RYT రీసెర్చ్ అండ్ రైజ్ ప్రై. లి. (MCA రిజిస్ట్రేషన్)',
    },
    claimNote: {
      en: 'Corporate registration incorporated 16 Sep 2023 under ROC Vijayawada, Andhra Pradesh.',
      te: 'ROC విజయవాడ పరిధిలో 16 సెప్టెంబర్ 2023న నమోదు అయిన సంస్థ.',
    },
    sourceName: 'ZaubaCorp (MCA Registry)',
    date: '16 Sep 2023',
    url: 'https://www.zaubacorp.com/RYT-RESEARCH-AND-RISE-PRIVATE-LIMITED-U42900AP2023PTC112392',
  },
  {
    id: 'led-mca-wellness',
    group: 'official',
    tier: 'official',
    status: 'verified',
    title: {
      en: 'RISE Wellness Pvt. Ltd. (CIN U86100AP2024PTC116191)',
      te: 'RISE వెల్నెస్ ప్రై. లి. (MCA రిజిస్ట్రేషన్)',
    },
    claimNote: {
      en: 'Corporate registration incorporated 30 Sep 2024 under ROC Vijayawada, Andhra Pradesh.',
      te: 'ROC విజయవాడ పరిధిలో 30 సెప్టెంబర్ 2024న నమోదు అయిన సంస్థ.',
    },
    sourceName: 'IndiaFilings (MCA Registry)',
    date: '30 Sep 2024',
    url: 'https://www.indiafilings.com/search/rise-wellness-private-limited-cin-U86100AP2024PTC116191',
  },
  {
    id: 'led-mca-goodsoul',
    group: 'official',
    tier: 'official',
    status: 'verified',
    title: {
      en: 'RISE Good Soul Pvt. Ltd. (CIN U56290TS2024PTC191588)',
      te: 'RISE గుడ్ సోల్ ప్రై. లి. (MCA రిజిస్ట్రేషన్)',
    },
    claimNote: {
      en: 'Corporate registration incorporated 30 Nov 2024 under ROC Hyderabad, Telangana.',
      te: 'ROC హైదరాబాద్ పరిధిలో 30 నవంబర్ 2024న నమోదు అయిన సంస్థ.',
    },
    sourceName: 'IndiaFilings (MCA Registry)',
    date: '30 Nov 2024',
    url: 'https://www.indiafilings.com/search/rise-good-soul-private-limited-cin-U56290TS2024PTC191588',
  },
  {
    id: 'led-skl-campus',
    group: 'srikakulam',
    tier: 'press',
    status: 'verified',
    title: {
      en: 'RISE Global Campus Logo Unveiled — Ichchapuram, Srikakulam',
      te: 'RISE గ్లోబల్ క్యాంపస్ లోగో ఆవిష్కరణ — ఇచ్ఛాపురం, శ్రీకాకుళం',
    },
    claimNote: {
      en: 'Independent Telugu news coverage documenting AP Minister Kinjarapu Atchannaidu unveiling RISE Global Campus branding.',
      te: 'మంత్రి అచ్చెన్నాయుడు చేతుల మీదుగా లోగో ఆవిష్కరణపై HMTV లైవ్ కథనం.',
    },
    sourceName: 'HMTV Live',
    date: '15 Sep 2026',
    url: 'https://www.hmtvlive.com/telugu-news/srikakulam/minister-atchannaidu-unveils-rise-global-campus-logo-in-ichchapuram-185828',
  },
  {
    id: 'led-skl-sompeta',
    group: 'srikakulam',
    tier: 'press',
    status: 'verified',
    title: {
      en: 'Free Mega Cancer Screening Camp — Sompeta, Srikakulam',
      te: 'ఉచిత మెగా క్యాన్సర్ స్క్రీనింగ్ శిబిరం — సోంపేట, శ్రీకాకుళం',
    },
    claimNote: {
      en: '15-member specialized medical team deployed jointly with Mahatma Gandhi Cancer Hospital at Sompeta Govt. Hospital.',
      te: 'మహాత్మా గాంధీ క్యాన్సర్ ఆసుపత్రితో సంయుక్తంగా నిర్వహించిన ఉచిత వైద్య శిబిరంపై HMTV లైవ్ కథనం.',
    },
    sourceName: 'HMTV Live',
    date: '01 Dec 2026',
    url: 'https://assets.hmtvlive.com/telugu-news/srikakulam/free-mega-cancer-screening-camp-for-women-and-men-219430',
  },
  {
    id: 'led-hans-nivam',
    group: 'srikakulam',
    tier: 'press',
    status: 'verified',
    title: {
      en: 'NIVAM Ayurvedic Wellness Centre Launched in Gachibowli, Hyderabad',
      te: 'గచ్చిబౌలిలో నివామ్ ఆయుర్వేద వెల్నెస్ సెంటర్ ప్రారంభం',
    },
    claimNote: {
      en: 'Business press report confirming the launch of NIVAM Ayurvedic Wellness under Rise Wellness Pvt. Ltd.',
      te: 'RISE వెల్నెస్ ఆధ్వర్యంలో నివామ్ వెల్నెస్ ప్రారంభంపై ది హన్స్ ఇండియా కథనం.',
    },
    sourceName: 'The Hans India',
    date: '31 Jan 2025',
    url: 'https://www.thehansindia.com/business/nivam-ayurvedic-wellness-centre-opened-in-gachibowli-941376',
  },
  {
    id: 'led-dc-margins',
    group: 'press',
    tier: 'press',
    status: 'verified',
    title: {
      en: 'AP 2024 Top Assembly Margins — Gajuwaka #1 Verification',
      te: '2024 ఏపీ టాప్ అసెంబ్లీ మెజారిటీలు — గాజువాక ప్రథమ స్థానం',
    },
    claimNote: {
      en: 'Mainstream newspaper report corroborating top winning margins across Andhra Pradesh 2024 assembly seats.',
      te: '2024 ఏపీ ఎన్నికల అత్యధిక మెజారిటీల జాబితాపై డెక్కన్ క్రానికల్ కథనం.',
    },
    sourceName: 'Deccan Chronicle',
    date: 'Jun 2024',
    url: 'https://www.deccanchronicle.com/news/politics/pawan-and-lokesh-in-top-10-majorities-jagan-in-20th-place-and-naidu-at-36th-slot-897877',
  },
  {
    id: 'led-oneindia-top10',
    group: 'press',
    tier: 'press',
    status: 'verified',
    title: {
      en: 'RISE Survey 2026: AP Top 10 Performing MLAs',
      te: 'RISE సర్వే 2026: ఏపీ టాప్ 10 పనితీరు ఎమ్మెల్యేలు',
    },
    claimNote: {
      en: 'Published ranking naming Vijayawada East MLA Gadde Rama Mohan first in statewide constituency evaluation.',
      te: 'విజయవాడ తూర్పు ఎమ్మెల్యే గద్దె రామ్మోహన్‌కు ప్రథమ స్థానం లభించిన సర్వే కవరేజ్.',
    },
    sourceName: 'OneIndia Telugu',
    date: '15 Jun 2026',
    url: 'https://telugu.oneindia.com/news/andhra-pradesh/rise-survey-2026-top-10-performing-mlas-of-andhra-pradesh-announced-gadde-rama-mohan-ranks-first-492141.html',
  },
  {
    id: 'led-founder-mag',
    group: 'press',
    tier: 'press',
    status: 'verified',
    title: {
      en: 'Founder Profile: Crafting Political Success — The Rise of Praveen Pullata',
      te: 'వ్యవస్థాపకుల ప్రొఫైల్: RISE ప్రస్థానం — డా. ప్రవీణ్ పుల్లట',
    },
    claimNote: {
      en: 'Editorial profile detailing Dr. Praveen Pullata’s transition from journalism into structured electoral research and constituency strategy.',
      te: 'జర్నలిజం నుండి ఎన్నికల పరిశోధన మరియు వ్యూహాత్మక సలహాదారుగా డా. ప్రవీణ్ పుల్లట ప్రస్థానాన్ని వివరించే కథనం.',
    },
    sourceName: 'Founder Magazine',
    date: '10 Jul 2024',
    url: 'https://foundermagazine.in/crafting-political-success-the-rise-of-praveen-pullata/',
  },
  {
    id: 'led-daily-excelsior',
    group: 'syndicated',
    tier: 'syndicated',
    status: 'verified',
    title: {
      en: 'World Book of Records Induction & Political Analytics Profile',
      te: 'వరల్డ్ బుక్ ఆఫ్ రికార్డ్స్ గుర్తింపు & ఎన్నికల విశ్లేషణ ప్రొఫైల్',
    },
    claimNote: {
      en: 'Press release highlighting Dr. Praveen Pullata’s World Book of Records recognition and multi-constituency election advisory work.',
      te: 'వరల్డ్ బుక్ ఆఫ్ రికార్డ్స్ గుర్తింపు మరియు బహుళ నియోజకవర్గాల ఎన్నికల వ్యూహాత్మక కృషిపై ప్రచురించిన ప్రెస్ రిలీజ్.',
    },
    sourceName: 'Daily Excelsior (PNN)',
    date: '25 Jan 2025',
    url: 'https://www.dailyexcelsior.com/dr-praveen-pullata-enters-the-world-book-of-records/',
  },
  {
    id: 'led-tribune-nivam',
    group: 'syndicated',
    tier: 'syndicated',
    status: 'context',
    title: {
      en: 'NIVAM Wellness — ET Business Conclave Recognition (PR Release)',
      te: 'నివామ్ వెల్నెస్ — ET బిజినెస్ కాంక్లేవ్ పురస్కారం (PR విడుదల)',
    },
    claimNote: {
      en: 'Carries syndicated PR disclaimer. Note: distinct from the ET Leadership Excellence Awards 2025 (Dehradun) ceremony photo in RISE’s archive.',
      te: 'సిండికేటెడ్ PR డిస్‌క్లెయిమర్ ఉన్న కథనం. డెహ్రాడూన్ ET 2025 అవార్డ్ ఫోటోకు ఇది వేరు.',
    },
    sourceName: 'The Tribune (PR)',
    date: '18 Jun 2026',
    url: 'https://www.tribuneindia.com/news/business/national-recognition-for-dr-praveen-pullata-nivam-wellness-wins-indias-leading-ayurveda-wellness-brand-award/',
  },
  {
    id: 'led-tribune-et-dehradun',
    group: 'press',
    tier: 'press',
    status: 'context',
    title: {
      en: 'ET Leadership Excellence Awards 2025 — Dehradun Event Confirmation',
      te: 'ET లీడర్‌షిప్ ఎక్సలెన్స్ అవార్డ్స్ 2025 — డెహ్రాడూన్ వేడుక',
    },
    claimNote: {
      en: 'Context link confirming the Dehradun 2025 ET Leadership Excellence Awards took place. Does not publicly list Dr. Pullata by name.',
      te: 'డెహ్రాడూన్‌లో 2025 వేడుక జరిగినట్లు నిర్ధారించే సందర్భ కథనం (డా. పుల్లట పేరు ఇందులో లేదు).',
    },
    sourceName: 'The Tribune',
    date: '2025',
    url: 'https://www.tribuneindia.com/news/business/turning-strategy-into-trust-kheman-kumar-wins-et-leadership-excellence-award-2025/',
  },
  {
    id: 'led-oneindia-tuni',
    group: 'press',
    tier: 'press',
    status: 'verified',
    title: {
      en: 'Non-Partisan Public Safety Appeal on Tuni & Kandukuru Incidents',
      te: 'తుని & కందుకూరు ఘటనలపై సీఎంకు పక్షపాతరహిత విజ్ఞప్తి',
    },
    claimNote: {
      en: 'OneIndia Telugu report featuring Dr. Praveen Pullata’s “Non-Political and Responsible Post” urging action beyond party lines.',
      te: 'రాజకీయాలకు అతీతంగా స్పందించాలని కోరిన కథనం — OneIndia Telugu.',
    },
    sourceName: 'OneIndia Telugu',
    date: '23 Oct 2025',
    url: 'https://telugu.oneindia.com/news/andhra-pradesh/survey-expert-praveen-pullata-key-suggestion-to-cm-chandrababu-on-tuni-kandukuru-incidents-457153.html',
  },
  {
    id: 'led-oktelugu-eg',
    group: 'press',
    tier: 'press',
    status: 'verified',
    title: {
      en: 'RISE Survey: East Godavari Local Body Election Zone Mapping',
      te: 'RISE సర్వే: ఉమ్మడి తూర్పు గోదావరి స్థానిక సంస్థల జోన్ విశ్లేషణ',
    },
    claimNote: {
      en: 'OK Telugu coverage summarizing RISE’s Risk / Safe / Mixed zone breakdown across Konaseema, East Godavari, and Kakinada.',
      te: 'కోనసీమ, తూర్పు గోదావరి & కాకినాడ జోన్ల వారీగా RISE సర్వే విశ్లేషణ — OK Telugu.',
    },
    sourceName: 'OK Telugu',
    date: '07 Oct 2026',
    url: 'https://oktelugu.com/andhra-pradesh/ap-local-body-elections-rise-praveen-pullata-east-godavari-survey-644176.html',
  },
];

/** Placeholder Testimonials (hidden by SITE_FLAGS.showTestimonials = false) */
export const TESTIMONIALS_LIST: { quote: BiText; author: BiText; role: BiText }[] = [];

/** Phase 1 — Who We Serve (clear B2B entry points for parties & MP/MLA aspirants) */
export interface AudienceCard {
  id: string;
  roleParam: string;
  scopeParam: string;
  tag: BiText;
  title: BiText;
  summary: BiText;
  points: BiText[];
  cta: BiText;
}

export const WHO_WE_SERVE: AudienceCard[] = [
  {
    id: 'parties',
    roleParam: 'party-leadership',
    scopeParam: 'public-opinion',
    tag: { en: 'Party Support', te: 'పార్టీ స్థాయి' },
    title: { en: 'Political Parties', te: 'రాజకీయ పార్టీలు' },
    summary: {
      en: 'Practical ground research, surveys, and campaign planning based on real voter feedback.',
      te: 'వాస్తవ ఓటర్ల అభిప్రాయం ఆధారంగా క్షేత్రస్థాయి పరిశోధన, సర్వేలు మరియు ప్రచార ప్రణాళిక.',
    },
    points: [
      { en: 'Opinion & ground surveys', te: 'ఒపీనియన్ & క్షేత్రస్థాయి సర్వేలు' },
      { en: 'Public-issue mapping & opposition analysis', te: 'ప్రజా సమస్యల గుర్తింపు & ప్రతిపక్ష విశ్లేషణ' },
      { en: 'Election war-room design & monitoring', te: 'ఎన్నికల వార్-రూమ్ రూపకల్పన & పర్యవేక్షణ' },
    ],
    cta: { en: 'Contact Us', te: 'సంప్రదించండి' },
  },
  {
    id: 'representatives',
    roleParam: 'sitting-representative',
    scopeParam: 'leadership-audits',
    tag: { en: 'Performance Reports', te: 'పనితీరు నివేదికలు' },
    title: { en: 'Sitting MLAs & MPs', te: 'సిట్టింగ్ ఎమ్మెల్యేలు & ఎంపీలు' },
    summary: {
      en: 'Honest feedback on public perception, constituency development, and local issues.',
      te: 'ప్రజాభిప్రాయం, నియోజకవర్గ అభివృద్ధి మరియు స్థానిక సమస్యలపై నిష్పాక్షిక నివేదికలు.',
    },
    points: [
      { en: 'MLA & MP performance reports', te: 'ఎమ్మెల్యే & ఎంపీ పనితీరు నివేదికలు' },
      { en: 'Mandal-wise & booth-level analysis', te: 'మండలం & బూత్ స్థాయి విశ్లేషణ' },
      { en: 'Leadership perception studies', te: 'నాయకత్వ అభిప్రాయ అధ్యయనాలు' },
    ],
    cta: { en: 'Contact Us', te: 'సంప్రదించండి' },
  },
  {
    id: 'aspirants',
    roleParam: 'contesting-aspirant',
    scopeParam: 'constituency-intelligence',
    tag: { en: 'Campaign Planning', te: 'ప్రచార ప్రణాళిక' },
    title: { en: 'MP / MLA Candidates', te: 'ఎంపీ / ఎమ్మెల్యే అభ్యర్థులు' },
    summary: {
      en: 'Clear constituency study, candidate assessment, and field campaign support.',
      te: 'స్పష్టమైన నియోజకవర్గ అధ్యయనం, అభ్యర్థి మూల్యాంకనం మరియు క్షేత్ర ప్రచార మద్దతు.',
    },
    points: [
      { en: 'Constituency profiling & margin analysis', te: 'నియోజకవర్గ ప్రొఫైలింగ్ & మెజారిటీ విశ్లేషణ' },
      { en: 'Candidate assessment & local messaging', te: 'అభ్యర్థి మూల్యాంకనం & స్థానిక సందేశాలు' },
      { en: 'Field-team & volunteer network planning', te: 'క్షేత్ర బృందం & వాలంటీర్ నెట్‌వర్క్ ప్రణాళిక' },
    ],
    cta: { en: 'Contact Us', te: 'సంప్రదించండి' },
  },
];

/** Phase 1 — Integrated Strategy Equation (from RISE Political Dossier) */
export const INTEGRATED_STRATEGY_EQUATION: {
  inputs: BiText[];
  result: BiText;
} = {
  inputs: [
    { en: 'Political Data', te: 'రాజకీయ డేటా' },
    { en: 'Ground Intelligence', te: 'క్షేత్రస్థాయి నిఘా' },
    { en: 'Public Issues', te: 'ప్రజా సమస్యలు' },
    { en: 'Leadership Assessment', te: 'నాయకత్వ మూల్యాంకనం' },
    { en: 'Voter Sentiment', te: 'ఓటర్ల మనోభావం' },
    { en: 'Booth Organization', te: 'బూత్ నిర్మాణం' },
  ],
  result: { en: 'Winning Election Strategy', te: 'విజయవంతమైన ఎన్నికల వ్యూహం' },
};

/** Phase 1 — 4 Clear Engagement Modes (from RISE Group Client-Ready Brochure p.7) */
export interface EngagementModeItem {
  id: 'diagnostic' | 'continuous' | 'election-cycle' | 'command-centre';
  code: string;
  title: BiText;
  cadence: BiText;
  summary: BiText;
  bestFor: BiText;
  scopeParam: string;
}

export const ENGAGEMENT_MODES_DATA: EngagementModeItem[] = [
  {
    id: 'diagnostic',
    code: '01',
    title: { en: 'Diagnostic', te: 'డయాగ్నస్టిక్' },
    cadence: { en: 'Rapid 1-Time Sprint', te: 'త్వరిత ఒకసారి సమీక్ష' },
    summary: {
      en: 'Focused baseline study answering one critical question: where do you stand right now, and what must change first?',
      te: 'మీ ప్రస్తుత స్థితి ఏమిటి మరియు మొదట ఏమి మార్చాలి అనే కీలక ప్రశ్నకు సమాధానమిచ్చే త్వరిత బేస్‌లైన్ అధ్యయనం.',
    },
    bestFor: {
      en: 'First-time aspirants, ticket evaluation, or single-seat reality checks.',
      te: 'కొత్త ఆశావహులు, టికెట్ మూల్యాంకనం లేదా ఒక నియోజకవర్గ వాస్తవ పరిస్థితి అంచనా.',
    },
    scopeParam: 'constituency-intelligence',
  },
  {
    id: 'continuous',
    code: '02',
    title: { en: 'Continuous', te: 'కంటిన్యూయస్' },
    cadence: { en: 'Monthly / Quarterly Cadence', te: 'నెలవారీ / త్రైమాసిక విశ్లేషణ' },
    summary: {
      en: 'Recurring voter sentiment waves, issue heat trackers, and leadership feedback so trends are spotted months early.',
      te: 'ఓటర్ల మనోభావ మార్పులను నెలల ముందే గుర్తించేందుకు నిరంతర సర్వేలు, సమస్యల ట్రాకర్లు మరియు నాయకత్వ ఫీడ్‌బ్యాక్.',
    },
    bestFor: {
      en: 'Sitting MLAs, MPs, and party units building steady long-term momentum.',
      te: 'సిట్టింగ్ ఎమ్మెల్యేలు, ఎంపీలు మరియు దీర్ఘకాలిక బలాన్ని పెంచుకునే పార్టీ విభాగాలు.',
    },
    scopeParam: 'public-opinion',
  },
  {
    id: 'election-cycle',
    code: '03',
    title: { en: 'Election Cycle', te: 'ఎన్నికల చక్రం' },
    cadence: { en: 'Baseline to Polling Day', te: 'బేస్‌లైన్ నుండి పోలింగ్ వరకు' },
    summary: {
      en: 'Full-cycle partnership linking research, GIS targeting, narrative planning, candidate positioning, and booth execution.',
      te: 'పరిశోధన, GIS టార్గెటింగ్, కథన ప్రణాళిక, అభ్యర్థి పొజిషనింగ్ మరియు బూత్ అమలును అనుసంధానించే పూర్తి-చక్ర భాగస్వామ్యం.',
    },
    bestFor: {
      en: 'Assembly, Lok Sabha, and local body campaigns seeking end-to-end discipline.',
      te: 'అసెంబ్లీ, లోక్‌సభ మరియు స్థానిక సంస్థల ఎన్నికల పూర్తి స్థాయి క్రమశిక్షణ కోసం.',
    },
    scopeParam: 'war-room',
  },
  {
    id: 'command-centre',
    code: '04',
    title: { en: 'Command Centre', te: 'కమాండ్ సెంటర్' },
    cadence: { en: 'Daily War-Room Support', te: 'రోజువారీ వార్-రూమ్ మద్దతు' },
    summary: {
      en: 'High-cadence election war room combining daily briefs, live field feedback, escalation alerts, and rapid course correction.',
      te: 'రోజువారీ బ్రీఫ్స్, లైవ్ ఫీల్డ్ ఫీడ్‌బ్యాక్, తక్షణ అలర్ట్‌లు మరియు సత్వర సవరణలతో కూడిన అత్యుత్తమ ఎన్నికల వార్ రూమ్.',
    },
    bestFor: {
      en: 'Peak campaign windows, multi-seat clusters, and high-stakes battlegrounds.',
      te: 'ప్రధాన ప్రచార సమయం, బహుళ నియోజకవర్గాలు మరియు కీలక పోటీ స్థానాల కోసం.',
    },
    scopeParam: 'war-room',
  },
];

/** Phase 1 — Survey Types (from aaraa.org benchmark + RISE research scope) */
export const SURVEY_TYPES_DATA: {
  id: string;
  label: BiText;
  detail: BiText;
}[] = [
  {
    id: 'opinion-poll',
    label: { en: 'Opinion Polls', te: 'ఒపీనియన్ పోల్స్' },
    detail: { en: 'Mood, issues & alliance preference baseline', te: 'ప్రజా మూడ్, సమస్యలు & పొత్తుల ఆదరణ' },
  },
  {
    id: 'pre-poll',
    label: { en: 'Pre-Poll Surveys', te: 'ప్రీ-పోల్ సర్వేలు' },
    detail: { en: 'Seat-level vote share & swing estimation', te: 'నియోజకవర్గ ఓటు శాతం & స్వింగ్ అంచనా' },
  },
  {
    id: 'exit-poll',
    label: { en: 'Exit Polls', te: 'ఎగ్జిట్ పోల్స్' },
    detail: { en: 'Structured polling-day voter sample reads', te: 'పోలింగ్ రోజు వ్యవస్థీకృత ఓటర్ల నమూనా' },
  },
  {
    id: 'post-poll',
    label: { en: 'Post-Poll Analysis', te: 'పోస్ట్-పోల్ విశ్లేషణ' },
    detail: { en: 'Reasons behind vote shift & turnout gaps', te: 'ఓట్ల మార్పులు & పోలింగ్ వ్యత్యాసాల సమీక్ష' },
  },
  {
    id: 'local-body',
    label: { en: 'Local Body Surveys', te: 'స్థానిక సంస్థల సర్వేలు' },
    detail: { en: 'Municipal, ZPTC, MPTC & ward zone mapping', te: 'మున్సిపల్, జెడ్పీటీసీ, ఎంపీటీసీ & వార్డ్ మ్యాపింగ్' },
  },
  {
    id: 'by-election',
    label: { en: 'By-Election Studies', te: 'ఉప ఎన్నికల అధ్యయనాలు' },
    detail: { en: 'Rapid-turnaround single-seat deep dives', te: 'ఒకే నియోజకవర్గంపై త్వరిత లోతైన అధ్యయనం' },
  },
];

/** Phase 1 — What Our Surveys Measure (6 plain-English checklist points) */
export const SURVEY_DIMENSIONS_DATA: BiText[] = [
  { en: 'Public mood, trust & direction of satisfaction', te: 'ప్రజా మూడ్, విశ్వాసం & సంతృప్తి స్థాయి' },
  { en: 'Top hyper-local grievances & ward priorities', te: 'ప్రధాన స్థానిక సమస్యలు & వార్డు ప్రాధాన్యతలు' },
  { en: 'Welfare scheme reach & governance delivery', te: 'సంక్షేమ పథకాల లబ్ధి & పాలన పనితీరు' },
  { en: 'Candidate recall, image & acceptability index', te: 'అభ్యర్థి గుర్తింపు, ఇమేజ్ & ఆమోదయోగ్యత' },
  { en: 'Undecided, silent & persuadable swing blocs', te: 'నిర్ణయం తీసుకోని & మారే అవకాశం ఉన్న ఓటర్లు' },
  { en: 'Demographic, age, gender & community coalitions', te: 'సామాజిక, వయస్సు, మహిళా & వర్గ సమీకరణలు' },
];

/** Phase 1 — Campaign Design & Management Pillars (from RISE Dossier p.6-7) */
export const CAMPAIGN_DESIGN_PILLARS: {
  id: string;
  title: BiText;
  desc: BiText;
}[] = [
  {
    id: 'war-room-design',
    title: { en: 'War-Room Design & Setup', te: 'వార్-రూమ్ రూపకల్పన & ఏర్పాటు' },
    desc: {
      en: 'Centralized workflows, escalation paths, and daily leadership briefing decks.',
      te: 'కేంద్రీకృత వర్క్‌ఫ్లోలు, తక్షణ అలర్ట్‌లు మరియు రోజువారీ నాయకత్వ బ్రీఫింగ్స్.',
    },
  },
  {
    id: 'field-coordination',
    title: { en: 'Field & Booth Coordination', te: 'క్షేత్ర & బూత్ సమన్వయం' },
    desc: {
      en: 'Structured mandal, cluster, and booth-level plans aligned with ground priorities.',
      te: 'మండలం, క్లస్టర్ మరియు బూత్ స్థాయిలో స్పష్టమైన కార్యాచరణ ప్రణాళికలు.',
    },
  },
  {
    id: 'volunteer-planning',
    title: { en: 'Volunteer Network Planning', te: 'వాలంటీర్ నెట్‌వర్క్ ప్రణాళిక' },
    desc: {
      en: 'Clear tasking, coverage tracking, and feedback loops for outreach teams.',
      te: 'ప్రచార బృందాలకు స్పష్టమైన బాధ్యతలు, కవరేజ్ ట్రాకింగ్ మరియు ఫీడ్‌బ్యాక్.',
    },
  },
  {
    id: 'issue-digital-campaigns',
    title: { en: 'Issue-Based & Digital Campaigns', te: 'సమస్య-ఆధారిత & డిజిటల్ ప్రచారాలు' },
    desc: {
      en: 'Focused campaign themes linking local concerns across offline and digital channels.',
      te: 'స్థానిక సమస్యలను ఆఫ్‌లైన్ మరియు డిజిటల్ మాధ్యమాలతో కలిపే ప్రచార థీమ్స్.',
    },
  },
  {
    id: 'candidate-positioning',
    title: { en: 'Candidate Positioning & Narrative', te: 'అభ్యర్థి పొజిషనింగ్ & కథనం' },
    desc: {
      en: 'Evidence-backed messaging, manifesto inputs, and spokesperson talking points.',
      te: 'ఆధారాలతో కూడిన సందేశాలు, మేనిఫెస్టో ఇన్‌పుట్స్ మరియు కీలక ప్రసంగ అంశాలు.',
    },
  },
  {
    id: 'feedback-monitoring',
    title: { en: 'Feedback & Course Correction', te: 'ఫీడ్‌బ్యాక్ & తక్షణ సవరణలు' },
    desc: {
      en: 'Weekly effectiveness reviews so resources move quickly to where votes matter most.',
      te: 'వనరులను అత్యంత కీలక ప్రాంతాలకు మళ్లించేందుకు వారపు ప్రభావ సమీక్షలు.',
    },
  },
];

/** Phase 2 — 5-Step Field Quality Assurance Pipeline (plain-English QA flow) */
export const FIELD_QA_STEPS: {
  step: string;
  title: BiText;
  detail: BiText;
}[] = [
  {
    step: '01',
    title: { en: 'Structured Survey Plan', te: 'క్రమబద్ధమైన సర్వే ప్రణాళిక' },
    detail: {
      en: 'Balanced ward and village coverage across the constituency.',
      te: 'నియోజకవర్గంలోని వార్డులు & గ్రామాల సమతుల్య కవరేజ్.',
    },
  },
  {
    step: '02',
    title: { en: 'Ground Interviews', te: 'క్షేత్రస్థాయి ఇంటర్వ్యూలు' },
    detail: {
      en: 'Direct opinion and face-to-face surveys with voters on the ground.',
      te: 'ఓటర్లతో నేరుగా అభిప్రాయ మరియు ముఖాముఖి సర్వేలు.',
    },
  },
  {
    step: '03',
    title: { en: 'Supervisor Checks', te: 'పర్యవేక్షకుల తనిఖీలు' },
    detail: {
      en: 'Field coordinators review completed surveys for accuracy and completeness.',
      te: 'పూర్తయిన సర్వేల ఖచ్చితత్వం కోసం క్షేత్ర సమన్వయకర్తల తనిఖీలు.',
    },
  },
  {
    step: '04',
    title: { en: 'Data Analysis', te: 'డేటా విశ్లేషణ' },
    detail: {
      en: 'Responses are checked against past voting patterns and turnout figures.',
      te: 'గత ఓటింగ్ సరళి మరియు పోలింగ్ గణాంకాలతో ఫలితాల పోలిక.',
    },
  },
  {
    step: '05',
    title: { en: 'Senior Review', te: 'సీనియర్ సమీక్ష' },
    detail: {
      en: 'Leadership reviews the findings before sharing the final report.',
      te: 'తుది నివేదికకు ముందు సీనియర్ బృందం సమీక్ష.',
    },
  },
];

/** Core Research & Quality Principles (aligned strictly to dossier) */
export const METHODOLOGY_PILLARS: {
  id: string;
  tag: string;
  title: BiText;
  whyItMatters: BiText;
  howItWorks: BiText;
}[] = [
  {
    id: 'ground-first',
    tag: 'FIELD SURVEYS',
    title: {
      en: 'Ground & Opinion Surveys',
      te: 'క్షేత్ర & అభిప్రాయ సర్వేలు',
    },
    whyItMatters: {
      en: 'Captures honest voter feedback directly from villages, wards, and booths.',
      te: 'గ్రామాలు, వార్డులు & బూత్‌ల నుండి నేరుగా వాస్తవ ప్రజాభిప్రాయాన్ని సేకరిస్తుంది.',
    },
    howItWorks: {
      en: 'Trained field teams conduct face-to-face interviews across urban and rural pockets so leadership sees real ground mood before taking decisions.',
      te: 'శిక్షణ పొందిన క్షేత్ర బృందాలు పట్టణ మరియు గ్రామీణ ప్రాంతాలలో ముఖాముఖి సర్వేలు నిర్వహిస్తాయి.',
    },
  },
  {
    id: 'sentiment-tracking',
    tag: 'SURVEYS · FEEDBACK',
    title: {
      en: 'Opinion & Sentiment Tracking',
      te: 'ప్రజాభిప్రాయ & సెంటిమెంట్ ట్రాకింగ్',
    },
    whyItMatters: {
      en: 'Helps measure mood shifts quickly across an entire constituency.',
      te: 'నియోజకవర్గవ్యాప్తంగా ప్రజల ఆలోచనల్లో మార్పులను వేగంగా గుర్తిస్తుంది.',
    },
    howItWorks: {
      en: 'Structured opinion surveys track public mood on local issues, leaders, and campaign messages at regular intervals.',
      te: 'స్థానిక సమస్యలు, నాయకులు మరియు ప్రచార సందేశాలపై నిర్ణీత వ్యవధిలో ప్రజాభిప్రాయ సర్వేలు నిర్వహిస్తాం.',
    },
  },
  {
    id: 'booth-history',
    tag: 'PSEPHOLOGY',
    title: {
      en: 'Historical Election & Margin Analysis',
      te: 'గత ఎన్నికల & మెజారిటీ విశ్లేషణ',
    },
    whyItMatters: {
      en: 'Shows where votes were won or lost in previous elections.',
      te: 'గత ఎన్నికలలో ఎక్కడ ఓట్లు వచ్చాయో, ఎక్కడ తగ్గాయో స్పష్టంగా చూపిస్తుంది.',
    },
    howItWorks: {
      en: 'We study past Assembly and Parliamentary results, booth-level turnout, and winning margins to identify priority areas.',
      te: 'గత అసెంబ్లీ, పార్లమెంట్ ఫలితాలు, బూత్ పోలింగ్ శాతం మరియు మెజారిటీలను విశ్లేషించి ప్రాధాన్యత ప్రాంతాలను గుర్తిస్తాం.',
    },
  },
];

/** Plain Privacy & Working Principles */
export const GOVERNANCE_PILLARS: {
  id: string;
  badge: BiText;
  title: BiText;
  desc: BiText;
}[] = [
  {
    id: 'ground-reality',
    badge: { en: 'Core Principle', te: 'మూల సూత్రం' },
    title: {
      en: 'Ground Reality Before Perception',
      te: 'అపోహల కంటే క్షేత్ర వాస్తవం ముందు',
    },
    desc: {
      en: 'We share honest findings from the ground—not just comfortable numbers—so leaders can act early.',
      te: 'కేవలం వినడానికి బాగుండే సంఖ్యలు కాకుండా, క్షేత్ర వాస్తవాలను నిజాయితీగా అందిస్తాం.',
    },
  },
  {
    id: 'client-confidentiality',
    badge: { en: 'Confidentiality', te: 'గోప్యత' },
    title: {
      en: 'Private Client Ownership',
      te: 'పూర్తి క్లయింట్ గోప్యత',
    },
    desc: {
      en: 'Every survey, booth report, and strategy document stays strictly private with the commissioning party or leader.',
      te: 'ప్రతి సర్వే, బూత్ నివేదిక మరియు వ్యూహాత్మక పత్రం పూర్తిగా క్లయింట్‌కే పరిమితమవుతుంది.',
    },
  },
];

/** Four Plain Strategic Outcomes (aligned strictly to dossier) */
export const STRATEGIC_OUTCOMES_DATA: {
  code: string;
  title: BiText;
  desc: BiText;
}[] = [
  {
    code: '01',
    title: { en: 'Early Issue Identification', te: 'సమస్యల ముందస్తు గుర్తింపు' },
    desc: {
      en: 'Spot local grievances and weak booths well before polling day.',
      te: 'పోలింగ్ రోజుకు ముందే స్థానిక సమస్యలు మరియు బలహీన బూత్‌లను గుర్తించడం.',
    },
  },
  {
    code: '02',
    title: { en: 'Better Use of Time & Resources', te: 'సమయం & వనరుల సమర్థ వినియోగం' },
    desc: {
      en: 'Focus outreach, volunteer energy, and leader visits on priority areas.',
      te: 'ప్రచారం, వాలంటీర్ల సమయం మరియు పర్యటనలను ప్రాధాన్యత ప్రాంతాలపై కేంద్రీకరించడం.',
    },
  },
  {
    code: '03',
    title: { en: 'Clearer Constituency Messaging', te: 'స్పష్టమైన నియోజకవర్గ సందేశం' },
    desc: {
      en: 'Build speeches and campaigns around real issues raised by local voters.',
      te: 'స్థానిక ఓటర్లు లేవనెత్తిన వాస్తవ సమస్యల చుట్టూ ప్రసంగాలు & ప్రచారాన్ని నిర్మించడం.',
    },
  },
  {
    code: '04',
    title: { en: 'Organized Campaign Monitoring', te: 'క్రమబద్ధమైన ప్రచార పర్యవేక్షణ' },
    desc: {
      en: 'Keep research, field teams, and daily updates aligned in one war room.',
      te: 'పరిశోధన, క్షేత్ర బృందాలు & రోజువారీ అప్‌డేట్‌లను ఒకే వార్-రూమ్‌లో సమన్వయం చేయడం.',
    },
  },
];

/** Phase 3 — Daily / Weekly / Monthly War-Room Operations Matrix */
export const WAR_ROOM_CADENCE: {
  id: string;
  frequency: BiText;
  label: BiText;
  items: BiText[];
}[] = [
  {
    id: 'daily',
    frequency: { en: 'Daily', te: 'రోజువారీ' },
    label: { en: 'Morning Pulse & Rapid Response', te: 'ఉదయపు సమీక్ష & తక్షణ స్పందన' },
    items: [
      { en: 'Local news, social & opposition alerts', te: 'స్థానిక వార్తలు, సోషల్ & ప్రత్యర్థి అలర్ట్‌లు' },
      { en: 'Ground-team activity & booth feedback', te: 'క్షేత్ర బృందాల పనితీరు & బూత్ ఫీడ్‌బ్యాక్' },
      { en: '1-page leadership briefing memo', te: '1-పేజీ నాయకత్వ బ్రీఫింగ్ మెమో' },
    ],
  },
  {
    id: 'weekly',
    frequency: { en: 'Weekly', te: 'వారపు' },
    label: { en: 'Tracking & Resource Allocation', te: 'ట్రాకింగ్ & వనరుల సమీక్ష' },
    items: [
      { en: 'Issue heat movement & sentiment trend', te: 'సమస్యల తీవ్రత & సెంటిమెంట్ మార్పులు' },
      { en: 'Mandal & cluster effectiveness review', te: 'మండలం & క్లస్టర్ ప్రభావ సమీక్ష' },
      { en: 'Tour & outreach priority updates', te: 'పర్యటన & ప్రచార ప్రాధాన్యతల నవీకరణ' },
    ],
  },
  {
    id: 'monthly',
    frequency: { en: 'Monthly', te: 'నెలవారీ' },
    label: { en: 'Strategic Recalibration', te: 'వ్యూహాత్మక సవరణ' },
    items: [
      { en: 'Full voter mood & acceptability wave', te: 'పూర్తి స్థాయి ఓటర్ మూడ్ & ఆమోదయోగ్యత సర్వే' },
      { en: 'Alliance & opponent scenario refresh', te: 'పొత్తులు & ప్రత్యర్థి సమీకరణాల సమీక్ష' },
      { en: 'Updated roadmap & budget focus', te: 'నవీకరించిన రోడ్‌మ్యాప్ & వనరుల ప్రణాళిక' },
    ],
  },
];

/** Phase 3 — Five Command Centre Divisions (from RISE Dossier) */
export const COMMAND_DIVISIONS: {
  code: string;
  title: BiText;
  role: BiText;
}[] = [
  {
    code: '01',
    title: { en: 'Data & Psephology', te: 'డేటా & ఎన్నికల గణాంకాలు' },
    role: { en: 'Election history, margins & booth math', te: 'గత ఎన్నికల ఫలితాలు, మెజారిటీలు & బూత్ విశ్లేషణ' },
  },
  {
    code: '02',
    title: { en: 'Field Research', te: 'క్షేత్రస్థాయి పరిశోధన' },
    role: { en: 'Opinion surveys, ground checks & feedback', te: 'ప్రజాభిప్రాయ సర్వేలు, క్షేత్ర తనిఖీలు & ఫీడ్‌బ్యాక్' },
  },
  {
    code: '03',
    title: { en: 'Political Analysis', te: 'రాజకీయ విశ్లేషణ' },
    role: { en: 'Alliances, coalitions & opponent tracking', te: 'పొత్తులు, సమీకరణాలు & ప్రత్యర్థి విశ్లేషణ' },
  },
  {
    code: '04',
    title: { en: 'Communication', te: 'కమ్యూనికేషన్' },
    role: { en: 'Narratives, issues & digital listening', te: 'కథనం, సమస్యలు & డిజిటల్ విశ్లేషణ' },
  },
  {
    code: '05',
    title: { en: 'War Room', te: 'వార్ రూమ్' },
    role: { en: 'Daily ops, escalations & coordination', te: 'రోజువారీ పర్యవేక్షణ & సమన్వయం' },
  },
];

/** Phase 3 — Structured Report Evaluation Criteria (MLA / MP / Constituency Tabs) */
export interface ReportCriteriaTab {
  id: 'mla' | 'mp' | 'constituency';
  tabLabel: BiText;
  title: BiText;
  subtitle: BiText;
  cadence: BiText;
  criteria: {
    title: BiText;
    desc: BiText;
  }[];
}

export const REPORT_CRITERIA_TABS: ReportCriteriaTab[] = [
  {
    id: 'mla',
    tabLabel: { en: 'MLA Performance Report', te: 'ఎమ్మెల్యే పనితీరు నివేదిక' },
    title: { en: 'MLA Performance Audit Framework', te: 'ఎమ్మెల్యే పనితీరు మూల్యాంకన విధానం' },
    subtitle: {
      en: 'Six objective dimensions used to assess sitting MLAs and ticket prospects before anti-incumbency hardens.',
      te: 'సిట్టింగ్ ఎమ్మెల్యేలు మరియు ఆశావహుల పనితీరును నిష్పాక్షికంగా కొలిచే ఆరు కీలక ప్రమాణాలు.',
    },
    cadence: { en: 'Quarterly / Pre-Nomination', te: 'త్రైమాసిక / టికెట్ ఎంపికకు ముందు' },
    criteria: [
      { title: { en: 'Public Accessibility', te: 'ప్రజలకు అందుబాటు' }, desc: { en: 'Ease of meeting, responsiveness & grievance follow-up.', te: 'కలుసుకునే సౌలభ్యం, స్పందన & ఫిర్యాదుల పరిష్కారం.' } },
      { title: { en: 'Welfare & Scheme Delivery', te: 'సంక్షేమ పథకాల అమలు' }, desc: { en: 'Ground reach, fairness & beneficiary satisfaction scores.', te: 'పథకాల విస్తరణ, పారదర్శకత & లబ్ధిదారుల సంతృప్తి.' } },
      { title: { en: 'Constituency Presence', te: 'నియోజకవర్గ పర్యటనలు' }, desc: { en: 'Mandal, ward & village visit regularity and visibility.', te: 'మండలం, వార్డు & గ్రామ స్థాయి పర్యటనల క్రమబద్ధత.' } },
      { title: { en: 'Cadre & Organization Reach', te: 'క్యాడర్ & సంస్థాగత పట్టు' }, desc: { en: 'Booth-committee strength, unity & volunteer morale.', te: 'బూత్ కమిటీల బలం, ఐక్యత & వాలంటీర్ల ఉత్సాహం.' } },
      { title: { en: 'Local Issue Resolution', te: 'స్థానిక సమస్యల పరిష్కారం' }, desc: { en: 'Progress on roads, water, jobs & civic infrastructure.', te: 'రోడ్లు, నీరు, ఉపాధి & మౌలిక సదుపాయాల పురోగతి.' } },
      { title: { en: 'Re-Election Risk Index', te: 'పునఃఎన్నిక రిస్క్ సూచీ' }, desc: { en: 'Net acceptability vs. top opposition contender by cluster.', te: 'ప్రతిపక్ష అభ్యర్థితో పోలిస్తే ఆమోదయోగ్యత & రిస్క్ అంచనా.' } },
    ],
  },
  {
    id: 'mp',
    tabLabel: { en: 'MP Performance Report', te: 'ఎంపీ పనితీరు నివేదిక' },
    title: { en: 'Parliamentary (MP) Audit Framework', te: 'పార్లమెంట్ (ఎంపీ) పనితీరు మూల్యాంకనం' },
    subtitle: {
      en: 'Evaluates parliamentary effectiveness alongside multi-assembly segment strength across the entire Lok Sabha seat.',
      te: 'లోక్‌సభ పరిధిలోని అన్ని అసెంబ్లీ సెగ్మెంట్లలో పార్లమెంట్ పనితీరు మరియు సంస్థాగత బలం సమీక్ష.',
    },
    cadence: { en: 'Half-Yearly / Pre-Election', te: 'అర్ధవార్షిక / ఎన్నికల ముందు' },
    criteria: [
      { title: { en: 'Segment-Wise Recall', te: 'సెగ్మెంట్ వారీ గుర్తింపు' }, desc: { en: 'Name recognition across all 7 assembly segments.', te: 'అన్ని అసెంబ్లీ సెగ్మెంట్లలో ఓటర్ల గుర్తింపు స్థాయి.' } },
      { title: { en: 'Central Schemes & Projects', te: 'కేంద్ర పథకాలు & ప్రాజెక్టులు' }, desc: { en: 'Highways, rail, industry & MPLADS impact perception.', te: 'రహదారులు, రైల్వే, పరిశ్రమలు & ఎంపీ నిధుల ప్రభావం.' } },
      { title: { en: 'Parliamentary Visibility', te: 'పార్లమెంట్ ప్రాతినిధ్యం' }, desc: { en: 'Debates, questions & regional advocacy carried to Delhi.', te: 'సభలో చర్చలు, ప్రశ్నలు & ప్రాంతీయ సమస్యల ప్రస్తావన.' } },
      { title: { en: 'MLA & Cadre Coordination', te: 'ఎమ్మెల్యేలు & క్యాడర్ సమన్వయం' }, desc: { en: 'Alignment across assembly leads and alliance partners.', te: 'అసెంబ్లీ నేతలు మరియు కూటమి భాగస్వాములతో సమన్వయం.' } },
      { title: { en: 'Regional Coalition Sentiment', te: 'సామాజిక కూటమి మనోభావం' }, desc: { en: 'Cross-district demographic pull and urban-rural swing.', te: 'పట్టణ-గ్రామీణ స్వింగ్ & వివిధ వర్గాల మద్దతు ధోరణి.' } },
      { title: { en: 'Media & State Stature', te: 'మీడియా & రాష్ట్ర స్థాయి ఇమేజ్' }, desc: { en: 'Credibility index, narrative ownership & opponent gap.', te: 'విశ్వసనీయత, కథన బలం & ప్రత్యర్థిపై ఆధిక్యం.' } },
    ],
  },
  {
    id: 'constituency',
    tabLabel: { en: 'Constituency Election Report', te: 'నియోజకవర్గ ఎన్నికల నివేదిక' },
    title: { en: 'Full Constituency Blueprint Report', te: 'పూర్తి నియోజకవర్గ ఎన్నికల బ్లూప్రింట్' },
    subtitle: {
      en: 'An end-to-end battleground dossier giving candidates and party war rooms one clear winning roadmap.',
      te: 'అభ్యర్థులు మరియు వార్-రూమ్‌లకు ఒకే స్పష్టమైన గెలుపు రోడ్‌మ్యాప్ ఇచ్చే పూర్తి నియోజకవర్గ నివేదిక.',
    },
    cadence: { en: 'Baseline & Election Cycle', te: 'బేస్‌లైన్ & ఎన్నికల చక్రం' },
    criteria: [
      { title: { en: 'Historical Booth Math', te: 'గత బూత్ గణాంకాలు' }, desc: { en: 'Multi-cycle vote share, turnout & winning margin clusters.', te: 'గత ఎన్నికల ఓటు శాతం, పోలింగ్ & మెజారిటీ క్లస్టర్లు.' } },
      { title: { en: 'Demographic Coalition Map', te: 'సామాజిక సమీకరణ మ్యాప్' }, desc: { en: 'Caste, age, gender & occupational bloc weightings.', te: 'సామాజిక, వయస్సు, మహిళా & వృత్తి వర్గాల బలాబలాలు.' } },
      { title: { en: 'Top Hyper-Local Issues', te: 'కీలక స్థానిక సమస్యలు' }, desc: { en: 'Ward-by-ward grievance rankings driving voter switch.', te: 'ఓట్ల మార్పును నిర్ణయించే వార్డు స్థాయి సమస్యల ర్యాంకింగ్.' } },
      { title: { en: 'Swing & Safe Zone Tiers', te: 'స్వింగ్ & సేఫ్ జోన్ వర్గీకరణ' }, desc: { en: 'GIS-coded Green / Amber / Red booth priorities.', te: 'GIS ఆధారిత గ్రీన్ / ఆంబర్ / రెడ్ బూత్ ప్రాధాన్యతలు.' } },
      { title: { en: 'Opposition & Rebel Scenarios', te: 'ప్రత్యర్థి & రెబల్ సమీకరణాలు' }, desc: { en: 'Vote-split projections, alliances & factional risk.', te: 'ఓట్ల చీలిక, పొత్తులు & అంతర్గత అసంతృప్తి అంచనాలు.' } },
      { title: { en: 'Actionable Campaign Plan', te: 'కార్యాచరణ ప్రచార ప్రణాళిక' }, desc: { en: 'Outreach calendar, narrative themes & resource focus.', te: 'ప్రచార క్యాలెండర్, సందేశాలు & వనరుల వినియోగం.' } },
    ],
  },
];

/** Sample Report Annexures (A–H) Shared Under Non-Disclosure Agreement */
export const EVIDENCE_PACK_ANNEXURES: {
  code: string;
  title: BiText;
  desc: BiText;
}[] = [
  { code: 'A', title: { en: 'Firm & Leadership Brief', te: 'సంస్థ & నాయకత్వ పరిచయం' }, desc: { en: 'Corporate profile, credentials & non-partisan mandate.', te: 'కార్పొరేట్ వివరాలు, అనుభవం & స్వతంత్ర నిబద్ధత.' } },
  { code: 'B', title: { en: '5-Tier Intelligence Stack', te: '5-స్థాయి నిఘా నిర్మాణం' }, desc: { en: 'State, PC, AC, mandal/booth & sentiment data layers.', te: 'రాష్ట్రం నుండి బూత్ స్థాయి వరకు డేటా లేయర్లు.' } },
  { code: 'C', title: { en: 'Survey & Field Process', te: 'సర్వే & క్షేత్ర విధానం' }, desc: { en: 'How opinion and ground surveys are planned and checked.', te: 'అభిప్రాయ మరియు క్షేత్ర సర్వేల ప్రణాళిక & తనిఖీ విధానం.' } },
  { code: 'D', title: { en: 'Redacted Sample Reports', te: 'నమూనా నివేదిక ఫార్మాట్లు' }, desc: { en: 'Anonymized MLA, MP & constituency report excerpts.', te: 'అజ్ఞాత ఎమ్మెల్యే, ఎంపీ & నియోజకవర్గ నివేదిక నమూనాలు.' } },
  { code: 'E', title: { en: 'ECI Benchmark & Case Notes', te: 'ECI బెంచ్‌మార్క్ & కేస్ నోట్స్' }, desc: { en: 'Documented results cross-checked against public filings.', te: 'పబ్లిక్ రికార్డులతో పోల్చిన ఫలితాల వివరాలు.' } },
  { code: 'F', title: { en: 'War-Room Operations Pack', te: 'వార్-రూమ్ కార్యకలాప ప్యాక్' }, desc: { en: 'Daily/weekly/monthly cadence & 5-division structure.', te: 'రోజువారీ/వారపు/నెలవారీ షెడ్యూల్ & 5 విభాగాలు.' } },
  { code: 'G', title: { en: 'Honours & Media Archive', te: 'పురస్కారాలు & మీడియా ఆర్కైవ్' }, desc: { en: 'Verified award records & published press clippings.', te: 'ధృవీకరించిన పురస్కారాలు & మీడియా క్లిప్పింగ్స్.' } },
  { code: 'H', title: { en: 'Confidentiality & Data Safety', te: 'గోప్యత & డేటా భద్రత' }, desc: { en: 'Private client ownership and confidentiality commitments.', te: 'క్లయింట్ డేటా యాజమాన్యం & గోప్యతా నిబద్ధతలు.' } },
];

/** Filterable Published Surveys & Assessments Archive (grounded in PDFs & press links) */
export interface SurveyArchiveItem {
  id: string;
  year: string;
  state: 'AP' | 'TS' | 'KA';
  category: 'Assembly' | 'Local Body' | 'Performance';
  title: BiText;
  outcome: BiText;
  summary: BiText;
  sourceLabel?: string;
  sourceUrl?: string;
}

export const PUBLISHED_SURVEYS_ARCHIVE: SurveyArchiveItem[] = [
  {
    id: 'surv-eg-2026',
    year: '2026',
    state: 'AP',
    category: 'Local Body',
    title: {
      en: 'East Godavari Combined District Local Body Zone Survey',
      te: 'ఉమ్మడి తూర్పు గోదావరి స్థానిక సంస్థల జోన్ సర్వే',
    },
    outcome: {
      en: 'Risk / Safe / Mixed Zone Map',
      te: 'రిస్క్ / సేఫ్ / మిక్స్‌డ్ జోన్ మ్యాప్',
    },
    summary: {
      en: 'Booth and mandal-tier assessment across Konaseema, East Godavari, and Kakinada districts highlighting competitive pockets.',
      te: 'కోనసీమ, తూర్పు గోదావరి మరియు కాకినాడ జిల్లాలలో పోటీ మరియు సేఫ్ జోన్ల విశ్లేషణ.',
    },
    sourceLabel: 'OK Telugu',
    sourceUrl: 'https://oktelugu.com/andhra-pradesh/ap-local-body-elections-rise-praveen-pullata-east-godavari-survey-644176.html',
  },
  {
    id: 'surv-top10-2026',
    year: '2026',
    state: 'AP',
    category: 'Performance',
    title: {
      en: 'Andhra Pradesh Top 10 Performing MLAs Evaluation',
      te: 'ఆంధ్రప్రదేశ్ టాప్ 10 పనితీరు ఎమ్మెల్యేల మూల్యాంకనం',
    },
    outcome: {
      en: 'Statewide Leader Ranking',
      te: 'రాష్ట్రవ్యాప్త నాయకుల ర్యాంకింగ్',
    },
    summary: {
      en: 'Constituency-level governance and accessibility study spotlighting top-performing representatives across Andhra Pradesh.',
      te: 'ప్రజా అందుబాటు మరియు నియోజకవర్గ పనితీరు ఆధారంగా రాష్ట్రస్థాయి మూల్యాంకన నివేదిక.',
    },
    sourceLabel: 'OneIndia Telugu',
    sourceUrl: 'https://telugu.oneindia.com/news/andhra-pradesh/rise-survey-2026-top-10-performing-mlas-of-andhra-pradesh-announced-gadde-rama-mohan-ranks-first-492141.html',
  },
  {
    id: 'surv-ap-2024',
    year: '2024',
    state: 'AP',
    category: 'Assembly',
    title: {
      en: 'Andhra Pradesh Assembly Elections — Pre-Poll Projections',
      te: 'ఆంధ్రప్రదేశ్ అసెంబ్లీ ఎన్నికలు — ప్రీ-పోల్ అంచనాలు',
    },
    outcome: {
      en: '90% Early Projection Accuracy',
      te: '90% ముందస్తు అంచనా ఖచ్చితత్వం',
    },
    summary: {
      en: 'Multi-wave ground survey and seat projection modelling benchmarked against final 2024 Andhra Pradesh Assembly outcomes.',
      te: '2024 ఏపీ అసెంబ్లీ తుది ఫలితాలతో పోల్చిన బహుళ-దశల క్షేత్ర సర్వే మరియు అంచనా మోడల్.',
    },
  },
  {
    id: 'surv-ts-2023',
    year: '2023',
    state: 'TS',
    category: 'Assembly',
    title: {
      en: 'Telangana Assembly Elections — Predictive Survey Study',
      te: 'తెలంగాణ అసెంబ్లీ ఎన్నికలు — అంచనా సర్వే అధ్యయనం',
    },
    outcome: {
      en: '100% Prediction Model Match',
      te: '100% అంచనా మోడల్ ఫలితం',
    },
    summary: {
      en: 'Electoral forecast model navigating multi-cornered contests, urban swings, and shifting regional alliances across Telangana.',
      te: 'బహుముఖ పోటీ, పట్టణ స్వింగ్ మరియు ప్రాంతీయ పొత్తులను విశ్లేషించిన ఎన్నికల అంచనా అధ్యయనం.',
    },
  },
  {
    id: 'surv-ka-2023',
    year: '2023',
    state: 'KA',
    category: 'Assembly',
    title: {
      en: 'Karnataka Assembly Elections — Voter Sentiment Study',
      te: 'కర్ణాటక అసెంబ్లీ ఎన్నికలు — ప్రజాభిప్రాయ అధ్యయనం',
    },
    outcome: {
      en: 'Verified Undercurrent Detection',
      te: 'స్పష్టమైన ప్రజా ధోరణుల గుర్తింపు',
    },
    summary: {
      en: 'Data-verified assessment capturing anti-incumbency undercurrents and shifting demographic loyalties prior to polling day.',
      te: 'పోలింగ్‌కు ముందే ప్రభుత్వ వ్యతిరేక సంకేతాలు మరియు మారుతున్న సామాజిక సమీకరణలను గుర్తించిన సర్వే.',
    },
  },
];

/** Official Client Message (22 Dec 2026) — 5-Level Strategist Service Breakdown */
export interface StrategistLevelItem {
  id: string;
  code: string;
  level: BiText;
  items: BiText[];
}

export const STRATEGIST_LEVELS: StrategistLevelItem[] = [
  {
    id: 'state-level',
    code: '01',
    level: { en: 'State Level', te: 'రాష్ట్ర స్థాయి' },
    items: [
      { en: 'Political trend analysis', te: 'రాజకీయ ధోరణుల విశ్లేషణ' },
      { en: 'Regional political mapping', te: 'ప్రాంతీయ రాజకీయ మ్యాపింగ్' },
      { en: 'Public-issue identification', te: 'ప్రజా సమస్యల గుర్తింపు' },
      { en: 'Government performance assessment', te: 'ప్రభుత్వ పనితీరు అంచనా' },
    ],
  },
  {
    id: 'parliamentary-level',
    code: '02',
    level: { en: 'Parliamentary Level', te: 'పార్లమెంట్ స్థాయి' },
    items: [
      { en: 'Constituency intelligence', te: 'నియోజకవర్గ నిఘా విశ్లేషణ' },
      { en: 'Candidate assessment', te: 'అభ్యర్థి అంచనా' },
      { en: 'Assembly-wise strategy', te: 'అసెంబ్లీ వారీ వ్యూహం' },
      { en: 'Political opportunity mapping', te: 'రాజకీయ అవకాశాల మ్యాపింగ్' },
    ],
  },
  {
    id: 'assembly-level',
    code: '03',
    level: { en: 'Assembly Level', te: 'అసెంబ్లీ స్థాయి' },
    items: [
      { en: 'Mandal strategy', te: 'మండల స్థాయి వ్యూహం' },
      { en: 'Local leadership assessment', te: 'స్థానిక నాయకత్వ అంచనా' },
      { en: 'Issue-based campaign planning', te: 'సమస్యల ఆధారిత ప్రచార ప్రణాళిక' },
      { en: 'Voter sentiment analysis', te: 'ఓటర్ల మనోభావాల విశ్లేషణ' },
    ],
  },
  {
    id: 'booth-level',
    code: '04',
    level: { en: 'Booth Level', te: 'బూత్ స్థాయి' },
    items: [
      { en: 'Booth classification', te: 'బూత్ వర్గీకరణ' },
      { en: 'Historical performance analysis', te: 'గత ఎన్నికల పనితీరు విశ్లేషణ' },
      { en: 'Organizational-strength assessment', te: 'సంస్థాగత బలం అంచనా' },
      { en: 'Turnout analysis', te: 'పోలింగ్ శాతం విశ్లేషణ' },
      { en: 'Ground feedback', te: 'క్షేత్రస్థాయి ఫీడ్‌బ్యాక్' },
    ],
  },
  {
    id: 'campaign-level',
    code: '05',
    level: { en: 'Campaign Level', te: 'ప్రచార స్థాయి' },
    items: [
      { en: 'Campaign architecture', te: 'ప్రచార నిర్మాణ ప్రణాళిక' },
      { en: 'Messaging strategy', te: 'సందేశ వ్యూహం' },
      { en: 'War-room structure', te: 'వార్-రూమ్ నిర్మాణం' },
      { en: 'Digital strategy', te: 'డిజిటల్ వ్యూహం' },
      { en: 'Field monitoring', te: 'క్షేత్రస్థాయి పర్యవేక్షణ' },
      { en: 'Rapid-response strategy', te: 'తక్షణ స్పందన వ్యూహం' },
    ],
  },
];

/** Official Client Message (22 Dec 2026) — RISE Brand Identity, Vision, Mission, Values & Philosophy */
export const RISE_OFFICIAL_IDENTITY = {
  fullTitle: {
    en: 'RISE – Indian Political Research & Analysis',
    te: 'RISE – భారత రాజకీయ పరిశోధన & విశ్లేషణ',
  },
  pillarsLine: {
    en: 'Research. Intelligence. Strategy. Execution.',
    te: 'పరిశోధన. నిఘా. వ్యూహం. అమలు.',
  },
  signatureQuote: {
    en: 'Leadership Needs Vision. Winning Needs Strategy.',
    te: 'నాయకత్వానికి దృష్టి అవసరం. విజయానికి వ్యూహం అవసరం.',
  },
  secondaryQuote: {
    en: 'Research That Reveals. Strategy That Delivers.',
    te: 'నిజాన్ని వెలికితీసే పరిశోధన. ఫలితమిచ్చే వ్యూహం.',
  },
  tagline: {
    en: 'RISE Strategy — Turning Public Sentiment into Strategic Leadership.',
    te: 'RISE వ్యూహం — ప్రజాభిప్రాయాన్ని వ్యూహాత్మక నాయకత్వంగా మార్చడం.',
  },
  whoWeAre: [
    {
      en: 'RISE is an independent political research, strategic advisory and election intelligence organisation committed to strengthening informed political leadership and democratic engagement.',
      te: 'RISE అనేది సమర్థవంతమైన రాజకీయ నాయకత్వం మరియు ప్రజాస్వామ్య భాగస్వామ్యాన్ని బలోపేతం చేసేందుకు కట్టుబడిన స్వతంత్ర రాజకీయ పరిశోధన, వ్యూహాత్మక సలహా మరియు ఎన్నికల నిఘా సంస్థ.',
    },
    {
      en: 'We combine political research, field intelligence, data analytics, public opinion studies and strategic planning to help political leaders, parties and institutions understand the political environment and make informed decisions.',
      te: 'రాజకీయ నాయకులు, పార్టీలు మరియు సంస్థలు రాజకీయ పరిస్థితులను అర్థం చేసుకుని సరైన నిర్ణయాలు తీసుకునేందుకు రాజకీయ పరిశోధన, క్షేత్ర సమాచారం, డేటా విశ్లేషణ, ప్రజాభిప్రాయ అధ్యయనాలు మరియు వ్యూహాత్మక ప్రణాళికను మేము అనుసంధానిస్తాము.',
    },
    {
      en: 'Our approach brings together ground-level insights, analytical expertise, constituency intelligence and strategic execution.',
      te: 'మా విధానం క్షేత్రస్థాయి అవగాహన, విశ్లేషణాత్మక నైపుణ్యం, నియోజకవర్గ నిఘా మరియు వ్యూహాత్మక అమలును ఒకే చోటకి తెస్తుంది.',
    },
    {
      en: 'At RISE, we believe that successful leadership begins with understanding people, identifying public priorities and responding with clarity, purpose and accountability.',
      te: 'ప్రజలను అర్థం చేసుకోవడం, ప్రజా ప్రాధాన్యతలను గుర్తించడం మరియు స్పష్టత, లక్ష్యం, జవాబుదారీతనంతో స్పందించడం ద్వారానే విజయవంతమైన నాయకత్వం మొదలవుతుందని RISE నమ్ముతుంది.',
    },
  ] as BiText[],
  vision: {
    en: "To become one of India's most trusted and respected political research and strategic advisory institutions, contributing to informed leadership and stronger democratic governance.",
    te: 'సమర్థవంతమైన నాయకత్వానికి మరియు బలమైన ప్రజాస్వామ్య పాలనకు తోడ్పడుతూ, భారతదేశంలోని అత్యంత విశ్వసనీయమైన మరియు గౌరవనీయమైన రాజకీయ పరిశోధన & వ్యూహాత్మక సలహా సంస్థలలో ఒకటిగా నిలవడం.',
  },
  mission: {
    en: 'To transform political information into meaningful intelligence, research into actionable insights and strategic thinking into measurable outcomes.',
    te: 'రాజకీయ సమాచారాన్ని అర్థవంతమైన నిఘాగా, పరిశోధనను ఆచరణాత్మక అంతర్దృష్టులుగా మరియు వ్యూహాత్మక ఆలోచనలను కొలవదగిన ఫలితాలుగా మార్చడం.',
  },
  coreValues: [
    { en: 'Research Integrity', te: 'పరిశోధన నిజాయితీ' },
    { en: 'Strategic Excellence', te: 'వ్యూహాత్మక నైపుణ్యం' },
    { en: 'Data-Driven Decisions', te: 'డేటా ఆధారిత నిర్ణయాలు' },
    { en: 'Ground-Level Understanding', te: 'క్షేత్రస్థాయి అవగాహన' },
    { en: 'Professional Ethics', te: 'వృత్తిపరమైన నైతికత' },
    { en: 'Accountability and Transparency', te: 'జవాబుదారీతనం & పారదర్శకత' },
  ] as BiText[],
  philosophy: [
    {
      en: 'Politics is dynamic. Public expectations evolve. Leadership must continuously adapt.',
      te: 'రాజకీయాలు ఎప్పుడూ మారుతుంటాయి. ప్రజా అంచనాలు అభివృద్ధి చెందుతాయి. నాయకత్వం నిరంతరం అనుగుణంగా మారాలి.',
    },
    {
      en: 'RISE believes that effective political strategy must be built on credible research, accurate intelligence, strategic foresight and disciplined execution.',
      te: 'ప్రభావవంతమైన రాజకీయ వ్యూహం విశ్వసనీయమైన పరిశోధన, ఖచ్చితమైన నిఘా, వ్యూహాత్మక దార్శనికత మరియు క్రమశిక్షణతో కూడిన అమలుపై నిర్మించబడాలని RISE నమ్ముతుంది.',
    },
  ] as BiText[],
};
