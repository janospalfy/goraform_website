function NotFoundPage() {
  return (
    <main className="not-found">
      <div className="container">
        <p className="eyebrow">404</p>
        <h1>Az oldal nem található</h1>
        <a className="button button--primary" href="/">
          Vissza a főoldalra
        </a>
      </div>
    </main>
  );
}

export default NotFoundPage;
