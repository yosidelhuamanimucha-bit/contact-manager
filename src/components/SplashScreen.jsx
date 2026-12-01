export default function SplashScreen({ isLoading, error, onRetry }) {
  if (!isLoading && !error) return null;

  return (
    <main className="splash-screen" role="status" aria-live="polite">
      <div className="splash-card">
        <div className="splash-icon">📇</div>
        <p className="eyebrow">CODE 301</p>
        <h1>Contact Manager</h1>
        {error ? (
          <>
            <p className="error-text">❌ {error}</p>
            <p className="muted">Verifica tu conexión e intenta nuevamente.</p>
            {onRetry && <button className="button button-primary" onClick={onRetry}>Reintentar</button>}
          </>
        ) : (
          <>
            <h2>Iniciando Contact Manager...</h2>
            <div className="loading-track"><span /></div>
            <p className="muted">Preparando tu agenda de contactos</p>
          </>
        )}
      </div>
    </main>
  );
}
