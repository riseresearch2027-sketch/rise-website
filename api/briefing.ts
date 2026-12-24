/**
 * Vercel Serverless Function: POST /api/briefing
 *
 * Accepts Confidential Strategic Briefing requests from /en/contact and /te/contact.
 * Validates required fields + mandatory consent + honeypot field, then delivers
 * through the services configured in _delivery.ts.
 *
 * If no service is configured, returns HTTP 503 with `{ ok: false, configured: false }`
 * so the page can ask the visitor to email or call instead of dropping the enquiry.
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

interface BriefingPayload {
  fullName: string;
  contactInfo: string;
  designation: string;
  roleType: string;
  constituencyState: string;
  electionType: string;
  engagementMode: string;
  scope: string;
  message: string;
  consent: boolean;
  website: string; // honeypot
  lang: string;
}

export default async function handler(req: VercelReq, res: VercelRes) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const raw = parseBody<BriefingPayload>(req.body);

  // Silent honeypot success for bots
  if (cleanText(raw.website, 200).length > 0) {
    return res.status(200).json({ ok: true, id: 'accepted' });
  }

  const fullName = cleanText(raw.fullName, 140);
  const contactInfo = cleanText(raw.contactInfo, 160);
  const designation = cleanText(raw.designation, 140);
  const roleType = cleanText(raw.roleType, 80);
  const constituencyState = cleanText(raw.constituencyState, 160);
  const electionType = cleanText(raw.electionType, 80);
  const engagementMode = cleanText(raw.engagementMode, 80);
  const scope = cleanText(raw.scope, 100);
  const message = cleanText(raw.message, 4000);
  const consent = raw.consent === true;
  const lang = raw.lang === 'te' ? 'te' : 'en';

  if (!fullName || !contactInfo || !constituencyState || !scope || !message) {
    return res.status(400).json({
      ok: false,
      code: 'missing_fields',
      error: 'Please complete all required fields.',
    });
  }

  if (!isEmail(contactInfo) && !isPhone(contactInfo)) {
    return res.status(400).json({
      ok: false,
      code: 'invalid_contact',
      error: 'Please enter a valid phone number or email address so RISE can reply.',
    });
  }

  if (!consent) {
    return res.status(400).json({
      ok: false,
      code: 'missing_consent',
      error: 'Please confirm confidentiality and data-handling consent before submitting.',
    });
  }

  const referenceId = `RISE-${Date.now().toString(36).toUpperCase()}`;
  const submittedAt = new Date().toISOString();

  const { configured, delivered } = await deliver({
    table: 'briefing_requests',
    row: {
      reference_id: referenceId,
      full_name: fullName,
      contact_info: contactInfo,
      designation,
      role_type: roleType,
      constituency_state: constituencyState,
      election_type: electionType,
      engagement_mode: engagementMode,
      scope,
      message,
      consent_given: consent,
      language: lang,
      created_at: submittedAt,
    },
    subject: singleLine(`[RISE Inquiry] ${referenceId} — ${constituencyState} (${scope})`),
    text: [
      `Reference: ${referenceId}`,
      `Submitted: ${submittedAt}`,
      `Language: ${lang}`,
      `Full Name: ${fullName}`,
      `Phone / Email: ${contactInfo}`,
      `Designation / Role: ${designation || roleType || 'Not specified'}`,
      `Constituency / State: ${constituencyState}`,
      `Service Needed: ${scope}`,
      'Consent Confirmed: Yes',
      '',
      'Message:',
      message,
    ].join('\n'),
    replyTo: isEmail(contactInfo) ? contactInfo : undefined,
    relay: {
      formType: 'enquiry',
      referenceId,
      fullName,
      contactInfo,
      roleType,
      designation,
      constituencyState,
      electionType,
      engagementMode,
      scope,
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
      error: 'Online enquiries are not connected yet. Please email or call RISE.',
    });
  }

  if (!delivered) {
    return res.status(502).json({
      ok: false,
      configured: true,
      code: 'delivery_failed',
      error: 'Unable to send your enquiry right now. Please try again shortly.',
    });
  }

  return res.status(200).json({ ok: true, referenceId, submittedAt });
}
