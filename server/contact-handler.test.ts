import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { once } from 'node:events';
import test from 'node:test';
import { handleContactRequest } from './contact-handler.js';

test('validates requests and reports missing SMTP configuration', async () => {
  const previousHost = process.env.SMTP_HOST;
  delete process.env.SMTP_HOST;
  const server = createServer((request, response) => {
    void handleContactRequest(request, response);
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const address = server.address();
  assert.ok(address && typeof address !== 'string');
  const url = `http://127.0.0.1:${address.port}/api/contact`;
  const payload = {
    name: 'Példa Éva',
    company: 'Példa Kft.',
    email: 'eva@example.com',
    message: 'á'.repeat(5000),
    consent: true,
  };

  try {
    const spam = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...payload, website: 'https://example.com' }),
    });
    assert.equal(spam.status, 400);
    assert.equal((await spam.json()).error, 'spam_detected');

    const malformedTrap = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...payload, website: null }),
    });
    assert.equal(malformedTrap.status, 400);
    assert.equal((await malformedTrap.json()).error, 'spam_detected');

    const invalid = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...payload, consent: false }),
    });
    assert.equal(invalid.status, 400);
    assert.equal((await invalid.json()).error, 'invalid_input');

    const unconfigured = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...payload, website: '' }),
    });
    assert.equal(unconfigured.status, 503);
    assert.equal((await unconfigured.json()).error, 'email_not_configured');

    const olderClient = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    assert.equal(olderClient.status, 503);
    assert.equal((await olderClient.json()).error, 'email_not_configured');

    const oversized = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...payload, message: 'a'.repeat(41000) }),
    });
    assert.equal(oversized.status, 413);
  } finally {
    server.close();
    await once(server, 'close');
    if (previousHost === undefined) delete process.env.SMTP_HOST;
    else process.env.SMTP_HOST = previousHost;
  }
});
