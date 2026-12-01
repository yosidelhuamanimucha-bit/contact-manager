import { Link, useLocation, useParams } from 'react-router-dom';
import { useContacts } from '@/context/ContactsContext';

export default function Breadcrumbs() {
  const location = useLocation();
  const { id } = useParams();
  const { contactsWithFavorites } = useContacts();
  const segments = location.pathname.split('/').filter(Boolean);

  if (segments.length === 0) return null;

  const items = [{ label: 'Inicio', to: '/' }];
  if (segments[0] === 'about') items.push({ label: 'Acerca de' });
  else if (segments[0] === 'search') items.push({ label: 'Búsqueda' });
  else if (segments[0] === 'contact') {
    const contact = contactsWithFavorites.find((item) => String(item.id) === String(id ?? segments[1]));
    items.push({ label: 'Contacto', to: '/' });
    items.push({ label: contact?.fullname ?? `Detalle ${id ?? segments[1]}` });
  } else items.push({ label: 'Página no encontrada' });

  return (
    <nav className="breadcrumbs" aria-label="Migas de pan">
      {items.map((item, index) => (
        <span className="breadcrumb-item" key={`${item.label}-${index}`}>
          {index > 0 && <span className="breadcrumb-separator">/</span>}
          {item.to && index !== items.length - 1 ? <Link to={item.to}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
        </span>
      ))}
    </nav>
  );
}
