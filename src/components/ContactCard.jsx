import { Link, useNavigate } from 'react-router-dom';
import Badge from '@/components/Badge';

const roleColors = {
  Amigo: '#159c86',
  Trabajo: '#3977d5',
  Familia: '#bd8a19',
  Otro: '#7663bb',
};

export default function ContactCard({
  id,
  name,
  phone,
  email,
  isFavorite = false,
  role = 'Sin categoría',
  contactData,
  onDelete,
  onToggleFavorite,
  onSelect,
  onEdit,
  isSelected = false,
}) {
  const navigate = useNavigate();
  const contact = contactData ?? { id, fullname: name, phonenumber: phone, email, type: role, isFavorite };
  const isContactFavorite = Boolean(isFavorite);

  function handleViewDetails() {
    onSelect?.(contact);
    navigate(`/contact/${contact.id}`);
  }

  return (
    <article className={`contact-card${isContactFavorite ? ' favorite-card' : ''}${isSelected ? ' selected-card' : ''}`}>
      <div className="contact-card-top">
        <div className="contact-identity">
          <h3>
            <Link to={`/contact/${contact.id}`} onClick={() => onSelect?.(contact)}>
              {name}
            </Link>
          </h3>
          <Badge text={role || 'Sin categoría'} color={roleColors[contact.type] || '#64748b'} />
        </div>
        <button
          className={`icon-button favorite-button${isFavorite ? ' is-favorite' : ''}`}
          type="button"
          title={isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
          aria-label={isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
          onClick={(event) => { event.stopPropagation(); onToggleFavorite?.(contact.id); }}
        >
          {isContactFavorite ? '⭐' : '☆'}
        </button>
      </div>

      <div className="contact-meta">
        <p>📞 <span>{phone || 'Sin teléfono'}</span></p>
        <p>✉️ <span>{email || 'Sin correo registrado'}</span></p>
      </div>

      <div className="contact-actions">
        <button className="button button-primary button-small" type="button" onClick={handleViewDetails}>Ver detalle</button>
        <button className="button button-outline button-small" type="button" onClick={(event) => { event.stopPropagation(); onSelect?.(contact); }}>Seleccionar</button>
        <button className="button button-outline button-small" type="button" onClick={(event) => { event.stopPropagation(); onEdit?.(contact); }}>✏️ Editar</button>
        <button className="button button-danger button-small" type="button" onClick={(event) => { event.stopPropagation(); onDelete?.(contact); }}>🗑️ Eliminar</button>
      </div>
      {isSelected && <p className="selected-note">Contacto destacado actualmente</p>}
    </article>
  );
}
