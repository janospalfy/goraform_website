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
            className="site-footer__symbol"
            src={assets.footerWordmark}
            alt=""
            width="129"
            height="137"
          />
          <img
            className="site-footer__wordmark"
            src={assets.footerMark}
            alt="GORAFORM"
            width="534"
            height="59"
          />
        </a>
        <p>Copyright © GORAFORM 2026 minden jog fenntartva.</p>
      </div>
    </footer>
  );
}

export default SiteFooter;
