import { useEffect } from 'react';
import type { PageMeta } from '../lib/seo';

export function usePageMeta({
  title,
  description,
  language,
  canonical,
  robots,
}: PageMeta) {
  useEffect(() => {
    document.title = title;
    document.documentElement.lang = language;

    const setMeta = (selector: string, value: string | undefined) => {
      const tag = document.querySelector<HTMLMetaElement>(selector);
      if (value) tag?.setAttribute('content', value);
      else tag?.remove();
    };

    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[property="og:url"]', canonical);
    setMeta(
      'meta[property="og:locale"]',
      language === 'vi' ? 'vi_VN' : language === 'en' ? 'en_US' : 'hu_HU',
    );
    setMeta('meta[name="robots"]', robots ?? 'index, follow');

    const canonicalTag = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    if (canonical) canonicalTag?.setAttribute('href', canonical);
    else canonicalTag?.remove();
  }, [canonical, description, language, robots, title]);
}
