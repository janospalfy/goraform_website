import assert from 'node:assert/strict';
import test from 'node:test';
import { validateContactPayload } from './contact-validation.js';

const validPayload = {
  name: '  Éva Példa  ',
  company: 'Goraform Kft.',
  email: 'eva@example.com',
  message: 'Egyedi mérnöki konzultációt szeretnék kérni.',
  consent: true,
};

test('validates and trims a complete contact payload', () => {
  const result = validateContactPayload(validPayload);

  assert.equal(result.ok, true);
  if (!result.ok) return;
  assert.equal(result.value.name, 'Éva Példa');
});

test('rejects malformed email and missing consent', () => {
  const result = validateContactPayload({
    ...validPayload,
    email: 'not-an-email',
    consent: false,
  });

  assert.equal(result.ok, false);
  if (result.ok) return;
  assert.equal(result.errors.email, 'invalid_email');
  assert.equal(result.errors.consent, 'consent_required');
});

test('rejects oversized fields and non-object payloads', () => {
  const oversized = validateContactPayload({
    ...validPayload,
    message: 'a'.repeat(5001),
  });
  const invalidShape = validateContactPayload(['not', 'an', 'object']);

  assert.equal(oversized.ok, false);
  assert.equal(invalidShape.ok, false);
});
