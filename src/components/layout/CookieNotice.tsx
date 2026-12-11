import { useEffect, useState } from 'react';
import {
  analyticsId,
  disableAnalytics,
  enableAnalytics,
} from '../../lib/analytics';
import { getLanguage } from '../../lib/language';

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
  const isEnglish = getLanguage(window.location.pathname) === 'en';
  const isVietnamese = getLanguage(window.location.pathname) === 'vi';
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
      <h2 id="cookie-notice-title">
        {isVietnamese
          ? 'Cài đặt quyền riêng tư và cookie'
          : isEnglish
            ? 'Privacy and cookie settings'
            : 'Adatvédelmi és süti (cookie) beállítások'}
      </h2>
      <p>
        {isVietnamese
          ? 'Cookie Google Analytics không thiết yếu và chỉ hoạt động khi bạn đồng ý. Trong lần truy cập đầu tiên, “Từ chối tất cả” sẽ tắt chúng chỉ bằng một lần nhấp; bạn có thể thay đổi lựa chọn ở chân trang hoặc xóa cookie trong trình duyệt.'
          : isEnglish
            ? 'Google Analytics cookies are non-essential and used only with consent. On your first visit, “Reject all” disables them in one click; change your choice in the footer or clear cookies in your browser.'
            : 'A Google Analytics-sütik nem alapvetők, csak hozzájárulással működnek. Első látogatáskor a „Mindent elutasít” gombbal egy kattintással elutasíthatja őket; választását a láblécben módosíthatja, a sütiket a böngészőjében törölheti.'}
        {'\u00a0'}
        <a
          href={
            isVietnamese
              ? '/vi/bao-mat'
              : isEnglish
                ? '/en/privacy'
                : '/adatkezeles'
          }
        >
          {isVietnamese ? 'Chi tiết' : isEnglish ? 'Details' : 'Részletek'}
        </a>
      </p>
      {storageError ? (
        <p className="cookie-notice__error" role="alert">
          {isVietnamese
            ? 'Không thể lưu cài đặt của bạn.'
            : isEnglish
              ? 'Your settings could not be saved.'
              : 'A beállítást nem sikerült menteni.'}
        </p>
      ) : null}
      <div className="cookie-notice__actions">
        <button
          className="cookie-notice__button"
          type="button"
          onClick={() => choose(true)}
        >
          {isVietnamese
            ? 'Chấp nhận tất cả'
            : isEnglish
              ? 'Accept all'
              : 'Mindent elfogad'}
        </button>
        <button
          className="cookie-notice__button"
          type="button"
          onClick={() => choose(false)}
        >
          {isVietnamese
            ? 'Từ chối tất cả'
            : isEnglish
              ? 'Reject all'
              : 'Mindent elutasít'}
        </button>
      </div>
    </aside>
  );
}

export default CookieNotice;
