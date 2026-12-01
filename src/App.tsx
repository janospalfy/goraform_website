import { useEffect } from 'react';
import SiteFooter from './components/layout/SiteFooter';
import SiteHeader from './components/layout/SiteHeader';
import LandingPage from './pages/LandingPage';
import NotFoundPage from './pages/NotFoundPage';
import Subpage from './pages/Subpage';
import { usePageMeta } from './hooks/usePageMeta';

function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  const isLanding = path === '/';
  const isManufacturing = path === '/gyartas';
  const isReferences = path === '/referenciak';

  useEffect(() => {
    if (!window.location.hash) return;

    let cancelled = false;
    const targetId = window.location.hash.slice(1);
    void document.fonts.ready.then(() => {
      if (!cancelled) {
        document
          .getElementById(targetId)
          ?.scrollIntoView({ behavior: 'instant' });
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  const page = isLanding ? (
    <LandingPage />
  ) : isManufacturing ? (
    <Subpage kind="manufacturing" />
  ) : isReferences ? (
    <Subpage kind="references" />
  ) : (
    <NotFoundPage />
  );

  usePageMeta({
    title: isLanding
      ? 'Goraform – Innovatív csúszózsalu technológia'
      : isManufacturing
        ? 'Gyártás – Goraform'
        : isReferences
          ? 'Referenciák – Goraform'
          : 'Az oldal nem található – Goraform',
    description: isLanding
      ? 'Innovatív csúszózsalu technológia a modern építőiparban. Mérnöki megoldások magasbetonszerkezetek kivitelezéséhez.'
      : 'A Goraform moduláris acél csúszózsalu-rendszerei és mérnöki megoldásai.',
  });

  return (
    <div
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
      <SiteFooter />
    </div>
  );
}

export default App;
