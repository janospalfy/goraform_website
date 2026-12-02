import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import test from 'node:test';

test('production backdrop filters support both standard and WebKit browsers', async () => {
  const assets = await readdir('dist/assets');
  const stylesheets = assets.filter((file) => file.endsWith('.css'));
  assert.ok(stylesheets.length > 0, 'Production stylesheet is missing');

  const css = (
    await Promise.all(
      stylesheets.map((file) => readFile(`dist/assets/${file}`, 'utf8')),
    )
  ).join('\n');
  const rules = [...css.matchAll(/([^{}]+)\{([^{}]*backdrop-filter[^{}]*)\}/g)];
  assert.ok(
    rules.some(([, selector]) => selector.includes('.accordion__background')),
    'Accordion backdrop filter is missing',
  );

  for (const [, selector, declarations] of rules) {
    assert.match(declarations, /(?:^|;)backdrop-filter:/, selector);
    assert.match(declarations, /(?:^|;)-webkit-backdrop-filter:/, selector);
  }
});
