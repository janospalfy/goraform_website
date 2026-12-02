import { createTransport } from 'nodemailer';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { createContactEmail } from './contact-email.js';
import { validateContactPayload } from './contact-validation.js';

const maxBodyBytes = 40 * 1024;

interface ContactRequest extends IncomingMessage {
  body?: unknown;
}

interface SmtpConfig {
  host: string;
  port: number;
  secure: boolean;
  user?: string;
  password?: string;
  to: string;
  from: string;
}

class RequestBodyError extends Error {
  constructor(
    message: string,
    readonly statusCode: 400 | 413 | 415,
  ) {
    super(message);
  }
}

function sendJson(
  response: ServerResponse,
  statusCode: number,
  body: Record<string, unknown>,
) {
  response.statusCode = statusCode;
  response.setHeader('Content-Type', 'application/json; charset=utf-8');
  response.setHeader('Cache-Control', 'no-store');
  response.end(JSON.stringify(body));
}

function parseJson(value: string): unknown {
  try {
    return JSON.parse(value) as unknown;
  } catch {
    throw new RequestBodyError('invalid_json', 400);
  }
}

async function readJsonBody(request: ContactRequest): Promise<unknown> {
  const contentType = request.headers['content-type']?.split(';')[0]?.trim();
  if (contentType !== 'application/json') {
    throw new RequestBodyError('json_required', 415);
  }

  if (request.body !== undefined) {
    const body =
      typeof request.body === 'string' ? parseJson(request.body) : request.body;
    if (Buffer.byteLength(JSON.stringify(body)) > maxBodyBytes) {
      throw new RequestBodyError('payload_too_large', 413);
    }
    return body;
  }

  const chunks: Buffer[] = [];
  let totalBytes = 0;
  for await (const chunk of request) {
    const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    totalBytes += buffer.byteLength;
    if (totalBytes > maxBodyBytes) {
      throw new RequestBodyError('payload_too_large', 413);
    }
    chunks.push(buffer);
  }

  return parseJson(Buffer.concat(chunks).toString('utf8'));
}

function getSmtpConfig(): SmtpConfig | undefined {
  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASSWORD } =
    process.env;
  const { CONTACT_EMAIL_TO, CONTACT_EMAIL_FROM } = process.env;

  if (!SMTP_HOST || !SMTP_PORT || !CONTACT_EMAIL_TO || !CONTACT_EMAIL_FROM) {
    return undefined;
  }

  const port = Number(SMTP_PORT);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('SMTP_PORT must be an integer between 1 and 65535.');
  }
  if (Boolean(SMTP_USER) !== Boolean(SMTP_PASSWORD)) {
    throw new Error('SMTP_USER and SMTP_PASSWORD must be configured together.');
  }

  return {
    host: SMTP_HOST,
    port,
    secure: SMTP_SECURE === 'true',
    user: SMTP_USER || undefined,
    password: SMTP_PASSWORD || undefined,
    to: CONTACT_EMAIL_TO,
    from: CONTACT_EMAIL_FROM,
  };
}

export async function handleContactRequest(
  request: ContactRequest,
  response: ServerResponse,
) {
  response.setHeader('X-Content-Type-Options', 'nosniff');
  response.setHeader('Referrer-Policy', 'no-referrer');

  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST');
    sendJson(response, 405, { error: 'method_not_allowed' });
    return;
  }

  let body: unknown;
  try {
    body = await readJsonBody(request);
  } catch (error) {
    if (!(error instanceof RequestBodyError)) throw error;
    sendJson(response, error.statusCode, { error: error.message });
    return;
  }

  if (
    typeof body === 'object' &&
    body !== null &&
    'website' in body &&
    (typeof body.website !== 'string' || body.website.length > 0)
  ) {
    console.warn('Contact request rejected by the spam filter.');
    sendJson(response, 400, { error: 'spam_detected' });
    return;
  }

  const validation = validateContactPayload(body);
  if (!validation.ok) {
    sendJson(response, 400, {
      error: 'invalid_input',
      fieldErrors: validation.errors,
    });
    return;
  }

  let smtpConfig: SmtpConfig | undefined;
  try {
    smtpConfig = getSmtpConfig();
  } catch (error) {
    console.error('Contact email configuration is invalid.', error);
    sendJson(response, 500, { error: 'email_configuration_invalid' });
    return;
  }

  if (!smtpConfig) {
    sendJson(response, 503, { error: 'email_not_configured' });
    return;
  }

  try {
    const transporter = createTransport({
      host: smtpConfig.host,
      port: smtpConfig.port,
      secure: smtpConfig.secure,
      requireTLS: !smtpConfig.secure,
      auth:
        smtpConfig.user && smtpConfig.password
          ? { user: smtpConfig.user, pass: smtpConfig.password }
          : undefined,
    });
    const result = await transporter.sendMail({
      from: smtpConfig.from,
      to: smtpConfig.to,
      replyTo: validation.value.email,
      ...createContactEmail(validation.value),
    });
    if (result.accepted.length === 0) {
      throw new Error('SMTP server did not accept the contact message.');
    }
  } catch (error) {
    console.error('Contact email delivery failed.', error);
    sendJson(response, 502, { error: 'email_delivery_failed' });
    return;
  }

  sendJson(response, 200, { ok: true });
}
