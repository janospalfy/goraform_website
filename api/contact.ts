import type { IncomingMessage, ServerResponse } from 'node:http';
import { handleContactRequest } from '../server/contact-handler.js';

interface ContactApiRequest extends IncomingMessage {
  body?: unknown;
}

export default function contact(
  request: ContactApiRequest,
  response: ServerResponse,
) {
  return handleContactRequest(request, response);
}
