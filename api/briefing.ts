/**
 * Vercel Serverless Function: POST /api/briefing
 *
 * Accepts Confidential Strategic Briefing requests from /en/contact and /te/contact.
 * Validates required fields + mandatory consent + honeypot field.
 *
 * Delivery priority (configured via Vercel Environment Variables):
 *  1. Supabase REST table `briefing_requests` (`SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY`)
 *  2. Resend email API (`RESEND_API_KEY` + `BRIEFING_TO_EMAIL` + `BRIEFING_FROM_EMAIL`)
 *  3. Formspree relay (`FORMSPREE_ENDPOINT`)
 *
 * If none of the above env vars are configured yet, returns HTTP 503 with
 * `{ ok: false, configured: false }` so the frontend honestly informs the user
 * instead of silently dropping inquiries.
 */

const DEFAULT_FORMSPREE_ENDPOINT = 'https://formspree.io/f/xgaynnyl';

interface BriefingPayload {
  fullName?: string;
  designation?: string;
  roleType?: string;
  constituencyState?: string;
  electionType?: string;
  engagementMode?: string;
  scope?: string;
  requestEvidencePack?: boolean;
  message?: string;
  consent?: boolean;
  website?: string; // honeypot
  lang?: string;
}

interface VercelReq {
  method?: string;
  body?: unknown;
  headers?: Record<string, string | string[] | undefined>;
}

interface VercelRes {
  status: (code: number) => VercelRes;
  json: (data: unknown) => void;
  setHeader: (key: string, value: string) => void;
}

function parseBody(body: unknown): BriefingPayload {
  if (!body) return {};
  if (typeof body === 'string') {
    try {
      return JSON.parse(body) as BriefingPayload;
    } catch {
      return {};
    }
  }
  if (typeof body === 'object') {
    return body as BriefingPayload;
  }
  return {};
}

function cleanText(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

export default async function handler(req: VercelReq, res: VercelRes) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const raw = parseBody(req.body);

  // Silent honeypot success for bots
  if (cleanText(raw.website, 200).length > 0) {
    return res.status(200).json({ ok: true, id: 'accepted' });
  }

  const fullName = cleanText(raw.fullName, 140);
  const designation = cleanText(raw.designation, 140);
  const roleType = cleanText(raw.roleType, 80);
  const constituencyState = cleanText(raw.constituencyState, 160);
  const electionType = cleanText(raw.electionType, 80);
  const engagementMode = cleanText(raw.engagementMode, 80);
  const scope = cleanText(raw.scope, 100);
  const requestEvidencePack = Boolean(raw.requestEvidencePack);
  const message = cleanText(raw.message, 4000);
  const consent = Boolean(raw.consent);
  const lang = raw.lang === 'te' ? 'te' : 'en';

  if (!fullName || !designation || !constituencyState || !scope || !message) {
    return res.status(400).json({
      ok: false,
      error: 'Please complete all required briefing fields.',
    });
  }

  if (!consent) {
    return res.status(400).json({
      ok: false,
      error: 'Please confirm confidentiality and data-handling consent before submitting.',
    });
  }

  const referenceId = `RISE-${Date.now().toString(36).toUpperCase()}`;
  const submittedAt = new Date().toISOString();

  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const resendKey = process.env.RESEND_API_KEY;
  const briefingTo = process.env.BRIEFING_TO_EMAIL;
  const briefingFrom = process.env.BRIEFING_FROM_EMAIL;
  const formspreeEndpoint = process.env.FORMSPREE_ENDPOINT || DEFAULT_FORMSPREE_ENDPOINT;

  const hasBackend =
    Boolean(supabaseUrl && supabaseKey) ||
    Boolean(resendKey && briefingTo && briefingFrom) ||
    Boolean(formspreeEndpoint);

  if (!hasBackend) {
    return res.status(503).json({
      ok: false,
      configured: false,
      error:
        'Live confidential intake delivery is awaiting official backend credentials from RISE.',
    });
  }

  let storedOrSent = false;
  const errors: string[] = [];

  // 1) Persist to Supabase if configured
  if (supabaseUrl && supabaseKey) {
    try {
      const sbRes = await fetch(`${supabaseUrl.replace(/\/$/, '')}/rest/v1/briefing_requests`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
          Prefer: 'return=minimal',
        },
        body: JSON.stringify({
          reference_id: referenceId,
          full_name: fullName,
          designation,
          constituency_state: constituencyState,
          scope,
          message,
          consent_given: consent,
          language: lang,
          created_at: submittedAt,
        }),
      });
      if (sbRes.ok) {
        storedOrSent = true;
      } else {
        errors.push(`supabase:${sbRes.status}`);
      }
    } catch {
      errors.push('supabase:network');
    }
  }

  // 2) Send notification email via Resend if configured
  if (resendKey && briefingTo && briefingFrom) {
    try {
      const emailRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${resendKey}`,
        },
        body: JSON.stringify({
          from: briefingFrom,
          to: [briefingTo],
          subject: `[RISE Confidential Briefing] ${referenceId} — ${scope}`,
          text: [
            `Reference: ${referenceId}`,
            `Submitted: ${submittedAt}`,
            `Language: ${lang}`,
            `Full Name: ${fullName}`,
            `Enquirer Category: ${roleType || 'Not specified'}`,
            `Designation / Role: ${designation}`,
            `Constituency / State: ${constituencyState}`,
            `Election Type: ${electionType || 'Not specified'}`,
            `Engagement Mode: ${engagementMode || 'Not specified'}`,
            `Scope of Interest: ${scope}`,
            `Requested Evidence Pack (NDA): ${requestEvidencePack ? 'Yes' : 'No'}`,
            `Consent Confirmed: Yes`,
            '',
            'Briefing Message:',
            message,
          ].join('\n'),
        }),
      });
      if (emailRes.ok) {
        storedOrSent = true;
      } else {
        errors.push(`resend:${emailRes.status}`);
      }
    } catch {
      errors.push('resend:network');
    }
  }

  // 3) Relay to Formspree if configured
  if (!storedOrSent && formspreeEndpoint) {
    try {
      const fsRes = await fetch(formspreeEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `[RISE Confidential Briefing] ${referenceId} — ${constituencyState} (${scope})`,
          referenceId,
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
          lang,
          submittedAt,
        }),
      });
      if (fsRes.ok) {
        storedOrSent = true;
      } else {
        errors.push(`formspree:${fsRes.status}`);
      }
    } catch {
      errors.push('formspree:network');
    }
  }

  if (!storedOrSent) {
    return res.status(502).json({
      ok: false,
      configured: true,
      error: 'Unable to dispatch briefing request right now. Please try again shortly.',
      detail: errors.join(','),
    });
  }

  return res.status(200).json({
    ok: true,
    referenceId,
    submittedAt,
  });
}
