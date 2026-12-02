import assert from 'node:assert/strict';
import test from 'node:test';
import { createContactEmail } from './contact-email.js';

test('formats a contact message and escapes untrusted HTML', () => {
  const email = createContactEmail({
    name: '<Példa> & "Éva"',
    company: "Példa's Kft.",
    email: 'eva@example.com',
    message: 'Első sor\n<script>alert(1)</script>',
    consent: true,
  });

  assert.match(email.text, /Név: <Példa> & "Éva"/);
  assert.match(email.text, /Első sor\n<script>alert\(1\)<\/script>/);
  assert.match(email.html, /&lt;Példa&gt; &amp; &quot;Éva&quot;/);
  assert.match(email.html, /Példa&#39;s Kft\./);
  assert.match(
    email.html,
    /Első sor<br>&lt;script&gt;alert\(1\)&lt;\/script&gt;/,
  );
  assert.doesNotMatch(email.html, /<script>/);
});
