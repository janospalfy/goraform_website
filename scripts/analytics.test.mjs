import assert from 'node:assert/strict';
import { after, test } from 'node:test';
import { createServer } from 'vite';

const server = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
});
const { enableAnalytics } = await server.ssrLoadModule('/src/lib/analytics.ts');
after(() => server.close());

test('analytics configures a one-year cookie expiration', () => {
  const commands = [];
  globalThis.window = { gtag: (...args) => commands.push(args) };
  globalThis.document = {
    getElementById: () => null,
    createElement: () => ({ addEventListener() {} }),
    head: { appendChild() {} },
  };

  enableAnalytics('G-TEST123');

  const config = commands.find(([command]) => command === 'config');
  assert.ok(config);
  assert.equal(config[2].cookie_expires, 365 * 24 * 60 * 60);
});
