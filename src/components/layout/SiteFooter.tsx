import { assets } from '../../lib/assets';

function SiteFooter({ onCookieSettings }: { onCookieSettings: () => void }) {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <a
          className="site-footer__brand"
          href="/"
          aria-label="Goraform – főoldal"
        >
          <img
            className="site-footer__logo"
            src={assets.goraformLogo}
            alt="GORAFORM"
            width="683"
            height="139"
          />
        </a>
        <div className="site-footer__info">
          <a className="site-footer__privacy" href="/adatkezeles">
            Adatkezelési tájékoztató
          </a>
          <button
            className="site-footer__privacy"
            type="button"
            onClick={onCookieSettings}
          >
            Süti beállítások
          </button>
          <p>
            Copyright © <span>GORAFORM</span>&nbsp;{new Date().getFullYear()}
            <br />
            minden jog fenntartva.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default SiteFooter;
