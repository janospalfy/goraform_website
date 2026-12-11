import { assets } from '../../lib/assets';
import { getLanguage } from '../../lib/language';

function SiteFooter({ onCookieSettings }: { onCookieSettings: () => void }) {
  const isEnglish = getLanguage(window.location.pathname) === 'en';
  const isVietnamese = getLanguage(window.location.pathname) === 'vi';
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <a
          className="site-footer__brand"
          href={isVietnamese ? '/vi' : isEnglish ? '/en' : '/'}
          aria-label={
            isVietnamese
              ? 'Goraform – trang chủ'
              : isEnglish
                ? 'Goraform – home'
                : 'Goraform – főoldal'
          }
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
          <a
            className="site-footer__privacy"
            href={
              isVietnamese
                ? '/vi/bao-mat'
                : isEnglish
                  ? '/en/privacy'
                  : '/adatkezeles'
            }
          >
            {isVietnamese
              ? 'Thông báo bảo vệ dữ liệu'
              : isEnglish
                ? 'Privacy policy'
                : 'Adatkezelési tájékoztató'}
          </a>
          <button
            className="site-footer__privacy"
            type="button"
            onClick={onCookieSettings}
          >
            {isVietnamese
              ? 'Cài đặt cookie'
              : isEnglish
                ? 'Cookie settings'
                : 'Süti beállítások'}
          </button>
          <p>
            Copyright © <span>GORAFORM</span>&nbsp;{new Date().getFullYear()}
            <br />
            {isVietnamese
              ? 'Bảo lưu mọi quyền.'
              : isEnglish
                ? 'All rights reserved.'
                : 'minden jog fenntartva.'}
          </p>
        </div>
      </div>
    </footer>
  );
}

export default SiteFooter;
