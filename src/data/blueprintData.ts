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
    value: '3',
    label: { en: 'States Covered', te: 'రాష్ట్రాలలో సేవలు' },
    sublabel: { en: 'Andhra Pradesh · Telangana · Karnataka', te: 'ఆంధ్రప్రదేశ్ · తెలంగాణ · కర్ణాటక' },
  },
  {
    id: 'tiers',
    value: '5',
    label: { en: 'Intelligence Tiers', te: 'నిఘా విశ్లేషణ స్థాయిలు' },
    sublabel: { en: 'State · PC · AC · Booth · Sentiment', te: 'రాష్ట్రం · ఎంపీ · ఎమ్మెల్యే · బూత్ · అభిప్రాయం' },
  },
];

/** Section 4 — Six Integrated Service Modules */
export interface ServiceModule {
  id: string;
  code: string;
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
    title: {
      en: 'Constituency Intelligence & Spatial Mapping',
      te: 'నియోజకవర్గ నిఘా & GIS స్పేషియల్ మ్యాపింగ్',
    },
    shortDesc: {
      en: 'GIS booth-cluster profiling, turnout history, and socio-demographic coalitions.',
      te: 'GIS బూత్-క్లస్టర్ ప్రొఫైలింగ్, పోలింగ్ చరిత్ర మరియు సామాజిక సమీకరణలు.',
    },
    whatItIs: {
      en: 'Micro-geographic profiling at state, parliamentary constituency, assembly constituency, mandal/ward and booth levels, using GIS to map booth clusters, voter density, turnout, historical margins and socio-demographic coalitions.',
      te: 'రాష్ట్రం, పార్లమెంట్, అసెంబ్లీ, మండలం/వార్డు మరియు బూత్ స్థాయిలో GIS సాంకేతికతతో బూత్ క్లస్టర్లు, ఓటర్ల సాంద్రత, పోలింగ్ శాతం, గత మెజారిటీలు మరియు సామాజిక సమీకరణలను మ్యాపింగ్ చేసే సూక్ష్మ-భౌగోళిక విశ్లేషణ.',
    },
    whoItIsFor: {
      en: 'Contesting candidates, sitting incumbents, and central campaign strategy teams.',
      te: 'పోటీ చేసే అభ్యర్థులు, సిట్టింగ్ ప్రజాప్రతినిధులు మరియు ప్రచార వ్యూహ బృందాలు.',
    },
    deliverables: [
      { en: 'Constituency Intelligence Reports', te: 'నియోజకవర్గ నిఘా నివేదికలు' },
      { en: 'GIS booth-cluster & turnout maps', te: 'GIS బూత్-క్లస్టర్ & పోలింగ్ మ్యాప్‌లు' },
      { en: 'Demographic coalition profiles', te: 'సామాజిక-జనసంఖ్యా ప్రొఫైల్స్' },
      { en: 'Local vulnerability assessments', te: 'స్థానిక బలహీనతల అంచనాలు' },
    ],
  },
  {
    id: 'public-opinion',
    code: '02',
    title: {
      en: 'Public Opinion & Psephological Research',
      te: 'ప్రజాభిప్రాయ & ఎన్నికల పరిశోధన',
    },
    shortDesc: {
      en: 'IVRS, ground surveys, focus groups & MRP hyper-local voter estimation.',
      te: 'IVRS, క్షేత్రస్థాయి సర్వేలు, ఫోకస్ గ్రూపులు & MRP ఓటర్ల అంచనా.',
    },
    whatItIs: {
      en: 'Continuous voter sentiment tracking through IVRS, ground surveys, face-to-face interviews and focus groups, combined with Multilevel Regression with Poststratification (MRP) to estimate hyper-local voter intention.',
      te: 'IVRS, క్షేత్రస్థాయి సర్వేలు, ముఖాముఖి ఇంటర్వ్యూలు, ఫోకస్ గ్రూపులు మరియు MRP మోడలింగ్ ద్వారా స్థానిక స్థాయిలో ఓటర్ల మనోభావాలను ఖచ్చితంగా అంచనా వేసే విధానం.',
    },
    whoItIsFor: {
      en: 'Party leadership testing issue messaging and tracking real-time sentiment shifts.',
      te: 'అంశాల వారీగా ప్రజా స్పందనను పరీక్షించే నాయకత్వం మరియు ప్రచార విభాగాలు.',
    },
    deliverables: [
      { en: 'Public Opinion Studies', te: 'ప్రజాభిప్రాయ అధ్యయనాలు' },
      { en: 'Issue priority rankings', te: 'సమస్యల ప్రాధాన్యత ర్యాంకింగ్స్' },
      { en: 'Government satisfaction scores', te: 'ప్రభుత్వ పనితీరు సంతృప్తి సూచీలు' },
      { en: 'Candidate acceptability indices', te: 'అభ్యర్థి ఆమోదయోగ్యత సూచీలు' },
    ],
  },
  {
    id: 'leadership-audits',
    code: '03',
    title: {
      en: 'Leadership & Performance Audits',
      te: 'నాయకత్వ & పనితీరు ఆడిట్‌లు',
    },
    shortDesc: {
      en: 'Objective scorecards evaluating MLAs, MPs, and prospective nominees.',
      te: 'ఎమ్మెల్యేలు, ఎంపీలు మరియు అభ్యర్థులపై సమగ్ర పనితీరు మూల్యాంకనం.',
    },
    whatItIs: {
      en: 'Systematic evaluation of sitting MLAs, MPs and prospective candidates on accessibility, scheme delivery, legislative performance, constituency presence and organizational reach.',
      te: 'ప్రజా అందుబాటు, పథకాల అమలు, చట్టసభ పనితీరు, నియోజకవర్గ పర్యటనలు మరియు సంస్థాగత పట్టు ఆధారంగా సిట్టింగ్ ఎమ్మెల్యేలు, ఎంపీలు మరియు ఆశావహుల నిష్పాక్షిక మూల్యాంకనం.',
    },
    whoItIsFor: {
      en: 'Party leadership, nomination committees, and incumbents assessing anti-incumbency risk.',
      te: 'పార్టీ అధిష్టానం, టికెట్ ఎంపిక కమిటీలు మరియు ప్రభుత్వ వ్యతిరేకతను అంచనా వేసే నేతలు.',
    },
    deliverables: [
      { en: 'MLA / MP Performance Reports', te: 'ఎమ్మెల్యే / ఎంపీ పనితీరు నివేదికలు' },
      { en: 'Candidate Positioning Matrix', te: 'అభ్యర్థి స్థానం (Positioning) మ్యాట్రిక్స్' },
      { en: 'Acceptability & anti-incumbency scorecards', te: 'ఆమోదయోగ్యత & రిస్క్ స్కోర్‌కార్డులు' },
    ],
  },
  {
    id: 'opposition-intelligence',
    code: '04',
    title: {
      en: 'Political & Opposition Intelligence',
      te: 'రాజకీయ & ప్రతిపక్ష విశ్లేషణ',
    },
    shortDesc: {
      en: 'Competitive landscape dossiers, alliance dynamics & counter-scenario plans.',
      te: 'పోటీ సమీకరణాలు, పొత్తుల ప్రభావం మరియు ప్రతివ్యూహ ప్రణాళికలు.',
    },
    whatItIs: {
      en: 'Continuous mapping of the competitive landscape, party dynamics, alliance shifts, factionalism, opposition vulnerabilities and issue ownership.',
      te: 'రాజకీయ పోటీ వాతావరణం, పార్టీ అంతర్గత సమీకరణాలు, పొత్తుల మార్పులు, వర్గపోరు, ప్రతిపక్ష బలహీనతలు మరియు సమస్యలపై పట్టును నిరంతరం విశ్లేషించడం.',
    },
    whoItIsFor: {
      en: 'Campaign managers, chief strategists, and senior leadership.',
      te: 'ప్రచార నిర్వాహకులు, ముఖ్య వ్యూహకర్తలు మరియు సీనియర్ నాయకత్వం.',
    },
    deliverables: [
      { en: 'Opposition Landscape Dossier', te: 'ప్రతిపక్ష విశ్లేషణ డాసియర్' },
      { en: 'Vulnerability matrix', te: 'బలహీనతల మ్యాట్రిక్స్' },
      { en: 'Alliance impact studies', te: 'పొత్తుల ప్రభావ అధ్యయనాలు' },
      { en: 'Counter-scenario contingency plans', te: 'ప్రతివ్యూహ & ప్రత్యామ్నాయ ప్రణాళికలు' },
    ],
  },
  {
    id: 'strategic-comms',
    code: '05',
    title: {
      en: 'Strategic Communications & Narrative Intelligence',
      te: 'వ్యూహాత్మక కమ్యూనికేషన్ & కథన నిఘా',
    },
    shortDesc: {
      en: 'Issue heat trackers, media sentiment alerts & hyper-local messaging roadmaps.',
      te: 'సమస్యల తీవ్రత ట్రాకర్లు, మీడియా విశ్లేషణ & స్థానిక సందేశ ప్రణాళికలు.',
    },
    whatItIs: {
      en: 'Identification of high-impact public issues, media and social sentiment monitoring, and constituency-specific messaging inputs grounded in verified voter concerns.',
      te: 'ప్రజలపై అధిక ప్రభావం చూపే అంశాలను గుర్తించడం, మీడియా మరియు సోషల్ మీడియా ధోరణులను పర్యవేక్షించడం మరియు నియోజకవర్గ ఆధారిత కమ్యూనికేషన్ మార్గదర్శకత్వం.',
    },
    whoItIsFor: {
      en: 'Spokespersons, digital media teams, and executive speechwriters.',
      te: 'అధికార ప్రతినిధులు, డిజిటల్ మీడియా బృందాలు మరియు ప్రసంగ రచయితలు.',
    },
    deliverables: [
      { en: 'Issue Heat Trackers', te: 'సమస్యల తీవ్రత (Issue Heat) ట్రాకర్లు' },
      { en: 'Constituency messaging roadmaps', te: 'నియోజకవర్గ సందేశ రోడ్‌మ్యాప్‌లు' },
      { en: 'Media & social sentiment alerts', te: 'మీడియా & సోషల్ సెంటిమెంట్ అలర్ట్‌లు' },
      { en: 'Strategic Action Memos', te: 'వ్యూహాత్మక కార్యాచరణ మెమోలు' },
    ],
  },
  {
    id: 'war-room',
    code: '06',
    title: {
      en: 'Election Command Centre & War Room',
      te: 'ఎన్నికల కమాండ్ సెంటర్ & వార్ రూమ్',
    },
    shortDesc: {
      en: 'Daily briefings, live field escalation & campaign execution command system.',
      te: 'రోజువారీ బ్రీఫింగ్స్, క్షేత్రస్థాయి సమన్వయం & ప్రచార పర్యవేక్షణ వ్యవస్థ.',
    },
    whatItIs: {
      en: 'Daily, weekly and monthly command architecture with real-time monitoring, field feedback processing, rapid escalation and disciplined campaign execution oversight.',
      te: 'రోజువారీ, వారపు మరియు నెలవారీ కమాండ్ నిర్మాణంతో రియల్-టైమ్ పర్యవేక్షణ, క్షేత్ర సమాచార విశ్లేషణ, తక్షణ స్పందన మరియు ప్రచార అమలు పర్యవేక్షణ.',
    },
    whoItIsFor: {
      en: 'Senior leadership and central election campaign command teams.',
      te: 'సీనియర్ నాయకత్వం మరియు కేంద్ర ఎన్నికల కమాండ్ బృందాలు.',
    },
    deliverables: [
      { en: 'Daily political briefings', te: 'రోజువారీ రాజకీయ బ్రీఫింగ్స్' },
      { en: 'Weekly campaign effectiveness reports', te: 'వారపు ప్రచార ప్రభావ నివేదికలు' },
      { en: 'Monthly strategic recalibrations', te: 'నెలవారీ వ్యూహాత్మక సవరణలు' },
      { en: 'Live war-room dashboards', te: 'లైవ్ వార్-రూమ్ డ్యాష్‌బోర్డ్‌లు' },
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
      en: 'Constituency profiling, historical vote-share analysis, baseline IVRS and ground surveys, issue mapping.',
      te: 'నియోజకవర్గ ప్రొఫైలింగ్, గత ఓటింగ్ శాతం విశ్లేషణ, బేస్‌లైన్ IVRS మరియు క్షేత్రస్థాయి సర్వేలు, సమస్యల మ్యాపింగ్.',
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
      en: 'Mandal and booth research, GIS voter mapping, demographic coalition analysis, MRP modelling.',
      te: 'మండల మరియు బూత్ స్థాయి పరిశోధన, GIS ఓటర్ మ్యాపింగ్, సామాజిక సమీకరణ విశ్లేషణ, MRP మోడలింగ్.',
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
      },
      {
        label: 'Daily Excelsior',
        url: 'https://www.dailyexcelsior.com/dr-praveen-pullata-enters-the-world-book-of-records/',
        tag: { en: 'PNN PR', te: 'PNN ప్రెస్' },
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
      },
      {
        label: 'Deccan Chronicle',
        url: 'https://www.deccanchronicle.com/news/politics/pawan-and-lokesh-in-top-10-majorities-jagan-in-20th-place-and-naidu-at-36th-slot-897877',
        tag: { en: 'Press', te: 'ప్రెస్' },
      },
      {
        label: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Palla_Srinivasa_Rao',
        tag: { en: 'Reference', te: 'రిఫరెన్స్' },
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
      },
      {
        label: 'Founder Magazine',
        url: 'https://foundermagazine.in/crafting-political-success-the-rise-of-praveen-pullata/',
        tag: { en: 'Earlier: 49/6', te: 'పాతది: 49/6' },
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
      },
      {
        label: 'Daily Excelsior',
        url: 'https://www.dailyexcelsior.com/dr-praveen-pullata-enters-the-world-book-of-records/',
        tag: { en: 'PNN PR', te: 'PNN ప్రెస్' },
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
      en: 'Structured IVRS, face-to-face sampling, focus groups, and MRP modelling converting signals into projections.',
      te: 'IVRS, ముఖాముఖి సర్వేలు, ఫోకస్ గ్రూపులు మరియు MRP మోడలింగ్ ద్వారా ఖచ్చితమైన అంచనాలు.',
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
  { tier: 'T4', title: { en: 'Mandal / Ward & Booth', te: 'మండలం / వార్డు & బూత్' }, detail: { en: 'GIS booth clusters, turnout elasticity & risk zones', te: 'GIS బూత్ క్లస్టర్లు, పోలింగ్ సాంద్రత & రిస్క్ జోన్‌లు' } },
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
      en: 'Election Commission of India (ECI) reports confirm Palla Srinivasa Rao (TDP) won by 95,235 votes — the highest MLA victory margin across all 175 Andhra Pradesh seats in 2024. RISE advisory-role citation awaits final client sign-off.',
      te: 'పల్లా శ్రీనివాసరావు (TDP) 95,235 ఓట్ల మెజారిటీతో గెలిచినట్లు మరియు ఇది 2024 ఏపీలో అత్యధిక ఎమ్మెల్యే మెజారిటీ అని అధికారిక ECI గణాంకాలు నిర్ధారిస్తున్నాయి. RISE పాత్రపై తుది క్లయింట్ నిర్ధారణ పెండింగ్.',
    },
    needsVerification: true,
    sources: [
      {
        label: 'ECI Official 2024 AP PDF',
        url: 'https://www.eci.gov.in/eci-backend/public/all_files/AE-2024-statistical-report-AP/8-Constituency-Data-Summery-Report.pdf',
        tag: { en: 'Official', te: 'అధికారికం' },
      },
      {
        label: 'Deccan Chronicle',
        url: 'https://www.deccanchronicle.com/news/politics/pawan-and-lokesh-in-top-10-majorities-jagan-in-20th-place-and-naidu-at-36th-slot-897877',
        tag: { en: 'Press', te: 'ప్రెస్' },
      },
      {
        label: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Palla_Srinivasa_Rao',
        tag: { en: 'Reference', te: 'రిఫరెన్స్' },
      },
    ],
  },
  {
    id: 'srikakulam-pilot',
    tag: { en: 'District Pilot · North Andhra', te: 'జిల్లా పైలట్ · ఉత్తరాంధ్ర' },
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
      en: 'Established a repeatable blueprint for continuous tracking and evidence-led decision support across North Andhra constituencies (public naming clearance pending).',
      te: 'ఉత్తరాంధ్ర నియోజకవర్గాల్లో నిరంతర ట్రాకింగ్ మరియు ఆధారిత నిర్ణయాలకు ప్రామాణిక నమూనాగా నిలిచింది (బహిరంగ పేరుకు అనుమతి పెండింగ్).',
    },
    needsVerification: true,
  },
];

/** Page 8 — Five Decision Products */
export const DECISION_PRODUCTS: {
  id: string;
  code: string;
  title: BiText;
  cadence: BiText;
  desc: BiText;
  visualType: 'report' | 'scorecard' | 'matrix' | 'heatmap' | 'memo';
}[] = [
  {
    id: 'prod-ci-report',
    code: 'DP-01',
    title: { en: 'Constituency Intelligence Reports', te: 'నియోజకవర్గ నిఘా నివేదికలు' },
    cadence: { en: 'Baseline & Quarterly', te: 'బేస్‌లైన్ & త్రైమాసికం' },
    desc: {
      en: 'Booth-level spatial profiles, turnout elasticity, historical margin trajectories, and coalition diagnostics built for strategy leads.',
      te: 'వ్యూహకర్తల కోసం బూత్ స్థాయి GIS ప్రొఫైల్స్, పోలింగ్ విశ్లేషణ మరియు గత మెజారిటీ ధోరణులు.',
    },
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
    visualType: 'scorecard',
  },
  {
    id: 'prod-matrix',
    code: 'DP-03',
    title: { en: 'Candidate Positioning Matrices', te: 'అభ్యర్థి పొజిషనింగ్ మ్యాట్రిక్స్' },
    cadence: { en: 'Pre-Selection & Campaign', te: 'ఎంపిక & ప్రచార దశ' },
    desc: {
      en: 'Comparative quadrant analysis measuring candidate acceptability, coalition reach, and local narrative resonance against competing profiles.',
      te: 'ఆమోదయోగ్యత, కూటమి మద్దతు మరియు స్థానిక కథన బలం ఆధారంగా తులనాత్మక క్వాడ్రంట్ విశ్లేషణ.',
    },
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
    visualType: 'memo',
  },
];

/** Page 9 — Comparison Table: Static Polling vs RISE Continuous Intelligence */
export const COMPARISON_ROWS: {
  dimension: BiText;
  staticPolling: BiText;
  riseAdvantage: BiText;
}[] = [
  {
    dimension: { en: 'Intelligence Cadence', te: 'విశ్లేషణ విధానం' },
    staticPolling: { en: 'One-time point-in-time snapshot that ages rapidly', te: 'త్వరగా పాతబడే ఒకేసారి చేసే సర్వే నివేదిక' },
    riseAdvantage: { en: 'Living continuous dashboard updated through Election Day', te: 'ఎన్నికల రోజు వరకు నిరంతరం అప్‌డేట్ అయ్యే లైవ్ డ్యాష్‌బోర్డ్' },
  },
  {
    dimension: { en: 'Statistical Modelling', te: 'గణాంక మోడలింగ్' },
    staticPolling: { en: 'Raw aggregate percentages with broad margins of error', te: 'సాధారణ సగటు శాతాలు (అధిక లోపం అవకాశం)' },
    riseAdvantage: { en: 'MRP (Multilevel Regression with Poststratification) hyper-local estimates', te: 'MRP మోడలింగ్ ద్వారా సూక్ష్మ స్థానిక ఓటింగ్ అంచనాలు' },
  },
  {
    dimension: { en: 'Geographic Granularity', te: 'భౌగోళిక లోతు' },
    staticPolling: { en: 'District or state-level summaries hiding booth pockets', te: 'బూత్ స్థాయిని దాచే జిల్లా/రాష్ట్ర స్థాయి సారాంశాలు' },
    riseAdvantage: { en: '5-tier GIS spatial mapping down to individual booth clusters', te: 'బూత్ క్లస్టర్ల వరకు 5-స్థాయి GIS స్పేషియల్ మ్యాపింగ్' },
  },
  {
    dimension: { en: 'Field Footprint', te: 'క్షేత్రస్థాయి ఉనికి' },
    staticPolling: { en: 'Short-term outsourced enumerators without local context', te: 'స్థానిక అవగాహన లేని తాత్కాలిక సిబ్బంది' },
    riseAdvantage: { en: 'Deep Andhra Pradesh, Telangana & Karnataka ground network', te: 'ఆంధ్రప్రదేశ్, తెలంగాణ & కర్ణాటకలో బలమైన క్షేత్ర నెట్‌వర్క్' },
  },
  {
    dimension: { en: 'Independence', te: 'నిష్పాక్షికత' },
    staticPolling: { en: 'Often bundled with publicity or partisan PR agencies', te: 'చాలాసార్లు PR / ప్రచార ఏజెన్సీలతో ముడిపడి ఉంటుంది' },
    riseAdvantage: { en: 'Strictly independent, non-partisan advisory with NDA confidentiality', te: 'పూర్తిగా స్వతంత్ర, పక్షపాతరహిత మరియు కఠిన గోప్యతా నిబద్ధత' },
  },
];

/** Page 9-10 — Official 5 PDF FAQs */
export const OFFICIAL_FAQS: { q: BiText; a: BiText }[] = [
  {
    q: { en: 'Is RISE affiliated with any political party?', te: 'RISE ఏదైనా రాజకీయ పార్టీకి అనుబంధంగా ఉందా?' },
    a: {
      en: 'No. RISE is an independent, non-partisan advisory firm providing research and decision support across party lines.',
      te: 'కాదు. RISE పూర్తిగా స్వతంత్ర, పక్షపాతరహిత సలహా సంస్థ; పార్టీ భేదాలు లేకుండా పరిశోధన మరియు నిర్ణయ మద్దతు అందిస్తుంది.',
    },
  },
  {
    q: { en: 'How does RISE differ from traditional survey agencies?', te: 'సాధారణ సర్వే ఏజెన్సీల కంటే RISE ఎలా భిన్నంగా ఉంటుంది?' },
    a: {
      en: 'Traditional agencies deliver point-in-time poll data that ages quickly. RISE runs a continuous intelligence layer combining GIS mapping, MRP modelling and daily war-room monitoring.',
      te: 'సాధారణ సంస్థలు త్వరగా పాతబడే ఒకేసారి నివేదికలను ఇస్తాయి. RISE GIS మ్యాపింగ్, MRP మోడలింగ్ మరియు రోజువారీ వార్-రూమ్ పర్యవేక్షణతో నిరంతర నిఘా వ్యవస్థను అందిస్తుంది.',
    },
  },
  {
    q: { en: 'What geographic levels does RISE cover?', te: 'RISE ఏ భౌగోళిక స్థాయిలలో విశ్లేషణ చేస్తుంది?' },
    a: {
      en: 'Five tiers: State, Parliamentary Constituency, Assembly Constituency, Mandal/Ward and Booth, down to voter sentiment indexing.',
      te: 'ఐదు స్థాయిలు: రాష్ట్రం, పార్లమెంట్ నియోజకవర్గం, అసెంబ్లీ నియోజకవర్గం, మండలం/వార్డు మరియు బూత్ స్థాయి వరకు.',
    },
  },
  {
    q: { en: 'What is the typical scope of an engagement?', te: 'సాధారణంగా RISE సేవల పరిధి ఎలా ఉంటుంది?' },
    a: {
      en: 'Options range from focused Diagnostic Baseline Studies to recurring Continuous Intelligence Retainers and full Election Cycle Command Centre management.',
      te: 'బేస్‌లైన్ డయాగ్నస్టిక్ అధ్యయనాల నుండి నిరంతర నిఘా రిటైనర్లు మరియు పూర్తి ఎన్నికల కమాండ్ సెంటర్ నిర్వహణ వరకు.',
    },
  },
  {
    q: { en: 'How is data confidentiality handled?', te: 'డేటా గోప్యతను ఎలా కాపాడుతారు?' },
    a: {
      en: 'All constituency research, voter data, candidate assessments and strategic memos belong to the client and are covered by strict confidentiality protocols.',
      te: 'అన్ని నియోజకవర్గ పరిశోధనలు, ఓటర్ డేటా, అభ్యర్థి మూల్యాంకనాలు మరియు వ్యూహాత్మక మెమోలు క్లయింట్ సొంతం మరియు కఠిన గోప్యతా నియమాల కింద రక్షించబడతాయి.',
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
      en: 'Transitioning from journalism into structured electoral science, he specialises in psephology, constituency profiling, booth-level research, candidate assessment, survey frameworks and election war rooms across Andhra Pradesh, Telangana and Karnataka.',
      te: 'జర్నలిజం నుండి ఎన్నికల శాస్త్ర రంగంలోకి అడుగుపెట్టిన ఆయన, ఆంధ్రప్రదేశ్, తెలంగాణ మరియు కర్ణాటకలలో సెఫాలజీ, నియోజకవర్గ ప్రొఫైలింగ్, బూత్ స్థాయి పరిశోధన, అభ్యర్థి మూల్యాంకనం మరియు ఎన్నికల వార్ రూమ్‌లలో నిపుణులు.',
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
        },
        {
          label: 'The Tribune',
          url: 'https://www.tribuneindia.com/news/business/national-recognition-for-dr-praveen-pullata-nivam-wellness-wins-indias-leading-ayurveda-wellness-brand-award/',
          tag: { en: 'PR Release', te: 'PR విడుదల' },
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
      desc: { en: 'Educational outreach, capacity building, and future leadership pathways.', te: 'విద్యా వ్యాప్తి మరియు నైపుణ్య అభివృద్ధి కార్యక్రమాలు.' },
      sources: [
        {
          label: 'HMTV Live',
          url: 'https://www.hmtvlive.com/telugu-news/srikakulam/minister-atchannaidu-unveils-rise-global-campus-logo-in-ichchapuram-185828',
          tag: { en: 'Ichchapuram', te: 'ఇచ్ఛాపురం' },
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

/** Placeholder Testimonials (hidden by SITE_FLAGS.showTestimonials = false) */
export const TESTIMONIALS_LIST: { quote: BiText; author: BiText; role: BiText }[] = [];
