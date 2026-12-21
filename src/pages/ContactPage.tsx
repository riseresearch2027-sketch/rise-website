import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Info,
  Lock,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { WhatsAppIcon } from '../components/BrandIcons';
import {
  ELECTION_TYPES,
  ENGAGEMENT_MODES,
  ENQUIRER_ROLES,
  SERVICE_SCOPES,
  SITE_CONFIG,
} from '../config/siteFlags';
import { useLanguage } from '../context/LanguageContext';

type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'success'; referenceId: string }
  | { status: 'unconfigured'; message: string }
  | { status: 'error'; message: string };

export const ContactPage: React.FC = () => {
  const { lang, localePath } = useLanguage();
  const location = useLocation();

  const [fullName, setFullName] = useState('');
  const [roleType, setRoleType] = useState<string>(ENQUIRER_ROLES[0].id);
  const [designation, setDesignation] = useState('');
  const [constituencyState, setConstituencyState] = useState('');
  const [electionType, setElectionType] = useState<string>(ELECTION_TYPES[0].id);
  const [engagementMode, setEngagementMode] = useState<string>('unsure');
  const [scope, setScope] = useState<string>(SERVICE_SCOPES[0].id);
  const [requestEvidencePack, setRequestEvidencePack] = useState(false);
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(''); // honeypot
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' });

  // Pre-select Scope, Role & Engagement Mode from URL query params (?scope=...&role=...&mode=...)
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const qScope = params.get('scope');
    const qRole = params.get('role');
    const qMode = params.get('mode');
    if (qScope && SERVICE_SCOPES.some((s) => s.id === qScope)) {
      setScope(qScope);
    }
    if (qRole && ENQUIRER_ROLES.some((r) => r.id === qRole)) {
      setRoleType(qRole);
    }
    if (qMode && ENGAGEMENT_MODES.some((m) => m.id === qMode)) {
      setEngagementMode(qMode);
    }
  }, [location.search]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) {
      setSubmitState({
        status: 'error',
        message:
          lang === 'te'
            ? 'దయచేసి గోప్యతా మరియు డేటా నిబంధనలకు అంగీకరించండి.'
            : 'Please tick the confidentiality & consent checkbox before submitting.',
      });
      return;
    }

    setSubmitState({ status: 'submitting' });

    try {
      const res = await fetch('/api/briefing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          roleType,
          designation,
          constituencyState,
          electionType,
          engagementMode,
          scope,
          requestEvidencePack,
          message,
          consent,
          website,
          lang,
        }),
      });

      const contentType = res.headers.get('content-type') || '';
      const data = contentType.includes('application/json') ? await res.json() : null;

      if (res.ok && data?.ok) {
        setSubmitState({
          status: 'success',
          referenceId: data.referenceId || 'RISE-BRIEF',
        });
        setFullName('');
        setDesignation('');
        setConstituencyState('');
        setRequestEvidencePack(false);
        setMessage('');
        setConsent(false);
        return;
      }

      if (res.status === 503 && data?.configured === false) {
        setSubmitState({
          status: 'unconfigured',
          message:
            lang === 'te'
              ? `ఆన్‌లైన్ ఫారమ్ డెలివరీ సెటప్‌లో ఉంది. దయచేసి నేరుగా ${SITE_CONFIG.contact.emailDisplay} కు ఇమెయిల్ చేయండి లేదా ${SITE_CONFIG.contact.phoneDisplay} నంబర్లకు కాల్ చేయండి.`
              : `Automated form delivery is being connected. In the meantime, please reach RISE directly at ${SITE_CONFIG.contact.emailDisplay} or call ${SITE_CONFIG.contact.phoneDisplay}.`,
        });
        return;
      }

      // On Vite dev server (no /api serverless function locally), surface honest preview notice
      if (res.status === 404 || !contentType.includes('application/json')) {
        setSubmitState({
          status: 'unconfigured',
          message:
            lang === 'te'
              ? 'స్థానిక ప్రివ్యూ మోడ్: ఫారమ్ ధృవీకరణ విజయవంతమైంది. లైవ్ సమర్పణ Vercel /api/briefing ఎన్విరాన్మెంట్ కనెక్షన్ తర్వాత పనిచేస్తుంది.'
              : 'Local preview mode: validation succeeded. Live delivery routes through Vercel /api/briefing once backend environment variables are connected.',
        });
        return;
      }

      setSubmitState({
        status: 'error',
        message:
          data?.error ||
          (lang === 'te'
            ? 'అభ్యర్థన పంపడంలో సమస్య ఏర్పడింది. దయచేసి మళ్లీ ప్రయత్నించండి.'
            : 'Unable to submit your briefing request right now. Please try again.'),
      });
    } catch {
      setSubmitState({
        status: 'unconfigured',
        message:
          lang === 'te'
            ? 'కనెక్షన్ అందుబాటులో లేదు — RISE అధికారిక బ్యాకెండ్ క్రెడెన్షియల్స్ నిర్ధారణలో ఉన్నాయి.'
            : 'Unable to reach /api/briefing in this environment. Live delivery activates once deployed with official backend credentials.',
      });
    }
  };

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow={lang === 'te' ? 'గోప్యమైన సంప్రదింపులు' : 'Confidential Executive Desk'}
        title={
          lang === 'te'
            ? 'గోప్యమైన వ్యూహాత్మక బ్రీఫింగ్ కోరండి'
            : 'Request Confidential Strategic Briefing'
        }
        description={
          lang === 'te'
            ? 'మీ నియోజకవర్గం, ఎన్నికల కాలక్రమం మరియు పరిశోధన అవసరాలను గోప్యంగా చర్చించండి.'
            : 'Connect discreetly with RISE leadership to scope constituency diagnostics, leadership audits, or election command-centre deployments.'
        }
        breadcrumb={lang === 'te' ? 'సంప్రదించండి' : 'Contact'}
      />

      <section className="py-16 lg:py-24">
        <div className="rise-container">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left Confidentiality & Office Details */}
            <div className="space-y-6 lg:col-span-4">
              <div className="rise-navy-grid rounded-2xl border border-[#1F3B68] bg-[#0B1D3A] p-7 text-white">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#CFA962]/15 text-[#E5CB92]">
                  <Lock className="h-5 w-5" />
                </span>
                <h2 className="mt-4 text-[20px] font-bold">
                  {lang === 'te' ? 'కఠిన గోప్యతా నిబద్ధత' : 'Confidentiality Protocol'}
                </h2>
                <p className="mt-2.5 text-[14px] leading-[1.7] text-white/80">
                  {SITE_CONFIG.disclaimer[lang]}
                </p>
                <p className="mt-3 text-[13.5px] leading-[1.68] text-white/70">
                  {lang === 'te'
                    ? 'ఈ ఫారమ్ ద్వారా పంపే అన్ని వివరాలు పూర్తిగా గోప్యంగా ఉంచబడతాయి మరియు ఎటువంటి మూడవ పక్షాలతో పంచుకోబడవు.'
                    : 'All briefings, constituency names, and strategic notes are treated under strict non-disclosure protocols and are never shared externally.'}
                </p>
              </div>

              <div className="rounded-2xl border border-[#DCE1EA] bg-[#F7F6F3] p-6">
                <h3 className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#B8924A]">
                  {lang === 'te' ? 'కార్యాలయ వివరాలు' : 'Advisory Desk Coordinates'}
                </h3>
                <ul className="mt-4 space-y-4 text-[13.5px] text-[#3C434F]">
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0B1D3A]" />
                    <div>
                      <span className="block">{SITE_CONFIG.contact.officeAddress[lang]}</span>
                      <a
                        href={SITE_CONFIG.contact.officeMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1.5 inline-flex items-center gap-1 text-[12.5px] font-bold text-[#0B1D3A] underline decoration-[#B8924A] underline-offset-2 hover:text-[#B8924A]"
                      >
                        <span>{lang === 'te' ? 'గూగుల్ మ్యాప్స్ దిశలు' : 'Get Directions'}</span>
                        <ExternalLink className="h-3.5 w-3.5 text-[#B8924A]" />
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#0B1D3A]" />
                    <a
                      href={`mailto:${SITE_CONFIG.contact.email}`}
                      className="font-medium text-[#0B1D3A] transition-colors hover:text-[#B8924A]"
                    >
                      {SITE_CONFIG.contact.emailDisplay}
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#0B1D3A]" />
                    <div className="flex flex-col gap-1">
                      {SITE_CONFIG.contact.phones.map((phone) => (
                        <a
                          key={phone.href}
                          href={phone.href}
                          className="font-medium text-[#0B1D3A] transition-colors hover:text-[#B8924A]"
                        >
                          {phone.display}
                        </a>
                      ))}
                    </div>
                  </li>
                </ul>

                <a
                  href={SITE_CONFIG.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0B1D3A] px-4 py-3 text-[13.5px] font-bold text-white transition-colors hover:bg-[#142C52]"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#CFA962]" />
                  <span>{lang === 'te' ? 'WhatsApp లో తక్షణ చాట్' : 'Message on WhatsApp'}</span>
                </a>
              </div>

              <div className="flex items-start gap-2.5 rounded-xl border border-[#DFD0B2] bg-[#F5EFE3]/60 p-4 text-[12.5px] leading-relaxed text-[#3C434F]">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#B8924A]" />
                <p>
                  {lang === 'te'
                    ? 'తరువాతి దశల కోసం తరచుగా అడిగే ప్రశ్నలను (FAQs) చూడండి.'
                    : 'Evaluating RISE for the first time? Review our governance and confidentiality notes in the '}
                  <Link
                    to={localePath('/faq')}
                    className="font-semibold text-[#0B1D3A] underline decoration-[#B8924A] underline-offset-2"
                  >
                    FAQs
                  </Link>
                  .
                </p>
              </div>
            </div>

            {/* Right Confidential 5-Field Briefing Form */}
            <div className="lg:col-span-8">
              <div className="rounded-2xl border border-[#DCE1EA] bg-white p-7 shadow-lg sm:p-10">
                <h2 className="text-[24px] font-bold text-[#0B1D3A]">
                  {lang === 'te' ? 'వ్యూహాత్మక బ్రీఫింగ్ ఫారమ్' : 'Briefing Request Form'}
                </h2>
                <p className="mt-1.5 text-[14px] text-[#5D6675]">
                  {lang === 'te'
                    ? 'మీ నియోజకవర్గం మరియు అవసరానికి తగ్గ బ్రీఫింగ్ సిద్ధం చేసేందుకు వివరాలను పూరించండి.'
                    : 'Share a few details so RISE can prepare a focused, confidential briefing for your mandate.'}
                </p>

                <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                  {/* Honeypot field hidden from human visitors */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="website">Website</label>
                    <input
                      id="website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="roleType"
                        className="mb-1.5 block text-[13px] font-semibold text-[#0B1D3A]"
                      >
                        {lang === 'te' ? 'మీరు ఎవరి తరఫున సంప్రదిస్తున్నారు? *' : 'Enquiring As *'}
                      </label>
                      <select
                        id="roleType"
                        name="roleType"
                        required
                        value={roleType}
                        onChange={(e) => setRoleType(e.target.value)}
                        className="w-full rounded-lg border border-[#CFD6E2] bg-white px-4 py-3 text-[14px] text-[#0B1D3A] focus:border-[#0B1D3A] focus:outline-none focus:ring-2 focus:ring-[#B8924A]/30"
                      >
                        {ENQUIRER_ROLES.map((r) => (
                          <option key={r.id} value={r.id}>
                            {lang === 'te' ? r.labelTe : r.labelEn}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="electionType"
                        className="mb-1.5 block text-[13px] font-semibold text-[#0B1D3A]"
                      >
                        {lang === 'te' ? 'ఎన్నికల రకం *' : 'Election / Study Type *'}
                      </label>
                      <select
                        id="electionType"
                        name="electionType"
                        required
                        value={electionType}
                        onChange={(e) => setElectionType(e.target.value)}
                        className="w-full rounded-lg border border-[#CFD6E2] bg-white px-4 py-3 text-[14px] text-[#0B1D3A] focus:border-[#0B1D3A] focus:outline-none focus:ring-2 focus:ring-[#B8924A]/30"
                      >
                        {ELECTION_TYPES.map((t) => (
                          <option key={t.id} value={t.id}>
                            {lang === 'te' ? t.labelTe : t.labelEn}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="mb-1.5 block text-[13px] font-semibold text-[#0B1D3A]"
                      >
                        {lang === 'te' ? 'పూర్తి పేరు *' : 'Full Name *'}
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder={lang === 'te' ? 'ఉదా: రామ్ కుమార్' : 'e.g., Arjun Reddy'}
                        className="w-full rounded-lg border border-[#CFD6E2] bg-white px-4 py-3 text-[14px] text-[#0B1D3A] focus:border-[#0B1D3A] focus:outline-none focus:ring-2 focus:ring-[#B8924A]/30"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="designation"
                        className="mb-1.5 block text-[13px] font-semibold text-[#0B1D3A]"
                      >
                        {lang === 'te' ? 'హోదా / పాత్ర *' : 'Designation / Role *'}
                      </label>
                      <input
                        id="designation"
                        name="designation"
                        type="text"
                        required
                        value={designation}
                        onChange={(e) => setDesignation(e.target.value)}
                        placeholder={
                          lang === 'te'
                            ? 'ఉదా: ఎమ్మెల్యే / అభ్యర్థి / చీఫ్ ఆఫ్ స్టాఫ్'
                            : 'e.g., MLA, Candidate, Campaign Director'
                        }
                        className="w-full rounded-lg border border-[#CFD6E2] bg-white px-4 py-3 text-[14px] text-[#0B1D3A] focus:border-[#0B1D3A] focus:outline-none focus:ring-2 focus:ring-[#B8924A]/30"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="constituencyState"
                        className="mb-1.5 block text-[13px] font-semibold text-[#0B1D3A]"
                      >
                        {lang === 'te' ? 'నియోజకవర్గం / రాష్ట్రం *' : 'Constituency / State *'}
                      </label>
                      <input
                        id="constituencyState"
                        name="constituencyState"
                        type="text"
                        required
                        value={constituencyState}
                        onChange={(e) => setConstituencyState(e.target.value)}
                        placeholder={
                          lang === 'te'
                            ? 'ఉదా: విజయవాడ / ఆంధ్రప్రదేశ్'
                            : 'e.g., Vijayawada / Andhra Pradesh'
                        }
                        className="w-full rounded-lg border border-[#CFD6E2] bg-white px-4 py-3 text-[14px] text-[#0B1D3A] focus:border-[#0B1D3A] focus:outline-none focus:ring-2 focus:ring-[#B8924A]/30"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="scope"
                        className="mb-1.5 block text-[13px] font-semibold text-[#0B1D3A]"
                      >
                        {lang === 'te' ? 'అవసరమైన సేవ *' : 'Primary Service Needed *'}
                      </label>
                      <select
                        id="scope"
                        name="scope"
                        required
                        value={scope}
                        onChange={(e) => setScope(e.target.value)}
                        className="w-full rounded-lg border border-[#CFD6E2] bg-white px-4 py-3 text-[14px] text-[#0B1D3A] focus:border-[#0B1D3A] focus:outline-none focus:ring-2 focus:ring-[#B8924A]/30"
                      >
                        {SERVICE_SCOPES.map((s) => (
                          <option key={s.id} value={s.id}>
                            {lang === 'te' ? s.labelTe : s.labelEn}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="engagementMode"
                      className="mb-1.5 block text-[13px] font-semibold text-[#0B1D3A]"
                    >
                      {lang === 'te' ? 'పనిచేసే విధానం (ఐచ్ఛికం)' : 'Preferred Engagement Mode'}
                    </label>
                    <select
                      id="engagementMode"
                      name="engagementMode"
                      value={engagementMode}
                      onChange={(e) => setEngagementMode(e.target.value)}
                      className="w-full rounded-lg border border-[#CFD6E2] bg-white px-4 py-3 text-[14px] text-[#0B1D3A] focus:border-[#0B1D3A] focus:outline-none focus:ring-2 focus:ring-[#B8924A]/30"
                    >
                      {ENGAGEMENT_MODES.map((m) => (
                        <option key={m.id} value={m.id}>
                          {lang === 'te' ? m.labelTe : m.labelEn}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="mb-1.5 block text-[13px] font-semibold text-[#0B1D3A]"
                    >
                      {lang === 'te' ? 'మీ సందేశం / అవసరం *' : 'Message / Briefing Context *'}
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={
                        lang === 'te'
                          ? 'మీ కాలక్రమం, భౌగోళిక పరిధి లేదా చర్చించాల్సిన అంశాలను క్లుప్తంగా వివరించండి.'
                          : 'Share your expected timeline, constituency scope, and preferred briefing format.'
                      }
                      className="w-full rounded-lg border border-[#CFD6E2] bg-white px-4 py-3 text-[14px] text-[#0B1D3A] focus:border-[#0B1D3A] focus:outline-none focus:ring-2 focus:ring-[#B8924A]/30"
                    />
                  </div>

                  {/* Optional Evidence Pack Annexure Checkbox */}
                  <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#DFD0B2] bg-[#F5EFE3]/55 p-4 text-[13px] leading-relaxed text-[#0B1D3A]">
                    <input
                      type="checkbox"
                      checked={requestEvidencePack}
                      onChange={(e) => setRequestEvidencePack(e.target.checked)}
                      className="mt-1 h-4 w-4 accent-[#B8924A]"
                    />
                    <span>
                      {lang === 'te'
                        ? 'NDA ఒప్పందం కింద గోప్యమైన RISE ఆధారాల ప్యాక్ / పద్ధతి వివరాలను కూడా పంచుకోండి.'
                        : 'Also include the confidential RISE Evidence Pack & methodology summary (shared under NDA).'}
                    </span>
                  </label>

                  {/* Mandatory Consent Checkbox */}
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
                        ? 'ఈ బ్రీఫింగ్ అభ్యర్థనను ప్రాసెస్ చేయడానికి నా వివరాలను గోప్యంగా ఉపయోగించేందుకు నేను అంగీకరిస్తున్నాను ('
                        : 'I confirm that RISE may process these details confidentially solely to respond to this briefing request, in line with the '}
                      <Link
                        to={localePath('/privacy')}
                        className="font-semibold text-[#0B1D3A] underline decoration-[#B8924A]"
                      >
                        {lang === 'te' ? 'గోప్యతా విధానం' : 'Privacy Policy'}
                      </Link>
                      {lang === 'te' ? ' ప్రకారం).' : '.'}
                    </span>
                  </label>

                  {/* Executive Submission Status Banners */}
                  {submitState.status === 'success' && (
                    <div className="rounded-2xl border border-[#CFA962]/55 bg-[#0B1D3A] p-6 text-white shadow-lg">
                      <div className="flex items-start gap-4">
                        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#CFA962]/45 bg-[#CFA962]/15 text-[#E5CB92]">
                          <CheckCircle2 className="h-6 w-6" />
                        </span>
                        <div className="flex-1">
                          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#CFA962]">
                            {lang === 'te' ? 'అభ్యర్థన నమోదైంది' : 'Briefing Request Received'}
                          </p>
                          <h3 className="mt-1 text-[19px] font-bold text-white">
                            {lang === 'te'
                              ? 'ధన్యవాదాలు — మీ గోప్యమైన బ్రీఫింగ్ అభ్యర్థన మాకు చేరింది.'
                              : 'Thank you — your confidential request has been delivered.'}
                          </h3>
                          <p className="mt-2 text-[13.5px] leading-relaxed text-white/80">
                            {lang === 'te'
                              ? 'RISE సీనియర్ బృందం మీ వివరాలను గోప్యంగా పరిశీలించి త్వరలోనే సంప్రదిస్తుంది. అత్యవసరమైతే నేరుగా కాల్ చేయండి: '
                              : 'RISE leadership will review your mandate privately and respond shortly. For urgent matters, reach our desk directly at '}
                            <a
                              href={SITE_CONFIG.contact.phones[0].href}
                              className="font-semibold text-[#E5CB92] underline decoration-[#CFA962]/60 underline-offset-2 hover:text-white"
                            >
                              {SITE_CONFIG.contact.phones[0].display}
                            </a>
                            .
                          </p>
                          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-3.5 text-[12.5px]">
                            <span className="text-white/75">
                              {lang === 'te' ? 'రిఫరెన్స్ ఐడి: ' : 'Reference ID: '}
                              <span className="rounded bg-white/10 px-2 py-0.5 font-mono font-bold text-[#E5CB92]">
                                {submitState.referenceId}
                              </span>
                            </span>
                            <button
                              type="button"
                              onClick={() => setSubmitState({ status: 'idle' })}
                              className="cursor-pointer font-semibold text-[#CFA962] hover:text-white"
                            >
                              {lang === 'te' ? 'మరొక అభ్యర్థన పంపండి' : 'Send another inquiry'}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {submitState.status === 'unconfigured' && (
                    <div className="flex items-start gap-3 rounded-xl border border-[#DFD0B2] bg-[#F5EFE3] p-4 text-[13.5px] text-[#0B1D3A]">
                      <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#B8924A]" />
                      <p>{submitState.message}</p>
                    </div>
                  )}

                  {submitState.status === 'error' && (
                    <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-[13.5px] text-red-900">
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                      <p>{submitState.message}</p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitState.status === 'submitting'}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-[8px] bg-[#0B1D3A] px-6 py-3.5 text-[14.5px] font-bold text-white shadow-md transition-colors hover:bg-[#142C52] disabled:opacity-65 sm:w-auto"
                  >
                    <Send className="h-4 w-4 text-[#CFA962]" />
                    <span>
                      {submitState.status === 'submitting'
                        ? lang === 'te'
                          ? 'పంపబడుతోంది...'
                          : 'Submitting...'
                        : lang === 'te'
                        ? 'గోప్యమైన అభ్యర్థన పంపండి'
                        : 'Submit Confidential Briefing Request'}
                    </span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
