import { getLanguage } from '../lib/language';

function NotFoundPage() {
  const isEnglish = getLanguage(window.location.pathname) === 'en';
  const isVietnamese = getLanguage(window.location.pathname) === 'vi';
  return (
    <main className="not-found">
      <div className="container">
        <p className="eyebrow">404</p>
        <h1>
          {isVietnamese
            ? 'Không tìm thấy trang'
            : isEnglish
              ? 'Page not found'
              : 'Az oldal nem található'}
        </h1>
        <a
          className="button button--primary"
          href={isVietnamese ? '/vi' : isEnglish ? '/en' : '/'}
        >
          {isVietnamese
            ? 'Về trang chủ'
            : isEnglish
              ? 'Back to homepage'
              : 'Vissza a főoldalra'}
        </a>
      </div>
    </main>
  );
}

export default NotFoundPage;
