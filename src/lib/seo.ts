import type { Language } from '../types/language';

export interface PageMeta {
  title: string;
  description: string;
  language: Language;
  canonical?: string;
  robots?: string;
}

export const siteUrl = 'https://goraform.com';

export const pageMeta: Record<string, PageMeta> = {
  '/': {
    title: 'Goraform – Újgenerációs magasépítési technológia',
    description:
      'A Goraform moduláris acél csúszózsalu-rendszerei mérnöki megoldást kínálnak magasbetonszerkezetek gyors és hatékony kivitelezéséhez.',
    language: 'hu',
    canonical: `${siteUrl}/`,
  },
  '/gyartas': {
    title: 'Gyártás és csúszózsalu-rendszerek – Goraform',
    description:
      'Ismerje meg a Goraform moduláris acél csúszózsalu-egységeit, konfigurációit és mérnöki megoldásait.',
    language: 'hu',
    canonical: `${siteUrl}/gyartas`,
  },
  '/adatkezeles': {
    title: 'Adatkezelési tájékoztató – Goraform',
    description: 'A Goraform weboldal adatkezelési tájékoztatója.',
    language: 'hu',
    canonical: `${siteUrl}/adatkezeles`,
    robots: 'noindex, follow',
  },
  '/en': {
    title: 'Goraform – Next-Generation Building Technology',
    description:
      "Goraform's modular steel slipform systems help build high-rise concrete structures efficiently.",
    language: 'en',
    canonical: `${siteUrl}/en`,
  },
  '/en/manufacturing': {
    title: 'Manufacturing & Slipform Systems – Goraform',
    description:
      'Discover Goraform modular steel slipform units, configurations and engineering solutions.',
    language: 'en',
    canonical: `${siteUrl}/en/manufacturing`,
  },
  '/en/privacy': {
    title: 'Privacy Policy – Goraform',
    description: 'Goraform website privacy policy.',
    language: 'en',
    canonical: `${siteUrl}/en/privacy`,
    robots: 'noindex, follow',
  },
  '/vi': {
    title: 'Goraform – Công nghệ xây dựng thế hệ mới',
    description:
      'Hệ thống ván khuôn trượt thép mô-đun của Goraform giúp thi công kết cấu bê tông cao tầng hiệu quả.',
    language: 'vi',
    canonical: `${siteUrl}/vi`,
  },
  '/vi/san-xuat': {
    title: 'Sản xuất và hệ thống ván khuôn trượt – Goraform',
    description:
      'Khám phá các mô-đun ván khuôn trượt thép, cấu hình và giải pháp kỹ thuật của Goraform.',
    language: 'vi',
    canonical: `${siteUrl}/vi/san-xuat`,
  },
  '/vi/bao-mat': {
    title: 'Thông báo bảo vệ dữ liệu – Goraform',
    description: 'Thông báo bảo vệ dữ liệu của trang web Goraform.',
    language: 'vi',
    canonical: `${siteUrl}/vi/bao-mat`,
    robots: 'noindex, follow',
  },
};

const notFoundMeta: PageMeta = {
  title: 'Az oldal nem található – Goraform',
  description: 'A keresett oldal nem található.',
  language: 'hu',
  robots: 'noindex, follow',
};

export function getPageMeta(pathname: string): PageMeta {
  const path = pathname.replace(/\/+$/, '') || '/';
  return (
    pageMeta[path] ??
    (path.startsWith('/vi/')
      ? {
          ...notFoundMeta,
          title: 'Không tìm thấy trang – Goraform',
          description: 'Không tìm thấy trang bạn đang tìm kiếm.',
          language: 'vi',
        }
      : path.startsWith('/en/')
        ? {
            ...notFoundMeta,
            title: 'Page not found – Goraform',
            description: 'The page you are looking for could not be found.',
            language: 'en',
          }
        : notFoundMeta)
  );
}
