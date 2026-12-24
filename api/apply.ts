/**
 * Vercel Serverless Function: POST /api/apply
 *
 * Accepts registrations from the Fellowship and Careers pages and delivers them
 * through the services configured in _delivery.ts.
 */

import {
  cleanText,
  deliver,
  isEmail,
  isPhone,
  parseBody,
  singleLine,
  type VercelReq,
  type VercelRes,
} from './_delivery.js';

interface ApplyPayload {
  kind: string;
  fullName: string;
  phone: string;
  email: string;
  location: string;
  background: string;
  interest: string;
  link: string;
  message: string;
  consent: boolean;
  website: string; // honeypot
  lang: string;
}

const KINDS: Record<string, string> = { fellowship: 'Fellowship', careers: 'Careers' };

export default async function handler(req: VercelReq, res: VercelRes) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const raw = parseBody<ApplyPayload>(req.body);

  // Silent honeypot success for bots
  if (cleanText(raw.website, 200).length > 0) {
    return res.status(200).json({ ok: true });
  }

  const kind = cleanText(raw.kind, 20);
  const fullName = cleanText(raw.fullName, 140);
  const phone = cleanText(raw.phone, 40);
  const email = cleanText(raw.email, 254);
  const location = cleanText(raw.location, 160);
  const background = cleanText(raw.background, 300);
  const interest = cleanText(raw.interest, 100);
  const link = cleanText(raw.link, 500);
  const message = cleanText(raw.message, 4000);
  const consent = raw.consent === true;
  const lang = raw.lang === 'te' ? 'te' : 'en';

  const reject = (code: string, error: string) => res.status(400).json({ ok: false, code, error });

  if (!Object.hasOwn(KINDS, kind)) return reject('invalid_kind', 'Unknown form.');
  if (!fullName || !phone || !email || !location || !background || !interest || !message) {
    return reject('missing_fields', 'Please complete all required fields.');
  }
  if (!isPhone(phone)) return reject('invalid_phone', 'Please enter a valid phone number.');
  if (!isEmail(email)) return reject('invalid_email', 'Please enter a valid email address.');
  if (link && !/^https?:\/\/\S+$/i.test(link)) {
    return reject('invalid_link', 'Please enter a full link that starts with https://');
  }
  if (!consent) return reject('missing_consent', 'Please confirm consent before submitting.');

  const submittedAt = new Date().toISOString();

  const { configured, delivered } = await deliver({
    table: 'applications',
    row: {
      kind,
      full_name: fullName,
      phone,
      email,
      location,
      background,
      interest,
      link,
      message,
      consent_given: consent,
      language: lang,
      created_at: submittedAt,
    },
    subject: singleLine(`[RISE ${KINDS[kind]}] ${fullName} (${interest})`),
    text: [
      `Form: ${KINDS[kind]}`,
      `Submitted: ${submittedAt}`,
      `Language: ${lang}`,
      `Full Name: ${fullName}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `City / State: ${location}`,
      `${kind === 'fellowship' ? 'Education' : 'Current role / Experience'}: ${background}`,
      `Area: ${interest}`,
      `Link: ${link || 'Not given'}`,
      'Consent Confirmed: Yes',
      '',
      'Message:',
      message,
    ].join('\n'),
    replyTo: email,
    relay: {
      formType: kind,
      fullName,
      phone,
      location,
      background,
      interest,
      link,
      message,
      consent,
      lang,
      submittedAt,
    },
  });

  if (!configured) {
    return res.status(503).json({
      ok: false,
      configured: false,
      error: 'This form is not connected yet. Please email or call RISE.',
    });
  }

  if (!delivered) {
    return res.status(502).json({
      ok: false,
      configured: true,
      error: 'Unable to send your form right now. Please try again shortly.',
    });
  }

  return res.status(200).json({ ok: true });
}
