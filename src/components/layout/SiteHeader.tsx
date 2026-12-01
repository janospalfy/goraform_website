import { Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { assets } from '../../lib/assets';
import { navigationItems } from '../../lib/site';

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(() => window.scrollY > 0);
  const [activeSection, setActiveSection] = useState('');
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  const isLanding = path === '/';
  const isDark = isLanding || path === '/gyartas' || path === '/referenciak';

  useEffect(() => {
    const sectionIds = [
      ...navigationItems
        .filter((item) => item.href.startsWith('/#'))
        .map((item) => item.href.slice(2)),
      'kapcsolat',
    ];
    const sections = isLanding
      ? sectionIds
          .map((id) => document.getElementById(id))
          .filter((section) => section !== null)
      : [];

    function handleScroll() {
      setScrolled(window.scrollY > 0);
      if (!isLanding) return;

      const activationLine = parseFloat(
        getComputedStyle(document.documentElement).scrollPaddingTop,
      );
      let currentSection = '';
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= activationLine + 1) {
          currentSection = section.id;
        }
      }
      if (
        window.scrollY > 0 &&
        Math.ceil(window.scrollY + window.innerHeight) >=
          document.documentElement.scrollHeight
      ) {
        currentSection = sections.at(-1)?.id ?? '';
      }
      setActiveSection(currentSection);
    }

    const initialFrame = requestAnimationFrame(handleScroll);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    window.addEventListener('load', handleScroll);
    return () => {
      cancelAnimationFrame(initialFrame);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      window.removeEventListener('load', handleScroll);
    };
  }, [isLanding]);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuToggleRef.current?.focus();
      }
    }

    const desktopQuery = window.matchMedia('(min-width: 1320px)');
    function handleDesktopChange(event: MediaQueryListEvent) {
      if (event.matches) setMenuOpen(false);
    }

    window.addEventListener('keydown', handleKeyDown);
    desktopQuery.addEventListener('change', handleDesktopChange);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      desktopQuery.removeEventListener('change', handleDesktopChange);
    };
  }, [menuOpen]);

  return (
    <>
      <div
        className={`site-header-spacer${isDark ? ' site-header-spacer--dark' : ''}`}
        aria-hidden="true"
      />
      <header
        className={`site-header${isDark ? ' site-header--dark' : ''}${scrolled ? ' is-scrolled' : ''}`}
      >
        <div className="site-header__inner">
          <a
            className="brand"
            href="/"
            aria-label="Goraform – főoldal"
            onClick={() => setMenuOpen(false)}
          >
            <img
              className="brand__logo"
              src={assets.goraformLogo}
              alt="GORAFORM"
              width="246"
              height="49"
            />
          </a>

          <button
            ref={menuToggleRef}
            className="site-header__menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Menü bezárása' : 'Menü megnyitása'}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {isDark ? (
              <img
                src={assets.mobileMenuIcon}
                alt=""
                width="46"
                height="13"
                aria-hidden="true"
              />
            ) : menuOpen ? (
              <X aria-hidden="true" />
            ) : (
              <Menu aria-hidden="true" />
            )}
          </button>

          <div
            className={`site-header__navigation${menuOpen ? ' is-open' : ''}`}
          >
            <nav id="primary-navigation" aria-label="Fő navigáció">
              {navigationItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={
                    item.href === path
                      ? 'page'
                      : item.href === `/#${activeSection}`
                        ? 'location'
                        : undefined
                  }
                >
                  {item.label}
                </a>
              ))}
              <a
                className="button button--outline site-header__contact"
                href={isLanding ? '#kapcsolat' : '/#kapcsolat'}
                onClick={() => setMenuOpen(false)}
                aria-current={
                  activeSection === 'kapcsolat' ? 'location' : undefined
                }
              >
                <span className="button__symbol" aria-hidden="true">
                  <img src={assets.mobileContactSymbol} alt="" />
                </span>
                kapcsolat
              </a>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}

export default SiteHeader;
