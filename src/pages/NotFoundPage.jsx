import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function NotFoundPage() {
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    if (countdown <= 0) {
      navigate('/', { replace: true });
      return undefined;
    }
    const timeoutId = window.setTimeout(() => setCountdown((current) => current - 1), 1000);
    return () => window.clearTimeout(timeoutId);
  }, [countdown, navigate]);

  return (
    <section className="panel not-found-panel">
      <p className="not-found-code">404</p>
      <h2>Página no encontrada</h2>
      <p>La dirección que intentas abrir no existe en Contact Manager.</p>
      <p className="redirect-countdown">Redirigiendo al inicio en <strong>{countdown}</strong>...</p>
      <Link className="button button-primary" to="/">Volver al inicio ahora</Link>
    </section>
  );
}
