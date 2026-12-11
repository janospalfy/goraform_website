import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import {
  cp,
  mkdtemp,
  mkdir,
  readFile,
  rm,
  rmdir,
  writeFile,
} from 'node:fs/promises';
import { createServer } from 'node:net';
import { resolve, join } from 'node:path';
import process from 'node:process';
import { after, before, beforeEach, test } from 'node:test';
import { setTimeout } from 'node:timers';

const root = resolve('rackhost/public');
const php = process.env.PHP_BINARY || 'php';
const valid = {
  name: 'Teszt Elek',
  company: 'Teszt Kft.',
  email: 'elek@example.com',
  message: 'Ez egy tesztüzenet.',
  consent: true,
  website: '',
};
let privateDir;
let server;
let url;
let stderr = '';

async function post(body, headers = { 'content-type': 'application/json' }) {
  const response = await globalThis.fetch(url, {
    method: 'POST',
    headers,
    body,
  });
  return { status: response.status, body: await response.json() };
}

before(async () => {
  privateDir = await mkdtemp(join(resolve('rackhost'), '.php-test-'));
  await mkdir(join(privateDir, 'vendor'));
  const config = `<?php return [
    'smtp_host' => '127.0.0.1', 'smtp_port' => 1, 'smtp_security' => 'ssl',
    'smtp_user' => 'sender@example.com', 'smtp_password' => 'test',
    'email_from' => 'sender@example.com', 'email_to' => 'contact@example.com'
  ];`;
  await writeFile(join(privateDir, 'config.php'), config);
  await writeFile(
    join(privateDir, 'vendor/autoload.php'),
    `<?php
    if (file_exists(getenv('GORAFORM_PRIVATE_DIR') . '/use-real-mailer')) {
      require ${JSON.stringify(resolve('rackhost/vendor/autoload.php'))};
    } else {
      require __DIR__ . '/fake-mailer.php';
    }`,
  );
  await writeFile(
    join(privateDir, 'vendor/fake-mailer.php'),
    `<?php
    namespace PHPMailer\\PHPMailer;
    class PHPMailer {
      public $Host, $Port, $SMTPSecure, $SMTPAuth, $Username, $Password, $CharSet, $Subject, $Body, $AltBody;
      public $from, $to, $replyTo;
      function __construct($exceptions) {}
      function isSMTP() {}
      function isHTML($value) {}
      function setFrom($value) { $this->from = $value; }
      function addAddress($value) { $this->to = $value; }
      function addReplyTo($value) { $this->replyTo = $value; }
      function send() {
        file_put_contents(getenv('GORAFORM_PRIVATE_DIR') . '/sent.json', json_encode(get_object_vars($this)));
      }
    }`,
  );
  const listener = createServer();
  listener.listen(0, '127.0.0.1');
  await once(listener, 'listening');
  const port = listener.address().port;
  await new Promise((resolveClose) => listener.close(resolveClose));
  url = `http://127.0.0.1:${port}/api/contact.php`;
  server = spawn(
    php,
    ['-d', `sys_temp_dir=${privateDir}`, '-S', `127.0.0.1:${port}`, '-t', root],
    {
      env: { ...process.env, GORAFORM_PRIVATE_DIR: privateDir },
      stdio: ['ignore', 'ignore', 'pipe'],
    },
  );
  server.stderr.on('data', (data) => {
    stderr += data;
  });
  const deadline = Date.now() + 15000;
  while (true) {
    try {
      await globalThis.fetch(url);
      break;
    } catch (error) {
      if (server.exitCode !== null || Date.now() > deadline) {
        throw new Error(`PHP server failed to start: ${stderr}`, {
          cause: error,
        });
      }
      await new Promise((resolveWait) => setTimeout(resolveWait, 100));
    }
  }
  assert.equal((await post('{}')).status, 400);
  assert.ok(
    await readFile(join(privateDir, 'contact-rate-limit.json'), 'utf8'),
  );
});

beforeEach(async () => {
  await writeFile(join(privateDir, 'contact-rate-limit.json'), '{}');
});

after(async () => {
  if (server && server.exitCode === null) {
    server.kill();
    await once(server, 'exit');
  }
  if (privateDir) await rm(privateDir, { recursive: true, force: true });
});

test('rejects invalid methods, content types, JSON and oversized bodies', async () => {
  const get = await globalThis.fetch(url);
  assert.equal(get.status, 405);
  assert.equal(get.headers.get('allow'), 'POST');
  assert.deepEqual(await post('{}', { 'content-type': 'text/plain' }), {
    status: 415,
    body: { error: 'json_required' },
  });
  assert.deepEqual(await post('{'), {
    status: 400,
    body: { error: 'invalid_json' },
  });
  assert.deepEqual(await post(JSON.stringify({ value: 'a'.repeat(40960) })), {
    status: 413,
    body: { error: 'payload_too_large' },
  });
});

test('validates fields, consent, honeypot and UTF-16 length limits', async () => {
  assert.deepEqual(await post(JSON.stringify({ ...valid, website: 'spam' })), {
    status: 400,
    body: { error: 'spam_detected' },
  });
  const result = await post(
    JSON.stringify({
      ...valid,
      name: 'A\nB',
      email: 'test@example.com\r\nBcc: spam@example.com',
      message: '😀'.repeat(2501),
      consent: false,
    }),
  );
  assert.deepEqual(result, {
    status: 400,
    body: {
      error: 'invalid_input',
      fieldErrors: {
        name: 'invalid_name',
        email: 'invalid_email',
        message: 'invalid_message',
        consent: 'consent_required',
      },
    },
  });
  assert.deepEqual(await post('[]'), {
    status: 400,
    body: { error: 'invalid_input', fieldErrors: { name: 'invalid_payload' } },
  });
});

test('sends an escaped HTML message and retains the visitor as reply-to', async () => {
  const payload = {
    ...valid,
    name: '  <Teszt> Elek  ',
    message: 'Ez <script> teszt.\nMásodik sor.',
  };
  assert.deepEqual(await post(JSON.stringify(payload)), {
    status: 200,
    body: { ok: true },
  });
  const mail = JSON.parse(
    await readFile(join(privateDir, 'sent.json'), 'utf8'),
  );
  assert.equal(mail.from, 'sender@example.com');
  assert.equal(mail.to, 'contact@example.com');
  assert.equal(mail.replyTo, payload.email);
  assert.equal(mail.SMTPSecure, 'ssl');
  assert.match(mail.Body, /&lt;Teszt&gt; Elek/);
  assert.match(mail.Body, /&lt;script&gt;/);
  assert.match(mail.Body, /<br>\nMásodik sor/);
  assert.match(mail.AltBody, /Ez <script> teszt/);
});

test('limits all POST attempts, ignores forwarded addresses and expires old entries', async () => {
  const headers = { 'content-type': 'application/json' };
  const attempts = await Promise.all(
    Array.from({ length: 5 }, () => post('{', headers)),
  );
  assert.deepEqual(
    attempts.map(({ status }) => status),
    [400, 400, 400, 400, 400],
  );
  const response = await globalThis.fetch(url, {
    method: 'POST',
    headers: { ...headers, 'x-forwarded-for': '203.0.113.42' },
    body: JSON.stringify(valid),
  });
  assert.equal(response.status, 429);
  assert.deepEqual(await response.json(), { error: 'rate_limit_exceeded' });
  const retryAfter = Number(response.headers.get('retry-after'));
  assert.ok(retryAfter >= 1 && retryAfter <= 600);

  const path = join(privateDir, 'contact-rate-limit.json');
  const entries = JSON.parse(await readFile(path, 'utf8'));
  const keys = Object.keys(entries);
  assert.equal(keys.length, 1);
  assert.equal(keys[0], '127.0.0.1');
  assert.equal(entries[keys[0]].length, 5);
  entries[keys[0]] = entries[keys[0]].map(
    () => Math.floor(Date.now() / 1000) - 601,
  );
  const expiredKey = '192.0.2.1';
  entries[expiredKey] = [Math.floor(Date.now() / 1000) - 601];
  await writeFile(path, JSON.stringify(entries));
  assert.deepEqual(await post(JSON.stringify(valid)), {
    status: 200,
    body: { ok: true },
  });
  const updated = JSON.parse(await readFile(path, 'utf8'));
  assert.equal(updated[keys[0]].length, 1);
  assert.equal(updated[expiredKey], undefined);
});

test('migrates existing hashed rate-limit entries without requiring a secret', async () => {
  const path = join(privateDir, 'contact-rate-limit.json');
  const legacyKey = 'a'.repeat(64);
  await writeFile(
    path,
    JSON.stringify({ [legacyKey]: [Math.floor(Date.now() / 1000)] }),
  );
  assert.deepEqual(await post(JSON.stringify(valid)), {
    status: 200,
    body: { ok: true },
  });
  const entries = JSON.parse(await readFile(path, 'utf8'));
  assert.equal(entries[legacyKey], undefined);
  assert.equal(entries['127.0.0.1'].length, 1);
});

test('rejects requests when rate-limit storage is corrupt or unavailable', async () => {
  const path = join(privateDir, 'contact-rate-limit.json');
  await writeFile(path, '{');
  assert.deepEqual(await post(JSON.stringify(valid)), {
    status: 503,
    body: { error: 'rate_limit_unavailable' },
  });
  await writeFile(path, '{}');
  const lockPath = join(privateDir, 'contact-rate-limit.lock');
  await rm(lockPath, { force: true });
  await mkdir(lockPath);
  try {
    assert.deepEqual(await post(JSON.stringify(valid)), {
      status: 503,
      body: { error: 'rate_limit_unavailable' },
    });
  } finally {
    await rmdir(lockPath);
  }
});

test('reports configuration and real SMTP delivery failures', async () => {
  const configPath = join(privateDir, 'config.php');
  const config = await readFile(configPath, 'utf8');
  await rm(configPath);
  assert.deepEqual(await post(JSON.stringify(valid)), {
    status: 503,
    body: { error: 'email_not_configured' },
  });
  await writeFile(configPath, '<?php return [];');
  assert.deepEqual(await post(JSON.stringify(valid)), {
    status: 500,
    body: { error: 'email_configuration_invalid' },
  });
  await writeFile(configPath, config);
  await writeFile(join(privateDir, 'use-real-mailer'), '');
  assert.deepEqual(await post(JSON.stringify(valid)), {
    status: 502,
    body: { error: 'email_delivery_failed' },
  });
});

test('allows a private directory inside the document root only when it denies web access', async () => {
  const docRoot = await mkdtemp(
    join(resolve('rackhost'), '.php-test-docroot-'),
  );
  let inner;
  try {
    await mkdir(join(docRoot, 'api'));
    await cp(join(root, 'api/contact.php'), join(docRoot, 'api/contact.php'));
    await cp(privateDir, join(docRoot, 'goraform-private'), {
      recursive: true,
    });
    const listener = createServer();
    listener.listen(0, '127.0.0.1');
    await once(listener, 'listening');
    const port = listener.address().port;
    await new Promise((resolveClose) => listener.close(resolveClose));
    const env = { ...process.env };
    delete env.GORAFORM_PRIVATE_DIR;
    inner = spawn(
      php,
      [
        '-d',
        `sys_temp_dir=${privateDir}`,
        '-S',
        `127.0.0.1:${port}`,
        '-t',
        docRoot,
      ],
      { env, stdio: 'ignore' },
    );
    const innerUrl = `http://127.0.0.1:${port}/api/contact.php`;
    const send = async () => {
      const response = await globalThis.fetch(innerUrl, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: '{}',
      });
      return response.status;
    };
    const deadline = Date.now() + 15000;
    while (true) {
      try {
        await globalThis.fetch(innerUrl);
        break;
      } catch (error) {
        if (Date.now() > deadline) throw error;
        await new Promise((resolveWait) => setTimeout(resolveWait, 100));
      }
    }
    assert.equal(await send(), 503);
    await writeFile(
      join(docRoot, 'goraform-private/.htaccess'),
      'Require all denied\n',
    );
    assert.equal(await send(), 400);
  } finally {
    if (inner && inner.exitCode === null) {
      inner.kill();
      await once(inner, 'exit');
    }
    await rm(docRoot, { recursive: true, force: true });
  }
});
