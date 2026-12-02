import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CookieNotice from './components/layout/CookieNotice';
import SiteFooter from './components/layout/SiteFooter';
import SiteHeader from './components/layout/SiteHeader';
import LandingPage from './pages/LandingPage';
import NotFoundPage from './pages/NotFoundPage';
import PrivacyPage from './pages/PrivacyPage';
import Subpage from './pages/Subpage';
import { usePageMeta } from './hooks/usePageMeta';
import useScrollReveal from './hooks/useScrollReveal';
import { getPageMeta } from './lib/seo';

function App() {
  useScrollReveal();
  const [isLoading, setIsLoading] = useState(true);
  const [isLoaderFontReady, setIsLoaderFontReady] = useState(false);
  const [cookieSettingsRequest, setCookieSettingsRequest] = useState(0);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
    let lenis: Lenis | undefined;

    const updateMotion = () => {
      if (motion.matches && !lenis) {
        lenis = new Lenis({
          autoRaf: true,
          anchors: true,
          allowNestedScroll: true,
          stopInertiaOnNavigate: true,
        });
        lenis.on('scroll', ScrollTrigger.update);
        if (document.body.style.overflow === 'hidden') lenis.stop();
      } else if (!motion.matches && lenis) {
        lenis.destroy();
        lenis = undefined;
      }
    };

    updateMotion();
    motion.addEventListener('change', updateMotion);
    return () => {
      motion.removeEventListener('change', updateMotion);
      lenis?.destroy();
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    let finishing = false;
    let hideTimer: number | undefined;
    let onLoad: (() => void) | undefined;

    const finishLoading = () => {
      if (cancelled || finishing) return;
      finishing = true;
      window.clearTimeout(timeout);
      const delay = window.matchMedia('(prefers-reduced-motion: reduce)')
        .matches
        ? 0
        : 400;
      hideTimer = window.setTimeout(() => setIsLoading(false), delay);
    };

    const pageReady = new Promise<void>((resolve) => {
      if (document.readyState === 'complete') resolve();
      else {
        onLoad = resolve;
        window.addEventListener('load', onLoad, { once: true });
      }
    });

    const loadFont = async (font: string, text: string) => {
      try {
        const fonts = await document.fonts.load(font, text);
        if (fonts.length === 0) throw new Error(`Font not found: ${font}`);
      } catch (error) {
        if (!cancelled) {
          console.error(`The font could not be loaded: ${font}`, error);
        }
      }
    };

    const headingFontReady = loadFont(
      '400 18px Mattone',
      'GORAFORM Újgenerációs magasépítési technológia',
    ).then(() => {
      if (!cancelled) setIsLoaderFontReady(true);
    });
    const bodyFontReady = loadFont(
      '500 16px "Open Sauce Sans"',
      'Innovatív csúszózsalu technológia',
    );

    const timeout = window.setTimeout(() => {
      console.error(
        'Page loading timed out; displaying the available content.',
      );
      if (!cancelled) setIsLoaderFontReady(true);
      finishLoading();
    }, 8000);
    void Promise.all([pageReady, headingFontReady, bodyFontReady]).then(
      finishLoading,
    );

    return () => {
      cancelled = true;
      if (onLoad) window.removeEventListener('load', onLoad);
      if (hideTimer !== undefined) window.clearTimeout(hideTimer);
      window.clearTimeout(timeout);
    };
  }, []);

  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  const isLanding = path === '/';
  const isManufacturing = path === '/gyartas';
  const isReferences = path === '/referenciak';
  const isPrivacy = path === '/adatkezeles';

  useEffect(() => {
    if (!window.location.hash) return;

    let cancelled = false;
    let frame = 0;
    const targetId = window.location.hash.slice(1);
    const scrollToTarget = () => {
      if (!cancelled) {
        const target = document.getElementById(targetId);
        if (!target) return;

        const lenis = Lenis.get(document.documentElement);
        if (lenis) {
          lenis.reset();
          lenis.scrollTo(target, { immediate: true });
        } else {
          target.scrollIntoView({ behavior: 'instant' });
        }
      }
    };
    const scheduleScroll = () => {
      frame = requestAnimationFrame(scrollToTarget);
    };

    void document.fonts.ready.then(() => {
      if (cancelled) return;
      if (document.readyState === 'complete') {
        scheduleScroll();
      } else {
        window.addEventListener('load', scheduleScroll, { once: true });
      }
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      window.removeEventListener('load', scheduleScroll);
    };
  }, []);

  const page = isLanding ? (
    <LandingPage />
  ) : isManufacturing ? (
    <Subpage kind="manufacturing" />
  ) : isReferences ? (
    <Subpage kind="references" />
  ) : isPrivacy ? (
    <PrivacyPage />
  ) : (
    <NotFoundPage />
  );

  usePageMeta(getPageMeta(path));

  return (
    <div
      aria-busy={isLoading}
      className={
        isLanding
          ? `landing-shell${isLoading ? '' : ' is-ready'}`
          : isManufacturing || isReferences
            ? 'subpage-shell'
            : 'site-shell'
      }
    >
      <SiteHeader />
      {page}
      <SiteFooter
        onCookieSettings={() => setCookieSettingsRequest((count) => count + 1)}
      />
      <CookieNotice
        key={cookieSettingsRequest}
        forceOpen={cookieSettingsRequest > 0}
      />
      <div
        aria-hidden={!isLoading}
        aria-label="Az oldal betöltése"
        className={`page-loader${isLoading ? '' : ' page-loader--hidden'}`}
        role="status"
      >
        <span className="page-loader__symbol" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <span
          className="page-loader__wordmark"
          style={{ visibility: isLoaderFontReady ? 'visible' : 'hidden' }}
        >
          GORAFORM
        </span>
      </div>
    </div>
  );
}

export default App;
