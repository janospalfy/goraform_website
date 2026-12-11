import assert from 'node:assert/strict';
import { after, test } from 'node:test';
import { createServer } from 'vite';

const server = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
});
const {
  getLanguage,
  getLocalizedPath,
  getPreferredLanguage,
  normalizeLandingLanguage,
} = await server.ssrLoadModule('/src/lib/language.ts');
after(() => server.close());

test('language detection and page switching preserve the current hash', () => {
  globalThis.window = { location: { hash: '#kapcsolat' } };
  assert.equal(getLanguage('/vi/san-xuat'), 'vi');
  assert.equal(getLanguage('/vietnam'), 'hu');
  for (const [source, target, expected] of [
    ['/vi/san-xuat', 'hu', '/gyartas#kapcsolat'],
    ['/gyartas/', 'en', '/en/manufacturing#kapcsolat'],
    ['/en/privacy', 'vi', '/vi/bao-mat#kapcsolat'],
    ['/missing', 'vi', '/vi#kapcsolat'],
  ]) {
    assert.equal(getLocalizedPath(source, target), expected);
  }
});

test('saved language takes precedence over Vietnamese browser detection', () => {
  Object.defineProperty(globalThis, 'navigator', {
    configurable: true,
    value: { language: 'vi-VN' },
  });
  globalThis.localStorage = { getItem: () => null };
  assert.equal(getPreferredLanguage(), 'vi');
  globalThis.localStorage = { getItem: () => 'en' };
  assert.equal(getPreferredLanguage(), 'en');
  globalThis.localStorage = { getItem: () => 'vi' };
  let destination;
  globalThis.window = {
    location: { pathname: '/', hash: '#rolunk' },
    history: {
      replaceState: (_state, _title, url) => {
        destination = url;
      },
    },
  };
  normalizeLandingLanguage();
  assert.equal(destination, '/vi#rolunk');
});
