import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function NotFoundPage() {
  const [seconds, setSeconds] = useState(5);
  const navigate = useNavigate();

  useEffect(() => {
    if (seconds === 0) {
      navigate('/', { replace: true });
      return undefined;
    }

    const timerId = window.setTimeout(() => {
      setSeconds((currentSeconds) => currentSeconds - 1);
    }, 1000);

    return () => window.clearTimeout(timerId);
  }, [seconds, navigate]);

  return (
    <section className="not-found content-panel">
      <p className="error-code">404</p>
      <h2>Página no encontrada</h2>
      <p>La dirección que buscas no existe.</p>
      <p className="redirect-message">Redirigiendo al inicio en {seconds}...</p>
      <Link className="button button-primary inline-button" to="/">Volver ahora</Link>
    </section>
  );
}
