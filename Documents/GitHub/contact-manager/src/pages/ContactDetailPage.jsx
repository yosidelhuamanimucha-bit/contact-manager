import { Link, useNavigate, useParams } from 'react-router-dom';
import Badge from '@/components/Badge';
import { useContacts } from '@/context/ContactsContext';

export default function ContactDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { contactsWithFavorites, isLoading, error, selectContact } = useContacts();

  const index = contactsWithFavorites.findIndex((contact) => String(contact.id) === String(id));
  const contact = index >= 0 ? contactsWithFavorites[index] : null;
  const previousContact = index > 0 ? contactsWithFavorites[index - 1] : null;
  const nextContact = index >= 0 && index < contactsWithFavorites.length - 1 ? contactsWithFavorites[index + 1] : null;

  if (isLoading && !contact) {
    return <section className="panel centered"><p className="large-icon">⏳</p><h2>Cargando contacto...</h2></section>;
  }

  if (!contact) {
    return (
      <section className="panel empty-state">
        <span>🔎</span>
        <h2>Contacto no encontrado</h2>
        {error && <p>{error}</p>}
        <Link className="button button-primary" to="/">← Volver al inicio</Link>
      </section>
    );
  }

  function openContact(target) {
    if (!target) return;
    selectContact(target.id);
    navigate(`/contact/${target.id}`);
  }

  return (
    <section className="panel detail-panel">
      <Link className="back-link" to="/">← Volver a mis contactos</Link>
      <div className="detail-avatar">{contact.fullname?.trim()?.charAt(0)?.toLocaleUpperCase('es') || 'C'}</div>
      <p className="eyebrow">DETALLE DEL CONTACTO</p>
      <h2>{contact.fullname}</h2>
      <Badge text={contact.type || 'Sin categoría'} color="var(--color-secondary)" />
      <div className="detail-information">
        <div><span>Teléfono</span><strong>📞 {contact.phonenumber || 'No registrado'}</strong></div>
        <div><span>Correo electrónico</span><strong>✉️ {contact.email || 'No registrado'}</strong></div>
        <div><span>Favorito</span><strong>{contact.isFavorite ? '⭐ Sí' : '☆ No'}</strong></div>
        <div><span>Identificador</span><strong>{contact.id}</strong></div>
      </div>
      <div className="detail-navigation">
        <button className="button button-outline" type="button" disabled={!previousContact} onClick={() => openContact(previousContact)}>← Anterior</button>
        <button className="button button-primary" type="button" disabled={!nextContact} onClick={() => openContact(nextContact)}>Siguiente →</button>
      </div>
    </section>
  );
}
