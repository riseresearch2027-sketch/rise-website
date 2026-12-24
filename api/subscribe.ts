/**
 * Vercel Serverless Function: POST /api/subscribe
 *
 * Accepts Executive Briefings sign-ups from /en/insights and /te/insights and
 * delivers them through the services configured in _delivery.ts.
 */

import {
  cleanText,
  deliver,
  isEmail,
  parseBody,
  type VercelReq,
  type VercelRes,
} from './_delivery.js';

interface SubscribePayload {
  email: string;
  website: string; // honeypot
  lang: string;
}

export default async function handler(req: VercelReq, res: VercelRes) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const raw = parseBody<SubscribePayload>(req.body);

  // Silent honeypot success for bots
  if (cleanText(raw.website, 200).length > 0) {
    return res.status(200).json({ ok: true });
  }

  const email = cleanText(raw.email, 254).toLowerCase();
  const lang = raw.lang === 'te' ? 'te' : 'en';

  if (!isEmail(email)) {
    return res.status(400).json({
      ok: false,
      code: 'invalid_email',
      error: 'Please enter a valid email address.',
    });
  }

  const submittedAt = new Date().toISOString();

  const { configured, delivered } = await deliver({
    table: 'newsletter_subscribers',
    row: { email, language: lang, created_at: submittedAt },
    uniqueColumn: 'email',
    subject: '[RISE Executive Briefings] New sign-up',
    text: [`Email: ${email}`, `Language: ${lang}`, `Signed up: ${submittedAt}`].join('\n'),
    replyTo: email,
    relay: { formType: 'newsletter', lang, submittedAt },
  });

  if (!configured) {
    return res.status(503).json({
      ok: false,
      configured: false,
      error: 'Sign-ups are not connected yet. Please email RISE.',
    });
  }

  if (!delivered) {
    return res.status(502).json({
      ok: false,
      configured: true,
      error: 'Unable to save your sign-up right now. Please try again shortly.',
    });
  }

  return res.status(200).json({ ok: true });
}
