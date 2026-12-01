import { Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { assets } from '../../lib/assets';
import { navigationItems } from '../../lib/site';

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const isLanding = window.location.pathname === '/';

  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuToggleRef.current?.focus();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`site-header${isLanding ? ' site-header--landing' : ''}`}
    >
      <div className="site-header__inner">
        <a
          className="brand"
          href="/"
          aria-label="Goraform – főoldal"
          onClick={() => setMenuOpen(false)}
        >
          <picture>
            <source media="(max-width: 800px)" srcSet={assets.mobileLogoMark} />
            <img
              className="brand__mark"
              src={assets.logoMark}
              alt=""
              width="46"
              height="49"
            />
          </picture>
          <picture>
            <source
              media="(max-width: 800px)"
              srcSet={assets.mobileLogoWordmark}
            />
            <img
              className="brand__wordmark"
              src={assets.logoWordmark}
              alt="GORAFORM"
              width="192"
              height="21"
            />
          </picture>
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
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>

        <div className={`site-header__navigation${menuOpen ? ' is-open' : ''}`}>
          <nav id="primary-navigation" aria-label="Fő navigáció">
            {navigationItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                aria-current={
                  (item.href === '/gyartas' &&
                    window.location.pathname === '/gyartas') ||
                  (item.href === '/referenciak' &&
                    window.location.pathname === '/referenciak')
                    ? 'page'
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
            >
              <span className="button__symbol" aria-hidden="true">
                <img src={assets.arrowIcon} alt="" width="17" height="15" />
              </span>
              kapcsolat
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default SiteHeader;
