import britishFlag from 'flag-icons/flags/4x3/gb.svg';
import hungarianFlag from 'flag-icons/flags/4x3/hu.svg';
import vietnameseFlag from 'flag-icons/flags/4x3/vn.svg';
import Lenis from 'lenis';
import { useEffect, useId, useRef, useState, type MouseEvent } from 'react';
import { assets } from '../../lib/assets';
import {
  getLanguage,
  getLocalizedPath,
  saveLanguagePreference,
  type Language,
} from '../../lib/language';
import { getNavigationItems } from '../../lib/site';

function LanguageFlag({ language }: { language: Language }) {
  return (
    <img
      className="site-header__language-flag"
      src={{ hu: hungarianFlag, en: britishFlag, vi: vietnameseFlag }[language]}
      alt=""
      width="20"
      height="15"
    />
  );
}

function LanguageSelector({
  language,
  path,
  layout,
}: {
  language: Language;
  path: string;
  layout: 'desktop' | 'mobile';
}) {
  const [languageOpen, setLanguageOpen] = useState(false);
  const languageRef = useRef<HTMLDivElement>(null);
  const languageToggleRef = useRef<HTMLButtonElement>(null);
  const optionsId = useId();
  const isEnglish = language === 'en';
  const languageNames = { hu: 'Magyar', en: 'English', vi: 'Tiếng Việt' };
  const countryCodes = { hu: 'HU', en: 'EN', vi: 'VN' };

  useEffect(() => {
    if (!languageOpen) return;

    function handlePointerDown(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !languageRef.current?.contains(event.target)
      ) {
        setLanguageOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.stopPropagation();
        setLanguageOpen(false);
        languageToggleRef.current?.focus();
      }
    }

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [languageOpen]);

  return (
    <div
      ref={languageRef}
      className={`site-header__language site-header__language--${layout}`}
    >
      <button
        ref={languageToggleRef}
        type="button"
        className="site-header__language-toggle"
        aria-label={
          language === 'vi'
            ? 'Chọn ngôn ngữ, ngôn ngữ hiện tại: Tiếng Việt'
            : isEnglish
              ? 'Choose language, current language: English'
              : 'Nyelvválasztó, jelenlegi nyelv: magyar'
        }
        aria-expanded={languageOpen}
        aria-controls={optionsId}
        onClick={() => setLanguageOpen((open) => !open)}
      >
        <LanguageFlag language={language} />
      </button>
      <div
        id={optionsId}
        className="site-header__language-options"
        hidden={!languageOpen}
      >
        {(['hu', 'en', 'vi'] as const)
          .filter((option) => option !== language)
          .map((option) => (
            <a
              key={option}
              href={getLocalizedPath(path, option)}
              lang={option}
              aria-label={languageNames[option]}
              onClick={() => saveLanguagePreference(option)}
            >
              <LanguageFlag language={option} />
              <span aria-hidden="true">{countryCodes[option]}</span>
            </a>
          ))}
      </div>
    </div>
  );
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const headerRef = useRef<HTMLElement>(null);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const pendingAnchorRef = useRef<string | null>(null);
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  const language = getLanguage(path);
  const isEnglish = language === 'en';
  const isVietnamese = language === 'vi';
  const home = language === 'hu' ? '/' : `/${language}`;
  const isLanding = path === '/' || path === '/en' || path === '/vi';
  const navigationItems = getNavigationItems(language);

  useEffect(() => {
    const sectionIds = ['technologia', 'rolunk', 'partnereink', 'kapcsolat'];
    const sections = isLanding
      ? sectionIds
          .map((id) => document.getElementById(id))
          .filter((section) => section !== null)
      : [];

    function handleScroll() {
      if (headerRef.current) {
        const headerHeight = parseFloat(
          getComputedStyle(headerRef.current).getPropertyValue(
            '--site-header-initial-height',
          ),
        );
        setScrolled(window.scrollY >= headerHeight);
      }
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
    Lenis.get(document.documentElement)?.stop();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuToggleRef.current?.focus();
      }
    }

    const desktopQuery = window.matchMedia('(min-width: 1320px)');
    function handleDesktopChange(event: MediaQueryListEvent) {
      if (event.matches) {
        setMenuOpen(false);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    desktopQuery.addEventListener('change', handleDesktopChange);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      desktopQuery.removeEventListener('change', handleDesktopChange);
      Lenis.get(document.documentElement)?.start();
    };
  }, [menuOpen]);

  useEffect(() => {
    if (menuOpen || !pendingAnchorRef.current) return;

    const hash = pendingAnchorRef.current;
    pendingAnchorRef.current = null;
    const target = document.getElementById(hash.slice(1));
    if (!target) return;

    if (window.location.hash !== hash) {
      window.history.pushState(null, '', hash);
    }
    const lenis = Lenis.get(document.documentElement);
    if (lenis) {
      lenis.scrollTo(target);
    } else {
      target.scrollIntoView({ behavior: 'instant' });
    }
  }, [menuOpen]);

  function handleNavigationClick(event: MouseEvent<HTMLAnchorElement>) {
    const hash = event.currentTarget.hash;
    if (
      isLanding &&
      menuOpen &&
      hash &&
      Lenis.get(document.documentElement) &&
      event.button === 0 &&
      !event.metaKey &&
      !event.ctrlKey &&
      !event.shiftKey &&
      !event.altKey
    ) {
      event.preventDefault();
      pendingAnchorRef.current = hash;
    }
    setMenuOpen(false);
  }

  return (
    <>
      <div
        className="site-header-spacer site-header-spacer--dark"
        aria-hidden="true"
      />
      <header
        ref={headerRef}
        className={`site-header site-header--dark${scrolled ? ' is-scrolled' : ''}`}
      >
        <div className="site-header__inner">
          <a
            className="brand"
            href={home}
            aria-label={
              isVietnamese
                ? 'Goraform – trang chủ'
                : isEnglish
                  ? 'Goraform – home'
                  : 'Goraform – főoldal'
            }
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
            aria-label={
              isVietnamese
                ? menuOpen
                  ? 'Đóng menu'
                  : 'Mở menu'
                : isEnglish
                  ? menuOpen
                    ? 'Close menu'
                    : 'Open menu'
                  : menuOpen
                    ? 'Menü bezárása'
                    : 'Menü megnyitása'
            }
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <img
              src={assets.mobileMenuIcon}
              alt=""
              width="46"
              height="13"
              aria-hidden="true"
            />
          </button>

          <div
            className={`site-header__navigation${menuOpen ? ' is-open' : ''}`}
            data-lenis-prevent
          >
            <nav
              id="primary-navigation"
              aria-label={
                isVietnamese
                  ? 'Điều hướng chính'
                  : isEnglish
                    ? 'Main navigation'
                    : 'Fő navigáció'
              }
              data-language={language}
            >
              {navigationItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleNavigationClick}
                  aria-current={
                    item.href === path
                      ? 'page'
                      : item.href === `${home}#${activeSection}`
                        ? 'location'
                        : undefined
                  }
                >
                  {item.label}
                </a>
              ))}
              <a
                className="button button--outline site-header__contact"
                href={isLanding ? '#kapcsolat' : `${home}#kapcsolat`}
                onClick={handleNavigationClick}
                aria-current={
                  activeSection === 'kapcsolat' ? 'location' : undefined
                }
              >
                <span className="button__symbol" aria-hidden="true">
                  <img src={assets.mobileContactSymbol} alt="" />
                </span>
                {isVietnamese ? 'Liên hệ' : isEnglish ? 'Contact' : 'kapcsolat'}
              </a>
              <LanguageSelector
                language={language}
                path={path}
                layout="desktop"
              />
              {menuOpen && (
                <LanguageSelector
                  language={language}
                  path={path}
                  layout="mobile"
                />
              )}
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}

export default SiteHeader;
