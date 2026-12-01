import { useEffect } from 'react';

interface PageMeta {
  title: string;
  description: string;
}

export function usePageMeta({ title, description }: PageMeta) {
  useEffect(() => {
    document.title = title;
    document.documentElement.lang = 'hu';

    const descriptionTag = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    );
    const ogTitleTag = document.querySelector<HTMLMetaElement>(
      'meta[property="og:title"]',
    );
    const ogDescriptionTag = document.querySelector<HTMLMetaElement>(
      'meta[property="og:description"]',
    );
    const ogUrlTag = document.querySelector<HTMLMetaElement>(
      'meta[property="og:url"]',
    );

    descriptionTag?.setAttribute('content', description);
    ogTitleTag?.setAttribute('content', title);
    ogDescriptionTag?.setAttribute('content', description);
    ogUrlTag?.setAttribute('content', window.location.href);
  }, [description, title]);
}
