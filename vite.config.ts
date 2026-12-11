import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import { getPageMeta, pageMeta, siteUrl } from './src/lib/seo.ts';
import { localizedRoutes } from './src/lib/localizedRoutes.ts';
import { contactEmail } from './src/lib/site.ts';

function seoTags(path: string): string {
  const meta = getPageMeta(path);
  const socialPreviewUrl = new URL(
    '/social-preview.png',
    process.env.SOCIAL_PREVIEW_ORIGIN ?? siteUrl,
  ).href;
  const escape = (value: string) =>
    value
      .replaceAll('&', '&amp;')
      .replaceAll('"', '&quot;')
      .replaceAll('<', '&lt;');
  const tags = [
    `<title>${escape(meta.title)}</title>`,
    `<meta name="description" content="${escape(meta.description)}" />`,
    `<meta name="robots" content="${meta.robots ?? 'index, follow'}" />`,
    '<meta property="og:type" content="website" />',
    `<meta property="og:locale" content="${meta.language === 'vi' ? 'vi_VN' : meta.language === 'en' ? 'en_US' : 'hu_HU'}" />`,
    '<meta property="og:site_name" content="Goraform" />',
    `<meta property="og:title" content="${escape(meta.title)}" />`,
    `<meta property="og:description" content="${escape(meta.description)}" />`,
    `<meta property="og:image" content="${escape(socialPreviewUrl)}" />`,
    '<meta property="og:image:type" content="image/png" />',
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    `<meta property="og:image:alt" content="${meta.language === 'vi' ? 'Goraform – Nơi đổi mới thành hình' : meta.language === 'en' ? 'Goraform – Where innovation forms' : 'Goraform – ahol az innováció formát ölt'}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:image" content="${escape(socialPreviewUrl)}" />`,
  ];
  if (meta.canonical) {
    tags.push(`<link rel="canonical" href="${escape(meta.canonical)}" />`);
    tags.push(`<meta property="og:url" content="${escape(meta.canonical)}" />`);
  }
  const routes = Object.values(localizedRoutes).find((route) =>
    Object.values(route).includes(path),
  );
  if (routes) {
    const absoluteUrl = (route: string) =>
      new URL(route, siteUrl).href.replace(/\/$/, route === '/' ? '/' : '');
    tags.push(
      ...Object.entries(routes).map(
        ([language, route]) =>
          `<link rel="alternate" hreflang="${language}" href="${escape(absoluteUrl(route))}" />`,
      ),
    );
    if (routes.hu === '/') {
      tags.push(
        `<link rel="alternate" hreflang="x-default" href="${escape(absoluteUrl('/'))}" />`,
      );
    }
  }
  if (path === '/' || path === '/en' || path === '/vi') {
    tags.push(
      `<script type="application/ld+json">${JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'GORAFORM Kft.',
        url: siteUrl,
        email: contactEmail,
      })}</script>`,
    );
  }
  return tags.join('\n    ');
}

function seoPlugin(): Plugin {
  let isBuild = false;
  const replaceTags = (html: string, path: string) =>
    html
      .replace(
        /<!-- SEO_START -->[\s\S]*?<!-- SEO_END -->/,
        `<!-- SEO_START -->\n    ${seoTags(path)}\n    <!-- SEO_END -->`,
      )
      .replace(
        /<html lang="[^"]*">/,
        `<html lang="${getPageMeta(path).language}">`,
      );

  return {
    name: 'goraform-seo',
    configResolved(config) {
      isBuild = config.command === 'build';
    },
    transformIndexHtml(html, context) {
      const path = context.path === '/index.html' ? '/' : context.path;
      return replaceTags(html, path);
    },
    async closeBundle() {
      if (!isBuild) return;
      const output = resolve('dist');
      const html = await readFile(resolve(output, 'index.html'), 'utf8');
      for (const path of Object.keys(pageMeta)) {
        if (path === '/') continue;
        const directory = resolve(output, path.slice(1));
        await mkdir(directory, { recursive: true });
        await writeFile(
          resolve(directory, 'index.html'),
          replaceTags(html, path),
        );
      }
      await writeFile(resolve(output, '404.html'), replaceTags(html, '/404'));
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seoPlugin()],
  server: {
    proxy: {
      '/api': 'http://localhost:3001',
    },
  },
});
