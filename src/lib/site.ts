import type { Language } from '../types/language';

export const contactEmail = 'info@goraform.com';
export const contactPhone = {
  label: '+36 70 306 3367',
  href: 'tel:+36703063367',
} as const;
export const contactAddress = {
  hu: ['2600 Vác, Hattyú utca 47.', 'B. ép. 1. em. 2. ajtó'],
  en: ['2600 Vác, Hattyú utca 47', 'Building B, 1st floor, Door 2'],
  vi: ['2600 Vác, Hattyú utca 47', 'Tòa B, tầng 1, cửa 2'],
} as const;

export function getNavigationItems(language: Language) {
  if (language === 'vi')
    return [
      { label: 'Công nghệ', href: '/vi#technologia' },
      { label: 'Sản xuất', href: '/vi/san-xuat' },
      { label: 'Về chúng tôi', href: '/vi#rolunk' },
      { label: 'Đối tác', href: '/vi#partnereink' },
    ];
  const root = language === 'en' ? '/en' : '';
  return language === 'en'
    ? [
        { label: 'Technology', href: `${root}#technologia` },
        { label: 'Manufacturing', href: '/en/manufacturing' },
        { label: 'About us', href: `${root}#rolunk` },
        { label: 'Partners', href: `${root}#partnereink` },
      ]
    : [
        { label: 'Technológia', href: `${root}/#technologia` },
        { label: 'gyártás', href: '/gyartas' },
        { label: 'rólunk', href: `${root}/#rolunk` },
        { label: 'partnereink', href: `${root}/#partnereink` },
      ];
}

export const companyDetails = [
  { label: 'GORAFORM Kft.', href: undefined, icon: 'building' },
  { label: contactEmail, href: `mailto:${contactEmail}`, icon: 'mail' },
  { ...contactPhone, icon: 'phone' },
  { label: contactAddress.hu.join(' '), href: undefined, icon: 'map' },
] as const;
