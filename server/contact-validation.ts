export interface ContactPayload {
  name: string;
  company: string;
  email: string;
  message: string;
  consent: true;
}

export type ContactField = 'name' | 'company' | 'email' | 'message' | 'consent';

export type ContactValidationResult =
  | { ok: true; value: ContactPayload }
  | { ok: false; errors: Partial<Record<ContactField, string>> };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function readText(
  value: unknown,
  field: 'name' | 'company' | 'email' | 'message',
  maxLength: number,
  minLength: number,
): string | undefined {
  if (typeof value !== 'string') return undefined;
  const text = value.trim();
  if (
    text.length < minLength ||
    text.length > maxLength ||
    // eslint-disable-next-line no-control-regex -- Reject control characters in form input.
    /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(text)
  ) {
    return undefined;
  }
  if (field !== 'message' && /[\r\n]/.test(text)) return undefined;
  return text;
}

export function validateContactPayload(
  payload: unknown,
): ContactValidationResult {
  if (!isRecord(payload)) {
    return { ok: false, errors: { name: 'invalid_payload' } };
  }

  const name = readText(payload.name, 'name', 120, 2);
  const company = readText(payload.company, 'company', 160, 2);
  const email = readText(payload.email, 'email', 254, 5);
  const message = readText(payload.message, 'message', 5000, 10);
  const errors: Partial<Record<ContactField, string>> = {};

  if (!name) errors.name = 'invalid_name';
  if (!company) errors.company = 'invalid_company';
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'invalid_email';
  }
  if (!message) errors.message = 'invalid_message';
  if (payload.consent !== true) errors.consent = 'consent_required';

  if (
    Object.keys(errors).length > 0 ||
    !name ||
    !company ||
    !email ||
    !message
  ) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    value: { name, company, email, message, consent: true },
  };
}
