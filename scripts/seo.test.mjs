import assert from 'node:assert/strict';
import { Buffer } from 'node:buffer';
import { readFile } from 'node:fs/promises';
import process from 'node:process';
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
  const socialPreviewUrl = new URL(
    '/social-preview.png',
    process.env.SOCIAL_PREVIEW_ORIGIN ?? 'https://goraform.hu',
  ).href;
  const image = await readFile('dist/social-preview.png');
  assert.deepEqual(
    image.subarray(0, 8),
    Buffer.from('89504e470d0a1a0a', 'hex'),
  );
  assert.equal(image.readUInt32BE(16), 1200);
  assert.equal(image.readUInt32BE(20), 630);

  for (const url of urls) {
    const pathname = new URL(url).pathname;
    const file =
      pathname === '/' ? 'dist/index.html' : `dist${pathname}/index.html`;
    const html = await readFile(file, 'utf8');
    assert.match(html, /<meta name="robots" content="index, follow" \/>/);
    assert.ok(html.includes(`<link rel="canonical" href="${url}" />`));
    assert.ok(html.includes(`<meta property="og:url" content="${url}" />`));
    assert.ok(
      html.includes(
        `<meta property="og:image" content="${socialPreviewUrl}" />`,
      ),
    );
    assert.match(
      html,
      /<meta name="twitter:card" content="summary_large_image" \/>/,
    );
    assert.ok(
      html.includes(
        `<meta name="twitter:image" content="${socialPreviewUrl}" />`,
      ),
    );
    const title = html.match(/<title>(.*?)<\/title>/)?.[1];
    const description = html.match(
      /<meta name="description" content="(.*?)" \/>/,
    )?.[1];
    assert.ok(title);
    assert.ok(description);
    if (pathname === '/') {
      assert.equal(title, 'Goraform – Újgenerációs magasépítési technológia');
      assert.ok(
        html.includes(`<meta property="og:title" content="${title}" />`),
      );
      const structuredData = html.match(
        /<script type="application\/ld\+json">(.*?)<\/script>/,
      )?.[1];
      assert.ok(structuredData);
      assert.equal(JSON.parse(structuredData).email, 'info@goraform.com');
    }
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
