import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { URL } from 'node:url';

test('sitemap pages have matching, unique indexable metadata', async () => {
  const sitemap = await readFile('dist/sitemap.xml', 'utf8');
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(
    (match) => match[1],
  );
  assert.ok(urls.length > 0);
  const titles = new Set();
  const descriptions = new Set();

  for (const url of urls) {
    const pathname = new URL(url).pathname;
    const file =
      pathname === '/' ? 'dist/index.html' : `dist${pathname}/index.html`;
    const html = await readFile(file, 'utf8');
    assert.match(html, /<meta name="robots" content="index, follow" \/>/);
    assert.ok(html.includes(`<link rel="canonical" href="${url}" />`));
    assert.ok(html.includes(`<meta property="og:url" content="${url}" />`));
    const title = html.match(/<title>(.*?)<\/title>/)?.[1];
    const description = html.match(
      /<meta name="description" content="(.*?)" \/>/,
    )?.[1];
    assert.ok(title);
    assert.ok(description);
    titles.add(title);
    descriptions.add(description);
  }
  assert.equal(titles.size, urls.length);
  assert.equal(descriptions.size, urls.length);
});

test('404 HTML is noindex and has no canonical', async () => {
  const html = await readFile('dist/404.html', 'utf8');
  assert.match(html, /<meta name="robots" content="noindex, follow" \/>/);
  assert.doesNotMatch(html, /rel="canonical"/);
});
