import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Send } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SITE_CONFIG } from '../config/siteFlags';
import { pick, type BiText } from '../data/blueprintData';
import { useLanguage } from '../context/LanguageContext';

export type ApplyKind = 'fellowship' | 'careers';

type FieldName = 'fullName' | 'phone' | 'email' | 'location' | 'background' | 'interest' | 'link' | 'message';

interface Field {
  name: FieldName;
  label: BiText;
  type?: 'text' | 'tel' | 'email' | 'url';
  autoComplete?: string;
  optional?: boolean;
}

interface FormContent {
  eyebrow: BiText;
  title: BiText;
  description: BiText;
  breadcrumb: BiText;
  formTitle: BiText;
  background: Field;
  interestLabel: BiText;
  interests: BiText[];
  link: Field;
  messageLabel: BiText;
  submit: BiText;
  success: BiText;
}

/** The English option text is what RISE receives, whichever language the visitor used. */
const WORK_AREAS: BiText[] = [
  { en: 'Political research and analysis', te: 'రాజకీయ పరిశోధన & విశ్లేషణ' },
  { en: 'Field surveys', te: 'క్షేత్రస్థాయి సర్వేలు' },
  { en: 'Data and GIS mapping', te: 'డేటా & GIS మ్యాపింగ్' },
  { en: 'Campaign strategy and war room', te: 'ప్రచార వ్యూహం & వార్ రూమ్' },
  { en: 'Communications and digital media', te: 'కమ్యూనికేషన్ & డిజిటల్ మీడియా' },
  { en: 'Other', te: 'ఇతర' },
];

const CONTENT: Record<ApplyKind, FormContent> = {
  fellowship: {
    eyebrow: { en: 'RISE Fellowship', te: 'RISE ఫెలోషిప్' },
    title: { en: 'Fellowship Registration', te: 'ఫెలోషిప్ నమోదు' },
    description: {
      en: 'Interested in political research, surveys and campaign strategy? Register your details and the RISE team will contact you.',
      te: 'రాజకీయ పరిశోధన, సర్వేలు మరియు ప్రచార వ్యూహంపై ఆసక్తి ఉందా? మీ వివరాలు నమోదు చేయండి, RISE బృందం మిమ్మల్ని సంప్రదిస్తుంది.',
    },
    breadcrumb: { en: 'Fellowship', te: 'ఫెలోషిప్' },
    formTitle: { en: 'Register for the fellowship', te: 'ఫెలోషిప్ కోసం నమోదు చేసుకోండి' },
    background: {
      name: 'background',
      label: { en: 'Education (course and college)', te: 'విద్య (కోర్సు & కళాశాల)' },
    },
    interestLabel: { en: 'Area of interest', te: 'ఆసక్తి ఉన్న విభాగం' },
    interests: WORK_AREAS,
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
  },
  careers: {
    eyebrow: { en: 'Build with RISE', te: 'RISEతో ఎదగండి' },
    title: { en: 'Careers', te: 'ఉద్యోగాలు' },
    description: {
      en: 'Want to work with us? Tell us about your experience and the work you are looking for.',
      te: 'మాతో పనిచేయాలనుకుంటున్నారా? మీ అనుభవం మరియు మీరు కోరుకునే పని గురించి తెలియజేయండి.',
    },
    breadcrumb: { en: 'Careers', te: 'ఉద్యోగాలు' },
    formTitle: { en: 'Send your application', te: 'మీ దరఖాస్తు పంపండి' },
    background: {
      name: 'background',
      label: { en: 'Current role and years of experience', te: 'ప్రస్తుత హోదా & అనుభవం (సంవత్సరాలు)' },
    },
    interestLabel: { en: 'Area of work', te: 'పని విభాగం' },
    interests: WORK_AREAS,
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
  'w-full rounded-lg border border-[#CFD6E2] bg-white px-4 py-3 text-[14px] text-[#0B1D3A] focus:border-[#0B1D3A] focus:outline-none focus:ring-2 focus:ring-[#B8924A]/30';
const LABEL = 'mb-1.5 block text-[13px] font-semibold text-[#0B1D3A]';

type Status = 'idle' | 'submitting' | 'success' | 'invalid_phone' | 'invalid_email' | 'invalid_link' | 'error';

export const ApplyPage: React.FC<{ kind: ApplyKind }> = ({ kind }) => {
  const { lang, localePath } = useLanguage();
  const content = CONTENT[kind];
  const [values, setValues] = useState(EMPTY);
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(''); // honeypot
  const [status, setStatus] = useState<Status>('idle');

  const set = (name: FieldName, value: string) => setValues((v) => ({ ...v, [name]: value }));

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

  const { emailDisplay, phoneDisplay } = SITE_CONFIG.contact;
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
      <PageHeader
        eyebrow={pick(content.eyebrow, lang)}
        title={pick(content.title, lang)}
        description={pick(content.description, lang)}
        breadcrumb={pick(content.breadcrumb, lang)}
      />

      <section className="bg-[#F7F6F3] py-14 lg:py-20">
        <div className="rise-container">
          <div className="mx-auto max-w-[860px] rounded-2xl border border-[#DCE1EA] bg-white p-6 shadow-lg sm:p-10">
            <h2 className="text-[24px] font-bold text-[#0B1D3A]">{pick(content.formTitle, lang)}</h2>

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
                    {content.interests.map((o) => (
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
      </section>
    </div>
  );
};
