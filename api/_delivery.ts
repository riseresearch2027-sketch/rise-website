/**
 * Shared delivery helpers for the form endpoints. The leading underscore keeps
 * Vercel from publishing this file as an endpoint of its own.
 *
 * Environment variables (Vercel > Project > Settings > Environment Variables):
 *  - FORMSPREE_ENDPOINT                                      Formspree form URL owned by RISE
 *  - SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY                database, tables in supabase/schema.sql
 *  - RESEND_API_KEY + BRIEFING_TO_EMAIL + BRIEFING_FROM_EMAIL  email alerts
 *
 * There is deliberately no built-in inbox: submissions only go where RISE has
 * chosen to send them.
 */

export interface VercelReq {
  method?: string;
  body?: unknown;
}

export interface VercelRes {
  status: (code: number) => VercelRes;
  json: (data: unknown) => void;
  setHeader: (key: string, value: string) => void;
}

export interface Submission {
  table: string;
  row: Record<string, unknown>;
  /** Unique column: a repeat submission is accepted without a second row. */
  uniqueColumn?: string;
  subject: string;
  text: string;
  replyTo?: string;
  relay: Record<string, unknown>;
}

export interface DeliveryResult {
  configured: boolean;
  delivered: boolean;
}

const EMAIL_PATTERN = /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]{2,}$/;

export function isEmail(value: string): boolean {
  return EMAIL_PATTERN.test(value);
}

export function isPhone(value: string): boolean {
  const digits = value.replace(/\D/g, '');
  return /^[+\d\s().-]+$/.test(value) && digits.length >= 10 && digits.length <= 15;
}

export function parseBody<T extends object>(body: unknown): Partial<T> {
  let value = body;
  if (typeof value === 'string') {
    try {
      value = JSON.parse(value);
    } catch {
      return {};
    }
  }
  return value && typeof value === 'object' ? (value as Partial<T>) : {};
}

export function cleanText(val: unknown, maxLen: number): string {
  return typeof val === 'string' ? val.trim().slice(0, maxLen) : '';
}

/** For values placed in an email subject. */
export function singleLine(val: string): string {
  return val.replace(/\s+/g, ' ');
}

async function post(
  name: string,
  url: string,
  headers: Record<string, string>,
  body: unknown
): Promise<boolean> {
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...headers },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(8000),
    });
    // Log the status only, never the submission: these are confidential.
    if (!res.ok) console.error(`Form delivery failed: ${name} returned ${res.status}`);
    return res.ok;
  } catch {
    console.error(`Form delivery failed: ${name} could not be reached`);
    return false;
  }
}

/**
 * Stores in Supabase and emails through Resend when configured. Formspree is
 * used when neither of those is configured, or when both failed.
 */
export async function deliver(submission: Submission): Promise<DeliveryResult> {
  const {
    SUPABASE_URL: supabaseUrl,
    SUPABASE_SERVICE_ROLE_KEY: supabaseKey,
    RESEND_API_KEY: resendKey,
    BRIEFING_TO_EMAIL: emailTo,
    BRIEFING_FROM_EMAIL: emailFrom,
    FORMSPREE_ENDPOINT: formspreeEndpoint,
  } = process.env;

  const attempts: Promise<boolean>[] = [];

  if (supabaseUrl && supabaseKey) {
    const conflict = submission.uniqueColumn ? `?on_conflict=${submission.uniqueColumn}` : '';
    const headers: Record<string, string> = {
      apikey: supabaseKey,
      Prefer: submission.uniqueColumn
        ? 'return=minimal,resolution=ignore-duplicates'
        : 'return=minimal',
    };
    // Legacy service_role keys are JWTs and also go in Authorization; the newer
    // sb_secret_ keys must only be sent as apikey.
    if (!supabaseKey.startsWith('sb_')) headers.Authorization = `Bearer ${supabaseKey}`;
    attempts.push(
      post(
        'supabase',
        `${supabaseUrl.replace(/\/$/, '')}/rest/v1/${submission.table}${conflict}`,
        headers,
        submission.row
      )
    );
  }

  if (resendKey && emailTo && emailFrom) {
    attempts.push(
      post(
        'resend',
        'https://api.resend.com/emails',
        { Authorization: `Bearer ${resendKey}` },
        {
          from: emailFrom,
          to: [emailTo],
          subject: submission.subject,
          text: submission.text,
          ...(submission.replyTo ? { reply_to: submission.replyTo } : {}),
        }
      )
    );
  }

  const configured = attempts.length > 0 || Boolean(formspreeEndpoint);
  let delivered = (await Promise.all(attempts)).some(Boolean);

  if (!delivered && formspreeEndpoint) {
    delivered = await post(
      'formspree',
      formspreeEndpoint,
      { Accept: 'application/json' },
      {
        _subject: submission.subject,
        // Formspree uses a field named "email" as the reply-to address.
        ...(submission.replyTo ? { email: submission.replyTo } : {}),
        ...submission.relay,
      }
    );
  }

  return { configured, delivered };
}
