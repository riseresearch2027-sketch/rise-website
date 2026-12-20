import type { Lang } from './translations';

export type RegionKey = 'north-andhra' | 'coastal-andhra' | 'rayalaseema';
export type PublicationKind = 'Reports' | 'Studies' | 'Briefings';

export interface LocalizedText {
  en: string;
  te: string;
}

export interface UpdateItem {
  id: string;
  category: 'Initiative' | 'Research' | 'Activity' | 'Survey';
  categoryTe: string;
  date: string;
  dateTe: string;
  title: LocalizedText;
  summary: LocalizedText;
  body: LocalizedText[];
  image: string;
  region: RegionKey;
  featured?: boolean;
  location: LocalizedText;
  sourceName?: string;
  sourceUrl?: string;
  note?: LocalizedText;
}

export interface PublicationItem {
  id: string;
  kind: PublicationKind;
  kindTe: string;
  date: string;
  pages?: number;
  title: LocalizedText;
  excerpt: LocalizedText;
  highlights: LocalizedText[];
  region: RegionKey;
  tag: LocalizedText;
  sourceName?: string;
  sourceUrl?: string;
}

export interface FieldActivity {
  id: string;
  label: LocalizedText;
  location: LocalizedText;
  date: string;
  region: RegionKey;
  image: string;
  summary: LocalizedText;
  sourceUrl?: string;
}

export interface NewsItem {
  id: string;
  type: 'Media Coverage' | 'Feature Profile' | 'Survey Coverage' | 'Press Note' | 'Press Release';
  typeTe: string;
  date: string;
  dateTe: string;
  title: LocalizedText;
  excerpt: LocalizedText;
  body: LocalizedText[];
  image: string;
  source: string;
  sourceUrl?: string;
  note?: LocalizedText;
}

export interface GalleryPhoto {
  id: string;
  image: string;
  caption: LocalizedText;
  location: LocalizedText;
  date: string;
  region: RegionKey;
}

export interface RegionInfo {
  key: RegionKey;
  name: LocalizedText;
  shortDesc: LocalizedText;
  overview: LocalizedText;
  districts: LocalizedText;
  metrics: { label: LocalizedText; value: string }[];
  focusAreas: LocalizedText[];
}

export interface CorporateEntity {
  name: string;
  cin: string;
  incorporated: string;
  roc: string;
  address: string;
  links: { label: string; url: string }[];
}

export interface MlaRankRow {
  rank: number;
  name: string;
  nameTe: string;
  constituency: string;
  constituencyTe: string;
  note?: string;
}

export interface HeroSlide {
  id: string;
  image: string;
  backdropImage?: string;
  isPortrait?: boolean;
  alt: LocalizedText;
  location: LocalizedText;
  caption?: LocalizedText;
  objectPosition?: string;
}

export interface FeaturedReel {
  src: string;
  poster?: string;
  duration: string;
  eyebrow: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
}

export const FEATURED_REEL: FeaturedReel = {
  src: '/videos/rise-featured-reel.mp4',
  duration: '0:56',
  eyebrow: { en: 'RISE Reel', te: 'RISE రీల్' },
  title: {
    en: 'RISE in Action',
    te: 'RISE ప్రస్థానం',
  },
  subtitle: {
    en: 'Awards, surveys & outreach',
    te: 'పురస్కారాలు, సర్వేలు & సేవలు',
  },
};

export interface TickerItem {
  id: string;
  date: LocalizedText;
  title: LocalizedText;
  href: string;
  external?: boolean;
}

export interface MediaClipping {
  id: string;
  outlet: string;
  date: string;
  dateTe: string;
  title: LocalizedText;
  summary: LocalizedText;
  image: string;
  imageTone: 'default' | 'white' | 'gray';
  sourceUrl: string;
  note?: LocalizedText;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-founder',
    image: '/images/client/praveen-pullata-cutout.png',
    backdropImage: '/images/hero-speaker.jpg',
    isPortrait: true,
    alt: {
      en: 'Dr. Praveen Pullata — Founder & Director, RISE (Research | Consulting | Management)',
      te: 'డా. ప్రవీణ్ పుల్లట — వ్యవస్థాపకులు & డైరెక్టర్, RISE',
    },
    location: { en: 'Dr. Praveen Pullata · Founder, RISE', te: 'డా. ప్రవీణ్ పుల్లట · వ్యవస్థాపకులు, RISE' },
  },
  {
    id: 'slide-dialogue',
    image: '/images/hero-speaker.jpg',
    alt: {
      en: 'RISE speaker addressing a community gathering in Andhra Pradesh',
      te: 'ఆంధ్రప్రదేశ్‌లో ప్రజా సమావేశంలో మాట్లాడుతున్న RISE ప్రతినిధి',
    },
    location: { en: 'Field engagement · Andhra Pradesh', te: 'క్షేత్రస్థాయి పని · ఆంధ్రప్రదేశ్' },
    objectPosition: 'object-[28%_22%]',
  },
  {
    id: 'slide-interaction',
    image: '/images/latest-featured.jpg',
    alt: {
      en: 'Community Interaction Programme small-group discussion',
      te: 'ప్రజా సంభాషణ కార్యక్రమంలో చిన్న సమూహ చర్చ',
    },
    location: { en: 'Community Interaction · Coastal Andhra', te: 'ప్రజా సంభాషణ · కోస్తాంధ్ర' },
    objectPosition: 'object-center',
  },
  {
    id: 'slide-health',
    image: '/images/field-health.jpg',
    alt: {
      en: 'Preventive healthcare outreach conversation with senior residents',
      te: 'వృద్ధులతో ఆరోగ్య సేవల సంప్రదింపు కార్యక్రమం',
    },
    location: { en: 'Health outreach · Srikakulam', te: 'ఆరోగ్య సేవలు · శ్రీకాకుళం' },
    objectPosition: 'object-center',
  },
  {
    id: 'slide-saplings',
    image: '/images/field-saplings.jpg',
    alt: {
      en: 'Volunteers planting saplings during a community initiative',
      te: 'సామాజిక కార్యక్రమంలో మొక్కలు నాటుతున్న వాలంటీర్లు',
    },
    location: { en: 'Community initiative · Rayalaseema', te: 'సామాజిక కార్యక్రమం · రాయలసీమ' },
    objectPosition: 'object-center',
  },
];

export const TICKER_ITEMS: TickerItem[] = [
  {
    id: 'tick-sompeta',
    date: { en: '01 Dec 2026', te: '01 డిసెం 2026' },
    title: {
      en: 'Free mega cancer screening camp at Sompeta Govt. Hospital, Srikakulam',
      te: 'సోంపేట ప్రభుత్వ ఆసుపత్రిలో ఉచిత మెగా క్యాన్సర్ స్క్రీనింగ్ శిబిరం',
    },
    href: '/newsroom',
  },
  {
    id: 'tick-kadapa',
    date: { en: '29 Sep 2026', te: '29 సెప్టెం 2026' },
    title: {
      en: 'Kadapa & Anantapur district voter sentiment survey findings covered by OneIndia Telugu',
      te: 'కడప, అనంతపురం జిల్లాల సర్వే వివరాలను ప్రచురించిన వన్‌ఇండియా తెలుగు',
    },
    href: '/research?kind=Studies',
  },
  {
    id: 'tick-mla',
    date: { en: '15 Jun 2026', te: '15 జూన్ 2026' },
    title: {
      en: 'RISE Survey 2026: Andhra Pradesh Top 10 Performing MLAs — Gadde Rama Mohan ranks first',
      te: 'RISE సర్వే 2026: ఏపీ టాప్ 10 ఎమ్మెల్యేలు — గద్దె రామ్మోహన్‌కు ప్రథమ స్థానం',
    },
    href: '/research',
  },
  {
    id: 'tick-oktelugu',
    date: { en: '21 May 2025', te: '21 మే 2025' },
    title: {
      en: 'Vizianagaram & Kakinada parliamentary survey coverage published by OkTelugu',
      te: 'విజయనగరం, కాకినాడ సర్వే కవరేజ్ — OkTelugu',
    },
    href: '/research?kind=Studies',
  },
  {
    id: 'tick-records',
    date: { en: '25 Jan 2025', te: '25 జన 2025' },
    title: {
      en: 'Daily Excelsior: Dr. Praveen Pullata listed in World Book of Records (UK)',
      te: 'డైలీ ఎక్సెల్సియర్: వరల్డ్ బుక్ ఆఫ్ రికార్డ్స్ (UK)లో డా. ప్రవీణ్ పుల్లట',
    },
    href: '/about#leadership',
  },
];

export const AWARDS_PHOTOS: GalleryPhoto[] = [
  {
    id: 'award-wbr-cert',
    image: '/images/awards/world-book-records-cert-2025.jpg',
    caption: {
      en: 'World Book of Records (London) — Certificate, Medal & Trophy, Dubai 2025',
      te: 'వరల్డ్ బుక్ ఆఫ్ రికార్డ్స్ (లండన్) — ధృవపత్రం, పతకం & ట్రోఫీ, దుబాయ్ 2025',
    },
    location: { en: 'Dubai, UAE', te: 'దుబాయ్, యూఏఈ' },
    date: '2025',
    region: 'coastal-andhra',
  },
  {
    id: 'award-wbr-stage',
    image: '/images/awards/world-book-records-stage-2025.jpg',
    caption: {
      en: 'World Book of Records (London) award presentation on stage, Dubai 2025',
      te: 'దుబాయ్ 2025 వేదికపై వరల్డ్ బుక్ ఆఫ్ రికార్డ్స్ (లండన్) పురస్కార ప్రదానం',
    },
    location: { en: 'Dubai, UAE', te: 'దుబాయ్, యూఏఈ' },
    date: '2025',
    region: 'coastal-andhra',
  },
  {
    id: 'award-et-stage',
    image: '/images/awards/et-leadership-stage-2025.jpg',
    caption: {
      en: 'ET Leadership Excellence Awards 2025 (North) — Trophy presentation',
      te: 'ET లీడర్‌షిప్ ఎక్సలెన్స్ అవార్డ్స్ 2025 — పురస్కార ప్రదానం',
    },
    location: { en: 'Hyatt Regency, Dehradun', te: 'హయత్ రీజెన్సీ, డెహ్రాడూన్' },
    date: '21 Dec 2025',
    region: 'coastal-andhra',
  },
  {
    id: 'award-et-trophy',
    image: '/images/awards/et-leadership-trophy-2025.jpg',
    caption: {
      en: 'Dr. Praveen Pullata with the ET Leadership Excellence Awards 2025 trophy',
      te: 'ET లీడర్‌షిప్ ఎక్సలెన్స్ అవార్డ్స్ 2025 ట్రోఫీతో డా. ప్రవీణ్ పుల్లట',
    },
    location: { en: 'Hyatt Regency, Dehradun', te: 'హయత్ రీజెన్సీ, డెహ్రాడూన్' },
    date: '21 Dec 2025',
    region: 'coastal-andhra',
  },
  {
    id: 'award-bharat-vibhushan',
    image: '/images/awards/bharat-vibhushan-puraskar.jpg',
    caption: {
      en: 'Bharat Vibhushan Puraskar honour presented at ICSRR ceremony',
      te: 'ICSRR వేడుకలో భారత్ విభూషణ్ పురస్కార సత్కారం',
    },
    location: { en: 'New Delhi, India', te: 'న్యూఢిల్లీ, భారతదేశం' },
    date: 'Recognition',
    region: 'coastal-andhra',
  },
  {
    id: 'award-et-now',
    image: '/images/awards/et-now-award-ceremony.jpg',
    caption: {
      en: 'Framed award medal & citation ceremony featured on ET NOW',
      te: 'ET NOW వేదికపై పతకం & ప్రశంసా పత్రం ప్రదానం',
    },
    location: { en: 'India', te: 'భారతదేశం' },
    date: 'Recognition',
    region: 'coastal-andhra',
  },
];

export const MEDIA_CLIPPINGS: MediaClipping[] = [
  {
    id: 'clip-oneindia-mla',
    outlet: 'OneIndia Telugu',
    date: '15 Jun 2026',
    dateTe: '15 జూన్ 2026',
    title: {
      en: 'RISE Survey 2026: Top 10 Performing MLAs of Andhra Pradesh announced',
      te: 'RISE సర్వే 2026: ఏపీలో టాప్ 10 బెస్ట్ ఎమ్మెల్యేలు వీరే',
    },
    summary: {
      en: 'Comprehensive constituency performance evaluation ranking Gadde Rama Mohan (Vijayawada East) first, Kotamreddy Sridhar Reddy second, and Minister Nimmala Rama Naidu third.',
      te: 'నాయకత్వ పటిమ, ప్రజా సేవ మరియు అభివృద్ధి సూచీల ఆధారంగా గద్దె రామ్మోహన్‌కు ప్రథమ స్థానం, కోటంరెడ్డి శ్రీధర్ రెడ్డికి ద్వితీయ స్థానం.',
    },
    image: '/images/media/oneindia_mla.jpg',
    imageTone: 'default',
    sourceUrl:
      'https://telugu.oneindia.com/news/andhra-pradesh/rise-survey-2026-top-10-performing-mlas-of-andhra-pradesh-announced-gadde-rama-mohan-ranks-first-492141.html',
  },
  {
    id: 'clip-hmtv-sompeta',
    outlet: 'HMTV Live',
    date: '01 Dec 2026',
    dateTe: '01 డిసెం 2026',
    title: {
      en: 'Free mega cancer screening camp for women and men in Sompeta',
      te: 'సోంపేటలో మహిళలు & పురుషులకు ఉచిత మెగా క్యాన్సర్ స్క్రీనింగ్ శిబిరం',
    },
    summary: {
      en: 'Joint healthcare outreach by RISE and Mahatma Gandhi Cancer Hospital deploying a 15-member medical team at Sompeta Government Hospital, with Dr. Bendalam Ashok as chief guest.',
      te: 'మహాత్మా గాంధీ క్యాన్సర్ ఆసుపత్రి సహకారంతో 15 మంది ప్రత్యేక వైద్య బృందం సేవలందించిన ఉచిత వైద్య శిబిరం.',
    },
    image: '/images/media/hmtv_sompeta.jpg',
    imageTone: 'white',
    sourceUrl:
      'https://assets.hmtvlive.com/telugu-news/srikakulam/free-mega-cancer-screening-camp-for-women-and-men-219430',
  },
  {
    id: 'clip-founder-mag',
    outlet: 'Founder Magazine',
    date: '10 Jul 2024',
    dateTe: '10 జులై 2024',
    title: {
      en: 'Crafting political success: the rise of Praveen Pullata',
      te: 'రాజకీయ వ్యూహాల్లో RISE & ప్రవీణ్ పుల్లట ప్రయాణం',
    },
    summary: {
      en: 'Feature profile detailing Dr. Praveen Pullata’s transition from journalism to founding RISE, noting data-driven strategy and 2022–2024 industry awards.',
      te: 'జర్నలిజం నుండి డేటా ఆధారిత రాజకీయ పరిశోధనా సంస్థ RISE స్థాపన వరకు డా. ప్రవీణ్ పుల్లట ప్రస్థానం.',
    },
    image: '/images/media/foundermag.jpg',
    imageTone: 'default',
    sourceUrl:
      'https://foundermagazine.in/crafting-political-success-the-rise-of-praveen-pullata/',
  },
  {
    id: 'clip-daily-excelsior',
    outlet: 'Daily Excelsior',
    date: '25 Jan 2025',
    dateTe: '25 జన 2025',
    title: {
      en: 'Dr. Praveen Pullata enters the World Book of Records',
      te: 'వరల్డ్ బుక్ ఆఫ్ రికార్డ్స్‌లో డా. ప్రవీణ్ పుల్లట',
    },
    summary: {
      en: 'Report covering Dr. Praveen Pullata’s recognition by World Book of Records, UK for election survey analytics across Karnataka, Telangana, and Andhra Pradesh.',
      te: 'కర్ణాటక, తెలంగాణ మరియు ఆంధ్రప్రదేశ్ ఎన్నికల సర్వే విశ్లేషణలకు వరల్డ్ బుక్ ఆఫ్ రికార్డ్స్ గుర్తింపుపై కథనం.',
    },
    image: '/images/awards/world-book-records-stage-2025.jpg',
    imageTone: 'default',
    sourceUrl:
      'https://www.dailyexcelsior.com/dr-praveen-pullata-enters-the-world-book-of-records/',
    note: {
      en: 'Source note: The original Daily Excelsior page carries a PNN syndicated press-release disclaimer stating PTI takes no editorial responsibility.',
      te: 'మూల గమనిక: అసలు డైలీ ఎక్సెల్సియర్ కథనంలో PNN సిండికేటెడ్ ప్రెస్-రిలీజ్ డిస్‌క్లెయిమర్ ఉంది.',
    },
  },
];

export const SOCIAL_LINKS = {
  x: 'https://x.com/praveenpullata',
  linkedin: 'https://in.linkedin.com/in/praveenpullata',
  teapaw: 'https://www.teapaw.org/praveenpullata',
  nitter: 'https://nitter.cf/praveenpullata',
  politicalXray: 'https://www.sotwe.com/hashtag/PoliticalXRay2026?lang=en',
  mca: 'https://www.mca.gov.in/',
  eci: 'https://www.eci.gov.in/',
};

export const FOUNDER_PROFILE = {
  name: { en: 'Dr. Praveen Pullata', te: 'డా. ప్రవీణ్ పుల్లట' },
  role: {
    en: 'Founder & Director, RISE — Research, Consulting & Management',
    te: 'వ్యవస్థాపకులు & డైరెక్టర్, RISE — పరిశోధన, కన్సల్టింగ్ & నిర్వహణ',
  },
  portrait: '/images/client/praveen-pullata.jpg',
  bio: [
    {
      en: 'Transitioning from journalism into political research and public strategy, Dr. Praveen Pullata founded RISE (Indian Political Research and Analysis) with over 15 years of experience in election dynamics, campaign management, and data-driven governance consulting across Andhra Pradesh and Telangana.',
      te: 'జర్నలిజం రంగం నుండి రాజకీయ పరిశోధన మరియు ప్రజా వ్యూహ రంగానికి అడుగుపెట్టిన డా. ప్రవీణ్ పుల్లట, ఆంధ్రప్రదేశ్ మరియు తెలంగాణ రాష్ట్రాలలో 15 సంవత్సరాలకు పైగా ఎన్నికల విశ్లేషణ, ప్రచార నిర్వహణ మరియు డేటా ఆధారిత కన్సల్టింగ్ అనుభవంతో RISE సంస్థను స్థాపించారు.',
    },
    {
      en: 'Through RISE surveys, public healthcare initiatives such as the Sompeta free mega cancer screening camp, and constituency-level analytics, his work bridges rigorous field research with grassroots public engagement.',
      te: 'RISE సర్వేలు, సోంపేట ఉచిత మెగా క్యాన్సర్ స్క్రీనింగ్ శిబిరం వంటి ప్రజా ఆరోగ్య కార్యక్రమాలు మరియు నియోజకవర్గ స్థాయి విశ్లేషణల ద్వారా క్షేత్రస్థాయి పరిశోధనను ప్రజా భాగస్వామ్యంతో అనుసంధానిస్తున్నారు.',
    },
  ],
    recognitions: [
    {
      title: { en: 'World Book of Records (London) — Dubai 2025', te: 'వరల్డ్ బుక్ ఆఫ్ రికార్డ్స్ (లండన్) — దుబాయ్ 2025' },
      source: 'Certificate & Daily Excelsior · 25 Jan 2025',
      url: 'https://www.dailyexcelsior.com/dr-praveen-pullata-enters-the-world-book-of-records/',
    },
    {
      title: { en: 'ET Leadership Excellence Awards 2025 (North)', te: 'ET లీడర్‌షిప్ ఎక్సలెన్స్ అవార్డ్స్ 2025' },
      source: 'Hyatt Regency, Dehradun · 21 Dec 2025',
      url: '#awards-gallery',
    },
    {
      title: { en: 'Bharat Vibhushan Puraskar & ET NOW Honour', te: 'భారత్ విభూషణ్ పురస్కారం & ET NOW సత్కారం' },
      source: 'ICSRR & ET NOW Ceremonies',
      url: '#awards-gallery',
    },
    {
      title: { en: 'Best Election Strategist — Indian Business Awards 2024', te: 'ఉత్తమ ఎన్నికల వ్యూహకర్త — ఇండియన్ బిజినెస్ అవార్డ్స్ 2024' },
      source: 'Founder Magazine · 10 Jul 2024',
      url: 'https://foundermagazine.in/crafting-political-success-the-rise-of-praveen-pullata/',
    },
  ],
  profileLinks: [
    { label: 'X Profile', url: SOCIAL_LINKS.x },
    { label: 'LinkedIn', url: SOCIAL_LINKS.linkedin },
    { label: 'TeaPaw Post Archive', url: SOCIAL_LINKS.teapaw },
    { label: 'Nitter Mirror', url: SOCIAL_LINKS.nitter },
    {
      label: 'AsiaConnect Magazine',
      url: 'https://asiaconnectmagazine.com/mastering-political-landscapes-the-success-story-of-praveen-pullata/',
    },
    {
      label: 'Founder Magazine',
      url: 'https://foundermagazine.in/crafting-political-success-the-rise-of-praveen-pullata/',
    },
  ],
};

export const CORPORATE_ENTITIES: CorporateEntity[] = [
  {
    name: 'RYT Research and Rise Private Limited',
    cin: 'U42900AP2023PTC112392',
    incorporated: '16 Sep 2023',
    roc: 'ROC Vijayawada · Andhra Pradesh',
    address: '54-19-20/12C, First Floor, Road No 1, Patamatalanka, Vijayawada (Urban), Krishna, AP 520008',
    links: [
      {
        label: 'ZaubaCorp Record',
        url: 'https://www.zaubacorp.com/RYT-RESEARCH-AND-RISE-PRIVATE-LIMITED-U42900AP2023PTC112392',
      },
    ],
  },
  {
    name: 'RISE Good Soul Private Limited',
    cin: 'U56290TS2024PTC191588',
    incorporated: '30 Nov 2024',
    roc: 'ROC Hyderabad · Telangana',
    address: 'H No 8-3-231/1/2/A, KL Towers, Srikrishnanagar, Khairatabad, Hyderabad, Telangana 500045',
    links: [
      {
        label: 'IndiaFilings Record',
        url: 'https://www.indiafilings.com/search/rise-good-soul-private-limited-cin-U56290TS2024PTC191588',
      },
      {
        label: 'TheCompanyCheck',
        url: 'https://www.thecompanycheck.com/company/rise-good-soul-private-limited/U56290TS2024PTC191588',
      },
    ],
  },
  {
    name: 'RISE Wellness Private Limited',
    cin: 'U86100AP2024PTC116191',
    incorporated: '30 Sep 2024',
    roc: 'ROC Vijayawada · Andhra Pradesh',
    address: '57-15-14A, 1F-201, Postal Colony Revenue Ward 9, Patamata, Vijayawada (Urban), AP 520010',
    links: [
      {
        label: 'IndiaFilings Record',
        url: 'https://www.indiafilings.com/search/rise-wellness-private-limited-cin-U86100AP2024PTC116191',
      },
    ],
  },
];

/**
 * Exact Top 10 Performing MLAs reported in OneIndia Telugu (15 Jun 2026)
 * citing the RISE Survey 2026.
 */
export const SURVEY_TOP_10_MLAS: MlaRankRow[] = [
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

export const LATEST_UPDATES: UpdateItem[] = [
  {
    id: 'community-interaction-programme',
    category: 'Initiative',
    categoryTe: 'కార్యక్రమం',
    date: '01 Dec 2026',
    dateTe: '01 డిసెం 2026',
    title: {
      en: 'Community Interaction Programme',
      te: 'ప్రజా సంభాషణ కార్యక్రమం',
    },
    summary: {
      en: 'A field-level engagement to understand local priorities and discuss possible solutions.',
      te: 'స్థానిక ప్రాధాన్యతలను తెలుసుకొని, సాధ్యమైన పరిష్కారాలపై చర్చించే క్షేత్రస్థాయి కార్యక్రమం.',
    },
    body: [
      {
        en: 'RISE field coordinators organize small-group dialogues across Andhra Pradesh with residents, panchayat representatives, women groups, and youth to document local priorities directly from the community.',
        te: 'RISE క్షేత్రస్థాయి సమన్వయకర్తలు ఆంధ్రప్రదేశ్ అంతటా నివాసితులు, పంచాయతీ ప్రతినిధులు, మహిళా బృందాలు మరియు యువతతో చిన్న సమూహాల చర్చలను నిర్వహించి స్థానిక ప్రాధాన్యతలను నమోదు చేస్తారు.',
      },
      {
        en: 'Insights gathered from the field feed into constituency-level surveys, health outreach camps, and strategic briefings tracked under RISE Research, Consulting & Management.',
        te: 'క్షేత్రస్థాయి నుండి సేకరించిన అంశాలు నియోజకవర్గ స్థాయి సర్వేలు, వైద్య శిబిరాలు మరియు వ్యూహాత్మక నివేదికల రూపకల్పనకు తోడ్పడతాయి.',
      },
    ],
    image: '/images/latest-featured.jpg',
    region: 'coastal-andhra',
    featured: true,
    location: { en: 'Andhra Pradesh', te: 'ఆంధ్రప్రదేశ్' },
  },
  {
    id: 'rise-survey-2026-top-10-mlas',
    category: 'Research',
    categoryTe: 'పరిశోధన',
    date: '15 Jun 2026',
    dateTe: '15 జూన్ 2026',
    title: {
      en: 'RISE Survey 2026: Top 10 performing MLAs of Andhra Pradesh',
      te: 'RISE సర్వే 2026: ఏపీలో టాప్ 10 పనితీరు కనబరిచిన ఎమ్మెల్యేలు',
    },
    summary: {
      en: 'Statewide field assessment evaluating leadership, results-driven service, and public connect — with Vijayawada East MLA Gadde Rama Mohan ranked first.',
      te: 'నాయకత్వ పటిమ, ఫలితాల ఆధారిత సేవ మరియు ప్రజా అనుసంధానం ఆధారంగా విడుదలైన రాష్ట్రస్థాయి నివేదిక — గద్దె రామ్మోహన్‌కు ప్రథమ స్థానం.',
    },
    body: [
      {
        en: 'Reported by Telugu Oneindia on 15 June 2026, the RISE Survey 2026 evaluated Andhra Pradesh MLAs on Leadership, Performance, and People First parameters including constituency development and grassroots accessibility.',
        te: '15 జూన్ 2026న తెలుగు వన్‌ఇండియా ప్రచురించిన కథనం ప్రకారం, నాయకత్వ పటిమ, ప్రజా సేవ మరియు నియోజకవర్గ అభివృద్ధి సూచీల ఆధారంగా RISE సర్వే 2026 టాప్ 10 ఎమ్మెల్యేలను ప్రకటించింది.',
      },
      {
        en: 'Top 3 ranked representatives: (1) Gadde Rama Mohan — Vijayawada East, (2) Kotamreddy Sridhar Reddy — Nellore Rural, and (3) Minister Nimmala Rama Naidu — Palakollu. View the complete Top 10 table in our Research section.',
        te: 'మొదటి 3 స్థానాలు: (1) గద్దె రామ్మోహన్ (విజయవాడ తూర్పు), (2) కోటంరెడ్డి శ్రీధర్ రెడ్డి (నెల్లూరు రూరల్), (3) మంత్రి నిమ్మల రామానాయుడు (పాలకొల్లు). పూర్తి టాప్ 10 జాబితాను పరిశోధన పేజీలో చూడవచ్చు.',
      },
    ],
    image: '/images/media/oneindia_mla.jpg',
    region: 'coastal-andhra',
    location: { en: 'Andhra Pradesh (Statewide)', te: 'ఆంధ్రప్రదేశ్ (రాష్ట్రవ్యాప్తంగా)' },
    sourceName: 'OneIndia Telugu',
    sourceUrl: 'https://telugu.oneindia.com/news/andhra-pradesh/rise-survey-2026-top-10-performing-mlas-of-andhra-pradesh-announced-gadde-rama-mohan-ranks-first-492141.html',
  },
  {
    id: 'sompeta-cancer-screening-camp',
    category: 'Initiative',
    categoryTe: 'కార్యక్రమం',
    date: '01 Dec 2026',
    dateTe: '01 డిసెం 2026',
    title: {
      en: 'Free mega cancer screening camp in Sompeta, Srikakulam',
      te: 'సోంపేటలో ఉచిత మెగా క్యాన్సర్ స్క్రీనింగ్ శిబిరం',
    },
    summary: {
      en: 'Organized under Dr. Praveen Pullata with Mahatma Gandhi Cancer Hospital at Sompeta Government Hospital — free screenings for women and men.',
      te: 'డా. ప్రవీణ్ పుల్లట ఆధ్వర్యంలో మహాత్మా గాంధీ క్యాన్సర్ ఆసుపత్రి సహకారంతో సోంపేట ప్రభుత్వ ఆసుపత్రిలో ఉచిత క్యాన్సర్ పరీక్షలు.',
    },
    body: [
      {
        en: 'Covered by HMTV on 1 December 2026, the free mega screening camp at Sompeta Government Hospital deployed a 15-member specialized medical team in partnership with Mahatma Gandhi Cancer Hospital.',
        te: '1 డిసెంబర్ 2026న HMTV ప్రచురించిన కథనం ప్రకారం, మహాత్మా గాంధీ క్యాన్సర్ ఆసుపత్రి సహకారంతో 15 మంది ప్రత్యేక వైద్య బృందం సోంపేట ప్రభుత్వ ఆసుపత్రిలో సేవలందించింది.',
      },
      {
        en: 'Services included free breast cancer, cervical cancer, scanning, and Pap smear screenings for women aged 25+, alongside free oral cancer screening for men. Ichchapuram MLA and Government Whip Dr. Bendalam Ashok attended as chief guest.',
        te: '25 ఏళ్లు పైబడిన మహిళలకు ఉచిత రొమ్ము, గర్భాశయ క్యాన్సర్ పరీక్షలు, స్కానింగ్ మరియు పాప్ స్మియర్ పరీక్షలు; పురుషులకు ఉచిత నోటి క్యాన్సర్ పరీక్షలు నిర్వహించారు. ముఖ్య అతిథిగా ఇచ్చాపురం ఎమ్మెల్యే డా. బెందాళం అశోక్ పాల్గొన్నారు.',
      },
    ],
    image: '/images/media/hmtv_sompeta.jpg',
    region: 'north-andhra',
    location: { en: 'Sompeta, Srikakulam District', te: 'సోంపేట, శ్రీకాకుళం జిల్లా' },
    sourceName: 'HMTV Live',
    sourceUrl: 'https://assets.hmtvlive.com/telugu-news/srikakulam/free-mega-cancer-screening-camp-for-women-and-men-219430',
  },
  {
    id: 'kadapa-anantapur-survey-2026',
    category: 'Activity',
    categoryTe: 'కార్యకలాపం',
    date: '29 Sep 2026',
    dateTe: '29 సెప్టెం 2026',
    title: {
      en: 'Kadapa & Anantapur district survey: voter sentiment overview',
      te: 'కడప, అనంతపురం జిల్లాలపై తాజా సర్వే విశ్లేషణ',
    },
    summary: {
      en: 'Constituency-level assessment examining shifting voter alignment across key Rayalaseema segments ahead of local-body polls.',
      te: 'రాయలసీమలోని ప్రధాన నియోజకవర్గాల్లో మారుతున్న ఓటర్ల మనోభావాలపై RISE క్షేత్రస్థాయి సర్వే.',
    },
    body: [
      {
        en: 'Published by Telugu Oneindia on 29 September 2026, RISE shared constituency-wise findings across YSR Kadapa and Anantapur districts analyzing voter sentiment between the NDA alliance and YSRCP.',
        te: '29 సెప్టెంబర్ 2026న తెలుగు వన్‌ఇండియా ప్రచురించిన కథనం ప్రకారం, వైఎస్సార్ కడప మరియు అనంతపురం జిల్లాలలో ఎన్డీయే మరియు వైఎస్సార్సీపీ పట్ల ప్రజల ధోరణిని RISE నియోజకవర్గాల వారీగా విశ్లేషించింది.',
      },
      {
        en: 'The published summary flagged Anantapur Urban, Singanamala, Tadipatri, and Guntakal alongside Badvel, Pulivendula, Kadapa, Jammalamadugu, Mydukur, and Proddatur as key constituencies to monitor.',
        te: 'అనంతపురం అర్బన్, శింగనమల, తాడిపత్రి, గుంతకల్‌తో పాటు బద్వేలు, పులివెందుల, కడప, జమ్మలమడుగు, మైదుకూరు, ప్రొద్దుటూరు నియోజకవర్గాల స్థితిగతులను ఈ కథనం వివరించింది.',
      },
    ],
    image: '/images/media/oneindia_kadapa.jpg',
    region: 'rayalaseema',
    location: { en: 'YSR Kadapa & Anantapur', te: 'వైఎస్సార్ కడప & అనంతపురం' },
    sourceName: 'OneIndia Telugu',
    sourceUrl: 'https://telugu.oneindia.com/news/andhra-pradesh/latest-survey-how-are-ysrcp-and-nda-positioned-in-kadapa-anantapur-districts-508517.html',
  },
];

export const PUBLICATIONS: PublicationItem[] = [
  {
    id: 'pub-rise-survey-2026',
    kind: 'Reports',
    kindTe: 'నివేదికలు',
    date: 'Jun 2026',
    title: {
      en: 'RISE Survey 2026: Andhra Pradesh Top 10 Performing MLAs',
      te: 'RISE సర్వే 2026: ఏపీ టాప్ 10 పనితీరు ఎమ్మెల్యేల నివేదిక',
    },
    excerpt: {
      en: 'Statewide constituency evaluation ranking top-performing MLAs on leadership, results-driven public service, and people-first engagement.',
      te: 'నాయకత్వ పటిమ, ప్రజా సేవ మరియు నియోజకవర్గ అభివృద్ధి సూచీల ఆధారంగా టాప్ 10 ఎమ్మెల్యేల రాష్ట్రస్థాయి విశ్లేషణ.',
    },
    highlights: [
      { en: 'Rank #1: Gadde Rama Mohan (Vijayawada East)', te: 'ప్రథమ స్థానం: గద్దె రామ్మోహన్ (విజయవాడ తూర్పు)' },
      { en: 'Rank #2: Kotamreddy Sridhar Reddy (Nellore Rural)', te: 'ద్వితీయ స్థానం: కోటంరెడ్డి శ్రీధర్ రెడ్డి (నెల్లూరు రూరల్)' },
      { en: 'Rank #3: Minister Nimmala Rama Naidu (Palakollu)', te: 'తృతీయ స్థానం: మంత్రి నిమ్మల రామానాయుడు (పాలకొల్లు)' },
    ],
    region: 'coastal-andhra',
    tag: { en: 'RISE Survey 2026', te: 'RISE సర్వే 2026' },
    sourceName: 'OneIndia Telugu',
    sourceUrl: 'https://telugu.oneindia.com/news/andhra-pradesh/rise-survey-2026-top-10-performing-mlas-of-andhra-pradesh-announced-gadde-rama-mohan-ranks-first-492141.html',
  },
  {
    id: 'pub-kadapa-anantapur',
    kind: 'Studies',
    kindTe: 'అధ్యయనాలు',
    date: 'Sep 2026',
    title: {
      en: 'Kadapa & Anantapur District Survey — Alliance & YSRCP Positioning',
      te: 'కడప, అనంతపురం జిల్లాల సర్వే — రాజకీయ సమీకరణాల అధ్యయనం',
    },
    excerpt: {
      en: 'District-level Rayalaseema survey assessing constituency-by-constituency voter sentiment and risk zones ahead of local polls.',
      te: 'స్థానిక సంస్థల ఎన్నికల నేపథ్యంలో రాయలసీమ జిల్లాలలో ఓటర్ల మనోభావాలపై నియోజకవర్గ స్థాయి అధ్యయనం.',
    },
    highlights: [
      { en: 'Covers Anantapur Urban, Singanamala, Tadipatri & Guntakal', te: 'అనంతపురం అర్బన్, శింగనమల, తాడిపత్రి, గుంతకల్ సమీక్ష' },
      { en: 'Covers Badvel, Pulivendula, Kadapa, Jammalamadugu, Mydukur & Proddatur', te: 'బద్వేలు, పులివెందుల, కడప, జమ్మలమడుగు, మైదుకూరు, ప్రొద్దుటూరు సమీక్ష' },
    ],
    region: 'rayalaseema',
    tag: { en: 'District Survey', te: 'జిల్లా సర్వే' },
    sourceName: 'OneIndia Telugu',
    sourceUrl: 'https://telugu.oneindia.com/news/andhra-pradesh/latest-survey-how-are-ysrcp-and-nda-positioned-in-kadapa-anantapur-districts-508517.html',
  },
  {
    id: 'pub-vizianagaram-kakinada',
    kind: 'Studies',
    kindTe: 'అధ్యయనాలు',
    date: 'May 2025',
    title: {
      en: 'Vizianagaram & Kakinada Parliamentary Segment Survey Coverage',
      te: 'విజయనగరం & కాకినాడ పార్లమెంట్ స్థానాల సర్వే విశ్లేషణ',
    },
    excerpt: {
      en: 'Public sentiment assessment across assembly segments within Vizianagaram and Kakinada parliamentary constituencies, reported by OkTelugu.',
      te: 'విజయనగరం, కాకినాడ పార్లమెంట్ పరిధిలోని అసెంబ్లీ స్థానాలలో ప్రజా అభిప్రాయాలపై OkTelugu ప్రచురించిన నివేదిక.',
    },
    highlights: [
      { en: 'Highlights Bobbili and Rajam vs. other Vizianagaram segments', te: 'బొబ్బిలి, రాజాం సహా విజయనగరం నియోజకవర్గాల విశ్లేషణ' },
      { en: 'Tracks Tuni, Prathipadu, Kakinada City & Kakinada Rural sentiment', te: 'తుని, ప్రత్తిపాడు, కాకినాడ సిటీ & రూరల్ సమీక్ష' },
    ],
    region: 'north-andhra',
    tag: { en: 'Survey Coverage', te: 'సర్వే కవరేజ్' },
    sourceName: 'OkTelugu',
    sourceUrl: 'https://oktelugu.com/andhra-pradesh/ap-political-survey-rise-company-survey-on-alliance-situation-two-districts-539829.html',
  },
  {
    id: 'pub-political-xray-2026',
    kind: 'Briefings',
    kindTe: 'సంక్షిప్తాలు',
    date: '2026',
    title: {
      en: 'Political X-Ray 2026 — Public Thread Archive',
      te: 'పొలిటికల్ ఎక్స్-రే 2026 — పబ్లిక్ పోస్ట్ ఆర్కైవ్',
    },
    excerpt: {
      en: 'Ongoing hashtag archive compiling public survey snapshots, constituency briefs, and governance updates shared under #PoliticalXRay2026.',
      te: '#PoliticalXRay2026 హ్యాష్‌ట్యాగ్ కింద పంచుకున్న సర్వే విశ్లేషణలు మరియు నియోజకవర్గ సంక్షిప్తాల ఆర్కైవ్.',
    },
    highlights: [
      { en: 'External hashtag directory on Sotwe (may require browser access)', te: 'Sotwe హ్యాష్‌ట్యాగ్ ఆర్కైవ్ లింక్' },
      { en: 'Cross-referenced with Dr. Praveen Pullata’s official X profile', te: 'డా. ప్రవీణ్ పుల్లట అధికారిక X ప్రొఫైల్‌తో అనుసంధానం' },
    ],
    region: 'coastal-andhra',
    tag: { en: 'Public Archive', te: 'పబ్లిక్ ఆర్కైవ్' },
    sourceName: 'Sotwe (#PoliticalXRay2026)',
    sourceUrl: SOCIAL_LINKS.politicalXray,
  },
  {
    id: 'pub-leadership-asiaconnect',
    kind: 'Briefings',
    kindTe: 'సంక్షిప్తాలు',
    date: 'Jul 2024',
    title: {
      en: 'Mastering Political Landscapes: RISE & Praveen Pullata Profile',
      te: 'రాజకీయ వ్యూహాల్లో RISE & ప్రవీణ్ పుల్లట ప్రస్థానం',
    },
    excerpt: {
      en: 'Editorial profile in AsiaConnect Magazine chronicling RISE’s data-driven political strategy practice and awards.',
      te: 'RISE డేటా ఆధారిత రాజకీయ వ్యూహ పద్ధతులు మరియు గుర్తింపులపై AsiaConnect మ్యాగజైన్ కథనం.',
    },
    highlights: [
      { en: 'Documents transition from journalism to electoral analytics', te: 'జర్నలిజం నుండి ఎన్నికల విశ్లేషణ రంగానికి ప్రయాణం' },
      { en: 'Notes 2022–2024 industry recognition awards', te: '2022–2024 మధ్య లభించిన పురస్కారాల ప్రస్తావన' },
    ],
    region: 'coastal-andhra',
    tag: { en: 'Magazine Profile', te: 'మ్యాగజైన్ ప్రొఫైల్' },
    sourceName: 'AsiaConnect Magazine',
    sourceUrl: 'https://asiaconnectmagazine.com/mastering-political-landscapes-the-success-story-of-praveen-pullata/',
  },
  {
    id: 'pub-sompeta-health-brief',
    kind: 'Reports',
    kindTe: 'నివేదికలు',
    date: 'Dec 2026',
    title: {
      en: 'Sompeta Free Mega Cancer Screening Camp — Coverage Summary',
      te: 'సోంపేట ఉచిత మెగా క్యాన్సర్ స్క్రీనింగ్ శిబిరం — నివేదిక',
    },
    excerpt: {
      en: 'Summary of the joint preventive healthcare outreach by RISE and Mahatma Gandhi Cancer Hospital in Srikakulam district.',
      te: 'శ్రీకాకుళం జిల్లాలో RISE మరియు మహాత్మా గాంధీ క్యాన్సర్ ఆసుపత్రి సంయుక్తంగా నిర్వహించిన వైద్య శిబిర వివరాలు.',
    },
    highlights: [
      { en: '15-member specialized medical team deployed at Sompeta Govt. Hospital', te: '15 మంది ప్రత్యేక వైద్య బృందం సేవలు' },
      { en: 'Breast, cervical, Pap smear & oral cancer screenings offered free', te: 'మహిళలకు & పురుషులకు ఉచిత క్యాన్సర్ నిర్ధారణ పరీక్షలు' },
    ],
    region: 'north-andhra',
    tag: { en: 'Community Health', te: 'సామాజిక ఆరోగ్యం' },
    sourceName: 'HMTV Live',
    sourceUrl: 'https://assets.hmtvlive.com/telugu-news/srikakulam/free-mega-cancer-screening-camp-for-women-and-men-219430',
  },
];

export const FIELD_ACTIVITIES: FieldActivity[] = [
  {
    id: 'field-community-dialogue',
    label: { en: 'Community dialogue', te: 'ప్రజా సంభాషణ' },
    location: { en: 'Coastal Andhra, AP', te: 'కోస్తాంధ్ర, ఆం.ప్ర.' },
    date: '2026',
    region: 'coastal-andhra',
    image: '/images/field-dialogue.jpg',
    summary: {
      en: 'Open town-hall dialogues connecting local priorities directly with actionable planning and community feedback.',
      te: 'స్థానిక సమస్యలను నేరుగా ప్రణాళికతో అనుసంధానించే బహిరంగ ప్రజా సంభాషణలు.',
    },
  },
  {
    id: 'field-health-outreach',
    label: { en: 'Health outreach', te: 'ఆరోగ్య సేవలు' },
    location: { en: 'Sompeta, Srikakulam', te: 'సోంపేట, శ్రీకాకుళం' },
    date: '01 Dec 2026',
    region: 'north-andhra',
    image: '/images/field-health.jpg',
    summary: {
      en: 'Preventive cancer screening and medical consultation camp at Sompeta Government Hospital with Mahatma Gandhi Cancer Hospital.',
      te: 'మహాత్మా గాంధీ క్యాన్సర్ ఆసుపత్రి సహకారంతో సోంపేటలో ఉచిత మెగా క్యాన్సర్ స్క్రీనింగ్ శిబిరం.',
    },
    sourceUrl: 'https://assets.hmtvlive.com/telugu-news/srikakulam/free-mega-cancer-screening-camp-for-women-and-men-219430',
  },
  {
    id: 'field-community-initiative',
    label: { en: 'Community initiative', te: 'సామాజిక కార్యక్రమం' },
    location: { en: 'Rayalaseema, AP', te: 'రాయలసీమ, ఆం.ప్ర.' },
    date: '2026',
    region: 'rayalaseema',
    image: '/images/field-saplings.jpg',
    summary: {
      en: 'Youth-led greening drives and sapling plantation sessions building long-term environmental stewardship together.',
      te: 'పర్యావరణ పరిరక్షణ కోసం యువత ఆధ్వర్యంలో మొక్కలు నాటే కార్యక్రమాలు.',
    },
  },
];

export const NEWSROOM_ITEMS: NewsItem[] = [
  {
    id: 'news-world-book-of-records',
    type: 'Media Coverage',
    typeTe: 'మీడియా కవరేజ్',
    date: '25 Jan 2025',
    dateTe: '25 జన 2025',
    title: {
      en: 'Dr. Praveen Pullata enters the World Book of Records',
      te: 'వరల్డ్ బుక్ ఆఫ్ రికార్డ్స్‌లో డా. ప్రవీణ్ పుల్లట పేరు',
    },
    excerpt: {
      en: 'Daily Excelsior report on Dr. Praveen Pullata’s induction into the World Book of Records (UK) for election survey analytics.',
      te: 'ఎన్నికల సర్వే విశ్లేషణలలో చేసిన కృషికి డా. ప్రవీణ్ పుల్లట వరల్డ్ బుక్ ఆఫ్ రికార్డ్స్ (UK) గుర్తింపు పొందినట్లు డైలీ ఎక్సెల్సియర్ కథనం.',
    },
    body: [
      {
        en: 'Published by Daily Excelsior on 25 January 2025 (dated Vijayawada, Jan 24), the report highlights Dr. Praveen Pullata’s election survey work in Karnataka, Telangana, and Andhra Pradesh under RISE.',
        te: '25 జనవరి 2025న డైలీ ఎక్సెల్సియర్ ప్రచురించిన కథనం ప్రకారం, కర్ణాటక, తెలంగాణ మరియు ఆంధ్రప్రదేశ్ రాష్ట్రాలలో RISE ఆధ్వర్యంలో నిర్వహించిన సర్వేలకు ఈ గుర్తింపు లభించింది.',
      },
      {
        en: 'The report notes his induction into the World Book of Records, UK, alongside an award ceremony scheduled in Dubai and an invitation to a London Parliament event.',
        te: 'దుబాయ్‌లో పురస్కార ప్రదానం మరియు లండన్ పార్లమెంట్ కార్యక్రమానికి ఆహ్వానం అందినట్లు ఈ కథనం పేర్కొంది.',
      },
    ],
    image: '/images/awards/world-book-records-stage-2025.jpg',
    source: 'Daily Excelsior',
    sourceUrl: 'https://www.dailyexcelsior.com/dr-praveen-pullata-enters-the-world-book-of-records/',
    note: {
      en: 'Source note: The original Daily Excelsior page carries a PNN syndicated press-release disclaimer stating PTI takes no editorial responsibility.',
      te: 'మూల గమనిక: అసలు డైలీ ఎక్సెల్సియర్ కథనంలో ఇది PNN ప్రెస్ రిలీజ్ అరేంజ్‌మెంట్ కింద ప్రచురించబడినట్లు స్పష్టమైన డిస్‌క్లెయిమర్ ఉంది.',
    },
  },
  {
    id: 'news-founder-magazine',
    type: 'Feature Profile',
    typeTe: 'ప్రత్యేక కథనం',
    date: '10 Jul 2024',
    dateTe: '10 జులై 2024',
    title: {
      en: 'Crafting political success: the rise of Praveen Pullata',
      te: 'రాజకీయ వ్యూహాలలో RISE & ప్రవీణ్ పుల్లట ప్రయాణం',
    },
    excerpt: {
      en: 'Founder Magazine feature exploring RISE’s evolution from journalism roots into strategic research and campaign consultancy.',
      te: 'జర్నలిజం నుండి వ్యూహాత్మక పరిశోధన మరియు ప్రచార కన్సల్టెన్సీ వరకు RISE ప్రయాణంపై ఫౌండర్ మ్యాగజైన్ కథనం.',
    },
    body: [
      {
        en: 'Founder Magazine profiled RISE’s methodology combining data-driven voter behavior research, communication strategy, and campaign coordination across Andhra Pradesh.',
        te: 'డేటా ఆధారిత ఓటర్ల విశ్లేషణ, కమ్యూనికేషన్ వ్యూహం మరియు ప్రచార సమన్వయం కలగలిపిన RISE విధానాన్ని ఫౌండర్ మ్యాగజైన్ వివరించింది.',
      },
      {
        en: 'It also highlights recognition including Best Election Strategist (Indian Business Awards 2024), Best Entrepreneur of the Year 2023, and Top Media Management Professional 2022.',
        te: '2022 నుండి 2024 మధ్య లభించిన పలు జాతీయ పురస్కారాలను కూడా ఈ కథనంలో ప్రస్తావించారు.',
      },
    ],
    image: '/images/media/foundermag.jpg',
    source: 'Founder Magazine',
    sourceUrl: 'https://foundermagazine.in/crafting-political-success-the-rise-of-praveen-pullata/',
  },
  {
    id: 'news-oktelugu-survey',
    type: 'Survey Coverage',
    typeTe: 'సర్వే కవరేజ్',
    date: '21 May 2025',
    dateTe: '21 మే 2025',
    title: {
      en: 'AP political survey: Vizianagaram & Kakinada coverage',
      te: 'ఏపీ రాజకీయ సర్వే: విజయనగరం & కాకినాడ విశ్లేషణ',
    },
    excerpt: {
      en: 'OkTelugu coverage of RISE’s public sentiment findings across Vizianagaram and Kakinada parliamentary constituencies.',
      te: 'విజయనగరం మరియు కాకినాడ పార్లమెంట్ నియోజకవర్గాల్లో RISE సర్వే అంశాలపై OkTelugu కథనం.',
    },
    body: [
      {
        en: 'On 21 May 2025, OkTelugu covered RISE’s constituency-level analysis across assembly segments in Vizianagaram and Kakinada parliamentary districts.',
        te: '21 మే 2025న OkTelugu ప్రచురించిన కథనం విజయనగరం, కాకినాడ పార్లమెంట్ పరిధిలోని అసెంబ్లీ నియోజకవర్గాల పరిస్థితులను వివరించింది.',
      },
    ],
    image: '/images/media/oktelugu.jpg',
    source: 'OkTelugu',
    sourceUrl: 'https://oktelugu.com/andhra-pradesh/ap-political-survey-rise-company-survey-on-alliance-situation-two-districts-539829.html',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-1',
    image: '/images/gallery-meeting.jpg',
    caption: {
      en: 'District-level open community meeting beneath sunlit banyan trees',
      te: 'మర్రి చెట్ల నీడలో జరిగిన జిల్లా స్థాయి బహిరంగ ప్రజా సమావేశం',
    },
    location: { en: 'Coastal Andhra, AP', te: 'కోస్తాంధ్ర, ఆం.ప్ర.' },
    date: '2026',
    region: 'coastal-andhra',
  },
  {
    id: 'gal-2',
    image: '/images/gallery-sunlight.jpg',
    caption: {
      en: 'Morning sunlight filtering through green canopies across Andhra Pradesh',
      te: 'ఆంధ్రప్రదేశ్ పల్లెల పచ్చదనం మధ్య ఉదయపు సూర్యకాంతి',
    },
    location: { en: 'North Andhra, AP', te: 'ఉత్తరాంధ్ర, ఆం.ప్ర.' },
    date: '2026',
    region: 'north-andhra',
  },
  {
    id: 'gal-3',
    image: '/images/gallery-table.jpg',
    caption: {
      en: 'Field research coordinators reviewing constituency notes outdoors',
      te: 'క్షేత్రస్థాయి నివేదికలను సమీక్షిస్తున్న పరిశోధనా సమన్వయకర్తలు',
    },
    location: { en: 'Rayalaseema, AP', te: 'రాయలసీమ, ఆం.ప్ర.' },
    date: '2026',
    region: 'rayalaseema',
  },
];

export const REGIONS: RegionInfo[] = [
  {
    key: 'north-andhra',
    name: { en: 'North Andhra', te: 'ఉత్తరాంధ్ర' },
    shortDesc: {
      en: 'Community engagement & field studies',
      te: 'ప్రజా భాగస్వామ్యం & క్షేత్రస్థాయి అధ్యయనాలు',
    },
    overview: {
      en: 'Includes preventive health camps such as the Sompeta Free Mega Cancer Screening Camp (Srikakulam) and assembly-segment voter sentiment tracking across Vizianagaram.',
      te: 'శ్రీకాకుళం జిల్లా సోంపేట ఉచిత మెగా క్యాన్సర్ స్క్రీనింగ్ శిబిరం మరియు విజయనగరం నియోజకవర్గ స్థాయి సర్వేల సమీక్ష.',
    },
    districts: {
      en: 'Srikakulam, Vizianagaram, Visakhapatnam, Anakapalli, Alluri Sitharama Raju, Parvathipuram Manyam',
      te: 'శ్రీకాకుళం, విజయనగరం, విశాఖపట్నం, అనకాపల్లి, అల్లూరి సీతారామరాజు, పార్వతీపురం మన్యం',
    },
    metrics: [
      { label: { en: 'Top 10 Ranked', te: 'టాప్ 10లో' }, value: '2 MLAs' },
      { label: { en: 'Sompeta Camp', te: 'సోంపేట శిబిరం' }, value: '15 Docs' },
      { label: { en: 'District Surveys', te: 'జిల్లా సర్వేలు' }, value: 'Active' },
    ],
    focusAreas: [
      { en: 'Free mega cancer screening camp at Sompeta Govt. Hospital', te: 'సోంపేటలో ఉచిత మెగా క్యాన్సర్ స్క్రీనింగ్ శిబిరం' },
      { en: 'Vizianagaram parliamentary segment analysis', te: 'విజయనగరం పార్లమెంట్ నియోజకవర్గ విశ్లేషణ' },
      { en: 'Gajuwaka & Bobbili constituency performance tracking', te: 'గాజువాక, బొబ్బిలి పనితీరు సమీక్ష' },
    ],
  },
  {
    key: 'coastal-andhra',
    name: { en: 'Coastal Andhra', te: 'కోస్తాంధ్ర' },
    shortDesc: {
      en: 'Local initiatives & stakeholder dialogue',
      te: 'స్థానిక కార్యక్రమాలు & భాగస్వాముల సంభాషణ',
    },
    overview: {
      en: 'Home to RISE’s Vijayawada corporate headquarters (RYT Research and Rise Pvt. Ltd.), statewide MLA performance evaluations, and Kakinada parliamentary survey coverage.',
      te: 'విజయవాడలోని RISE ప్రధాన కార్యాలయం (RYT రీసెర్చ్ & రైజ్ ప్రై.లి.), రాష్ట్రస్థాయి ఎమ్మెల్యే పనితీరు సర్వేలు మరియు కాకినాడ విశ్లేషణలు.',
    },
    districts: {
      en: 'Kakinada, East & West Godavari, Eluru, Krishna, NTR, Guntur, Palnadu, Bapatla, Prakasam, Nellore',
      te: 'కాకినాడ, తూర్పు & పశ్చిమ గోదావరి, ఏలూరు, కృష్ణా, ఎన్టీఆర్, గుంటూరు, పల్నాడు, బాపట్ల, ప్రకాశం, నెల్లూరు',
    },
    metrics: [
      { label: { en: 'HQ Location', te: 'ప్రధాన కేంద్రం' }, value: 'Vijayawada' },
      { label: { en: 'Top 10 Ranked', te: 'టాప్ 10లో' }, value: '6 MLAs' },
      { label: { en: 'Incorporation', te: 'స్థాపన' }, value: '2023' },
    ],
    focusAreas: [
      { en: 'Vijayawada East, West, Nellore Rural & Palakollu benchmarks', te: 'విజయవాడ తూర్పు, పశ్చిమ, నెల్లూరు రూరల్ & పాలకొల్లు' },
      { en: 'Kakinada City, Rural, Tuni & Prathipadu assessments', te: 'కాకినాడ సిటీ, రూరల్, తుని & ప్రత్తిపాడు సమీక్షలు' },
      { en: 'Stakeholder dialogue & public research desk', te: 'భాగస్వాముల సంభాషణ & పరిశోధనా కేంద్రం' },
    ],
  },
  {
    key: 'rayalaseema',
    name: { en: 'Rayalaseema', te: 'రాయలసీమ' },
    shortDesc: {
      en: 'Development & outreach programmes',
      te: 'అభివృద్ధి & ప్రజా సంప్రదింపు కార్యక్రమాలు',
    },
    overview: {
      en: 'Focused on district-by-district voter sentiment tracking in YSR Kadapa and Anantapur, alongside Top 10 MLA representation from Kadiri and Hindupur.',
      te: 'వైఎస్సార్ కడప, అనంతపురం జిల్లాలలో ఓటర్ల మనోభావాల సర్వేలు మరియు కదిరి, హిందూపురం నియోజకవర్గాల పనితీరు విశ్లేషణ.',
    },
    districts: {
      en: 'Kurnool, Nandyal, Anantapur, Sri Sathya Sai, YSR Kadapa, Annamayya, Tirupati, Chittoor',
      te: 'కర్నూలు, నంద్యాల, అనంతపురం, శ్రీ సత్యసాయి, వైఎస్సార్ కడప, అన్నమయ్య, తిరుపతి, చిత్తూరు',
    },
    metrics: [
      { label: { en: 'Survey Focus', te: 'సర్వే జిల్లాలు' }, value: 'Kadapa / ATP' },
      { label: { en: 'Top 10 Ranked', te: 'టాప్ 10లో' }, value: '2 MLAs' },
      { label: { en: 'Coverage Date', te: 'ప్రచురణ' }, value: 'Sep 2026' },
    ],
    focusAreas: [
      { en: 'Kadapa & Anantapur local-body poll sentiment surveys', te: 'కడప, అనంతపురం స్థానిక ఎన్నికల సర్వేలు' },
      { en: 'Kadiri & Hindupur constituency performance tracking', te: 'కదిరి & హిందూపురం పనితీరు సమీక్ష' },
      { en: 'Grassroots outreach & civic listening sessions', te: 'క్షేత్రస్థాయి సంప్రదింపు కార్యక్రమాలు' },
    ],
  },
];

export function pickText(text: LocalizedText, lang: Lang): string {
  return lang === 'te' ? text.te : text.en;
}
