import type { Language } from '../types/language';

export const localizedRoutes: Record<string, Record<Language, string>> = {
  '/': { hu: '/', en: '/en', vi: '/vi' },
  '/gyartas': { hu: '/gyartas', en: '/en/manufacturing', vi: '/vi/san-xuat' },
  '/adatkezeles': { hu: '/adatkezeles', en: '/en/privacy', vi: '/vi/bao-mat' },
};
