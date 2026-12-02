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
    let cancelled = false;

    void document.fonts.load('18px Mattone', 'GORAFORM').then(
      (fonts) => {
        if (fonts.length === 0) {
          console.error('The loader font could not be found.');
        } else if (!cancelled) {
          setIsLoaderFontReady(true);
        }
      },
      (error: unknown) => {
        console.error('The loader font could not be loaded.', error);
      },
    );

    return () => {
      cancelled = true;
    };
  }, []);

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
    let hideTimer: number | undefined;
    const hideLoader = () => {
      const delay = window.matchMedia('(prefers-reduced-motion: reduce)')
        .matches
        ? 0
        : 400;
      hideTimer = window.setTimeout(() => setIsLoading(false), delay);
    };

    if (document.readyState === 'complete') {
      hideLoader();
    } else {
      window.addEventListener('load', hideLoader, { once: true });
    }

    return () => {
      window.removeEventListener('load', hideLoader);
      if (hideTimer !== undefined) window.clearTimeout(hideTimer);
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
          ? 'landing-shell'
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
