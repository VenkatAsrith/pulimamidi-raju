export function NotFound({ onGoHome }) {
  return (
    <main className="not-found" id="main-content">
      <div className="not-found__card">
        <span className="eyebrow">404 · Page Not Found</span>
        <h1 className="section-title">Page Not Found</h1>
        <p className="section-subtitle">
          The requested path does not exist on this portfolio. Return to the main leadership profile of Sri Pulimamidi Raju.
        </p>
        <div style={{ marginTop: '1.75rem' }}>
          <a
            href="/"
            className="btn btn--primary"
            onClick={(e) => {
              e.preventDefault();
              onGoHome();
            }}
          >
            Return to Home
          </a>
        </div>
      </div>
    </main>
  );
}
