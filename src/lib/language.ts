import type { Language } from '../types/language';
import { localizedRoutes } from './localizedRoutes';

export type { Language } from '../types/language';

const preferenceKey = 'goraform-language';

export function getLanguage(pathname: string): Language {
  if (/^\/vi(?:\/|$)/.test(pathname)) return 'vi';
  return /^\/en(?:\/|$)/.test(pathname) ? 'en' : 'hu';
}

function getBrowserLanguage(): Language {
  const language = navigator.language.toLowerCase();
  return language.startsWith('hu')
    ? 'hu'
    : language.startsWith('vi')
      ? 'vi'
      : 'en';
}

export function getPreferredLanguage(): Language {
  try {
    const preference = localStorage.getItem(preferenceKey);
    if (preference === 'hu' || preference === 'en' || preference === 'vi')
      return preference;
  } catch (error) {
    console.error('The saved language preference could not be read.', error);
  }
  return getBrowserLanguage();
}

export function normalizeLandingLanguage() {
  if (window.location.pathname !== '/') return;
  const language = getPreferredLanguage();
  if (language !== 'hu')
    window.history.replaceState(
      null,
      '',
      `/${language}${window.location.hash}`,
    );
}

export function saveLanguagePreference(language: Language) {
  try {
    localStorage.setItem(preferenceKey, language);
  } catch (error) {
    console.error('The language preference could not be saved.', error);
  }
}

export function getLocalizedPath(pathname: string, language: Language): string {
  const path = pathname.replace(/\/+$/, '') || '/';
  const routes = Object.values(localizedRoutes).find((route) =>
    Object.values(route).includes(path),
  );
  return `${(routes ?? localizedRoutes['/'])[language]}${window.location.hash}`;
}
