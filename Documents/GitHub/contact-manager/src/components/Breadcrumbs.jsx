import { Link, useLocation } from 'react-router-dom';

export default function Breadcrumbs({ contacts }) {
  const location = useLocation();
  const { pathname, search } = location;
  const detailMatch = pathname.match(/^\/contact\/([^/]+)$/);

  if (pathname === '/') {
    return (
      <nav className="breadcrumbs" aria-label="Ruta de navegación">
        <Link to="/">Inicio</Link>
      </nav>
    );
  }

  if (detailMatch) {
    const contact = contacts.find((item) => String(item.id) === detailMatch[1]);
    const currentLabel = contact ? contact.name : 'Contacto no encontrado';

    return (
      <nav className="breadcrumbs" aria-label="Ruta de navegación">
        <Link to="/">Inicio</Link>
        <span aria-hidden="true">›</span>
        <Link to="/">Contactos</Link>
        <span aria-hidden="true">›</span>
        <Link to={pathname}>{currentLabel}</Link>
      </nav>
    );
  }

  if (pathname === '/about') {
    return (
      <nav className="breadcrumbs" aria-label="Ruta de navegación">
        <Link to="/">Inicio</Link>
        <span aria-hidden="true">›</span>
        <Link to="/about">Acerca de</Link>
      </nav>
    );
  }

  if (pathname === '/search') {
    const query = new URLSearchParams(search).get('q') || '';
    return (
      <nav className="breadcrumbs" aria-label="Ruta de navegación">
        <Link to="/">Inicio</Link>
        <span aria-hidden="true">›</span>
        <Link to={`${pathname}${search}`}>Búsqueda{query ? `: ${query}` : ''}</Link>
      </nav>
    );
  }

  return (
    <nav className="breadcrumbs" aria-label="Ruta de navegación">
      <Link to="/">Inicio</Link>
      <span aria-hidden="true">›</span>
      <Link to={pathname}>Página no encontrada</Link>
    </nav>
  );
}
