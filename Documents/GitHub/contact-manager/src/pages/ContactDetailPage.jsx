import { Link, useNavigate, useParams } from 'react-router-dom';
import Badge from '@/components/Badge';

const roleColors = {
  Amigo: 'var(--secondary)',
  Trabajo: 'var(--primary)',
  Familia: 'var(--accent)',
  Nuevo: '#64748b',
};

export default function ContactDetailPage({ contacts, onSelectContact }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const contact = contacts.find((item) => String(item.id) === id);
  const currentIndex = contacts.findIndex((item) => String(item.id) === id);
  const previousContact = currentIndex > 0 ? contacts[currentIndex - 1] : null;
  const nextContact = currentIndex >= 0 && currentIndex < contacts.length - 1
    ? contacts[currentIndex + 1]
    : null;

  if (!contact) {
    return (
      <section className="content-panel">
        <h2>Contacto no encontrado</h2>
        <p>El contacto solicitado no existe o fue eliminado.</p>
        <Link className="button button-primary inline-button" to="/">← Volver al inicio</Link>
      </section>
    );
  }

  function goToContact(targetContact) {
    if (!targetContact) return;
    onSelectContact(targetContact.id);
    navigate(`/contact/${targetContact.id}`);
  }

  return (
    <section className="content-panel detail-panel">
      <Link className="back-link" to="/">← Volver a contactos</Link>
      <div className="detail-title-row">
        <div>
          <h2>{contact.name}</h2>
          <Badge text={contact.role || 'Sin categoría'} color={roleColors[contact.role] || 'var(--secondary)'} />
        </div>
        <span className="detail-favorite" title={contact.isFavorite ? 'Favorito' : 'No favorito'}>
          {contact.isFavorite ? '⭐ Favorito' : '☆ No favorito'}
        </span>
      </div>
      <div className="detail-info">
        <p><strong>Teléfono:</strong> {contact.phone}</p>
        <p><strong>Correo:</strong> {contact.email || 'Sin correo registrado'}</p>
        <p><strong>ID:</strong> {contact.id}</p>
      </div>
      <div className="detail-navigation">
        <button
          className="button button-secondary"
          type="button"
          disabled={!previousContact}
          onClick={() => goToContact(previousContact)}
        >
          ← Anterior
        </button>
        <button
          className="button button-primary"
          type="button"
          disabled={!nextContact}
          onClick={() => goToContact(nextContact)}
        >
          Siguiente →
        </button>
      </div>
    </section>
  );
}
