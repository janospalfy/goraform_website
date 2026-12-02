import { useEffect, useState } from 'react';
import {
  analyticsId,
  disableAnalytics,
  enableAnalytics,
} from '../../lib/analytics';

const storageKey = 'goraform-analytics-consent';
const consentLifetime = 180 * 24 * 60 * 60 * 1000;

interface Consent {
  analytics: boolean;
  timestamp: number;
  measurementId: string;
  version: 1;
}

interface CookieNoticeProps {
  forceOpen: boolean;
}

function parseConsent(stored: string | null): Consent | null {
  if (!stored) return null;
  try {
    const value: unknown = JSON.parse(stored);
    if (
      typeof value !== 'object' ||
      value === null ||
      !('version' in value) ||
      value.version !== 1 ||
      !('analytics' in value) ||
      typeof value.analytics !== 'boolean' ||
      !('measurementId' in value) ||
      value.measurementId !== analyticsId ||
      !('timestamp' in value) ||
      typeof value.timestamp !== 'number'
    ) {
      return null;
    }
    const age = Date.now() - value.timestamp;
    if (!Number.isFinite(age) || age < 0 || age >= consentLifetime) return null;
    return {
      analytics: value.analytics,
      timestamp: value.timestamp,
      measurementId: analyticsId,
      version: 1,
    };
  } catch (error) {
    console.error('A mentett sütibeállítás érvénytelen.', error);
    return null;
  }
}

function readConsent(): { consent: Consent | null; error: boolean } {
  try {
    return {
      consent: parseConsent(localStorage.getItem(storageKey)),
      error: false,
    };
  } catch (error) {
    console.error('A sütibeállítás nem olvasható.', error);
    return { consent: null, error: true };
  }
}

function CookieNotice({ forceOpen }: CookieNoticeProps) {
  const [initial] = useState(readConsent);
  const [consent, setConsent] = useState(initial.consent);
  const [open, setOpen] = useState(forceOpen || !initial.consent);
  const [storageError, setStorageError] = useState(initial.error);

  useEffect(() => {
    try {
      localStorage.removeItem('goraform-cookie-notice-dismissed-at');
      const stored = localStorage.getItem(storageKey);
      if (stored && !parseConsent(stored)) localStorage.removeItem(storageKey);
    } catch (error) {
      console.error('A korábbi sütibeállítás nem törölhető.', error);
    }
  }, []);

  useEffect(() => {
    if (!analyticsId) return;
    if (consent?.analytics) enableAnalytics(analyticsId);
    else disableAnalytics(analyticsId);
  }, [consent]);

  useEffect(() => {
    function syncConsent(event: StorageEvent) {
      if (event.key !== storageKey && event.key !== null) return;
      const next = parseConsent(event.key === null ? null : event.newValue);
      if (!next?.analytics && analyticsId) disableAnalytics(analyticsId);
      setConsent(next);
      setOpen(!next);
    }

    window.addEventListener('storage', syncConsent);
    return () => window.removeEventListener('storage', syncConsent);
  }, []);

  useEffect(() => {
    if (!consent) return;
    let timer: number;
    const expire = () => {
      const remaining = consent.timestamp + consentLifetime - Date.now();
      if (remaining > 0) {
        timer = window.setTimeout(expire, Math.min(remaining, 2147483647));
        return;
      }
      if (analyticsId) disableAnalytics(analyticsId);
      try {
        localStorage.removeItem(storageKey);
      } catch (error) {
        console.error('A lejárt sütibeállítás nem törölhető.', error);
        setStorageError(true);
      }
      setConsent(null);
      setOpen(true);
    };
    expire();
    return () => window.clearTimeout(timer);
  }, [consent]);

  function choose(analytics: boolean) {
    if (!analytics && analyticsId) disableAnalytics(analyticsId);
    const next: Consent = {
      analytics,
      timestamp: Date.now(),
      measurementId: analyticsId,
      version: 1,
    };

    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      setConsent(next);
      setStorageError(false);
      setOpen(false);
    } catch (error) {
      console.error('A sütibeállítás nem menthető.', error);
      if (analyticsId) disableAnalytics(analyticsId);
      try {
        localStorage.removeItem(storageKey);
      } catch (removeError) {
        console.error('A korábbi sütibeállítás nem törölhető.', removeError);
      }
      setConsent(null);
      setStorageError(true);
    }
  }

  if (!open) return null;

  return (
    <aside
      className="cookie-notice"
      aria-labelledby="cookie-notice-title"
      data-lenis-prevent
    >
      <h2 id="cookie-notice-title">Adatvédelmi és süti (cookie) beállítások</h2>
      <p>
        A Google Analytics sütijei a látogatottság mérésére szolgálnak.
        Használatuk önkéntes, választása a láblécben módosítható.{'\u00a0'}
        <a href="/adatkezeles">Részletek</a>
      </p>
      {storageError ? (
        <p className="cookie-notice__error" role="alert">
          A beállítást nem sikerült menteni.
        </p>
      ) : null}
      <div className="cookie-notice__actions">
        <button
          className="cookie-notice__button"
          type="button"
          onClick={() => choose(true)}
        >
          Elfogadom
        </button>
        <button
          className="cookie-notice__button"
          type="button"
          onClick={() => choose(false)}
        >
          Elutasítom
        </button>
      </div>
    </aside>
  );
}

export default CookieNotice;
