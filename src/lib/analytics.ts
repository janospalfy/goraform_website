const configuredId = import.meta.env.VITE_GOOGLE_ANALYTICS_ID?.trim() ?? '';

export const analyticsId = /^G-[A-Z0-9]+$/.test(configuredId)
  ? configuredId
  : '';

if (configuredId && !analyticsId) {
  console.error('Érvénytelen Google Analytics mérési azonosító.');
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function enableAnalytics(id: string) {
  const existingScript = document.getElementById('goraform-google-analytics');
  const wasDisabled = Reflect.get(window, `ga-disable-${id}`) === true;
  if (existingScript && !wasDisabled) return;
  Reflect.set(window, `ga-disable-${id}`, false);

  if (!existingScript) {
    const dataLayer = (window.dataLayer ??= []);
    window.gtag ??= function () {
      // Google tag commands use an arguments object.
      // eslint-disable-next-line prefer-rest-params
      dataLayer.push(arguments);
    };
    window.gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
    window.gtag('js', new Date());

    const script = document.createElement('script');
    script.id = 'goraform-google-analytics';
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
    script.addEventListener('error', () => {
      console.error('A Google Analytics kódja nem tölthető be.');
    });
    document.head.appendChild(script);
  } else {
    window.gtag?.('consent', 'update', { analytics_storage: 'granted' });
  }

  window.gtag?.('config', id, {
    cookie_expires: 365 * 24 * 60 * 60,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
}

export function disableAnalytics(id: string) {
  Reflect.set(window, `ga-disable-${id}`, true);
  const cookieNames = new Set(['_ga', `_ga_${id.slice(2)}`]);
  const domains = window.location.hostname.split('.');
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.trim().split('=')[0];
    if (!cookieNames.has(name)) continue;
    document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax`;
    for (let index = 0; index < domains.length - 1; index += 1) {
      const domain = domains.slice(index).join('.');
      document.cookie = `${name}=; Max-Age=0; Path=/; Domain=${domain}; SameSite=Lax`;
    }
  }
}
