export interface PageMeta {
  title: string;
  description: string;
  canonical?: string;
  robots?: string;
}

export const siteUrl = 'https://goraform.hu';

export const pageMeta: Record<string, PageMeta> = {
  '/': {
    title: 'Goraform – Csúszózsalu technológia magasépítéshez',
    description:
      'A Goraform moduláris acél csúszózsalu-rendszerei mérnöki megoldást kínálnak magasbetonszerkezetek gyors és hatékony kivitelezéséhez.',
    canonical: `${siteUrl}/`,
  },
  '/gyartas': {
    title: 'Gyártás és csúszózsalu-rendszerek – Goraform',
    description:
      'Ismerje meg a Goraform moduláris acél csúszózsalu-egységeit, konfigurációit és mérnöki megoldásait.',
    canonical: `${siteUrl}/gyartas`,
  },
  '/referenciak': {
    title: 'Referenciák és partnerek – Goraform',
    description:
      'A Goraform referenciái és iparági együttműködései a csúszózsalu-technológia és a magasépítés területén.',
    canonical: `${siteUrl}/referenciak`,
  },
  '/adatkezeles': {
    title: 'Adatkezelési tájékoztató – Goraform',
    description: 'A Goraform weboldal adatkezelési tájékoztatója.',
    canonical: `${siteUrl}/adatkezeles`,
    robots: 'noindex, follow',
  },
};

const notFoundMeta: PageMeta = {
  title: 'Az oldal nem található – Goraform',
  description: 'A keresett oldal nem található.',
  robots: 'noindex, follow',
};

export function getPageMeta(pathname: string): PageMeta {
  const path = pathname.replace(/\/+$/, '') || '/';
  return pageMeta[path] ?? notFoundMeta;
}
