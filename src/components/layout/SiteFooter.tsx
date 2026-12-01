import { assets } from '../../lib/assets';

function SiteFooter() {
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
        <p>
          Copyright © <span>GORAFORM</span>&nbsp;2026
          <br />
          minden jog fenntartva.
        </p>
      </div>
    </footer>
  );
}

export default SiteFooter;
