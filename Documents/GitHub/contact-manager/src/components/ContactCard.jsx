import { Link, useNavigate } from 'react-router-dom';
import Badge from '@/components/Badge';

const roleColors = {
  Amigo: 'var(--secondary)',
  Trabajo: 'var(--primary)',
  Familia: 'var(--accent)',
  Nuevo: '#64748b',
};

export default function ContactCard({
  id,
  name,
  phone,
  email = 'Sin correo registrado',
  isFavorite = false,
  role = 'Sin categoría',
  onDeleteContact,
  onToggleFavorite,
  onSelectContact,
  isSelected = false,
}) {
  const navigate = useNavigate();

  const cardStyle = {
    border: isFavorite ? '2px solid var(--accent)' : '1px solid #d8dee8',
    borderRadius: '10px',
    padding: '16px',
    marginBottom: '12px',
    backgroundColor: isFavorite ? '#fffbea' : '#ffffff',
    boxShadow: isSelected ? '0 0 0 3px rgba(74, 144, 226, 0.18)' : 'none',
  };

  function handleOpenWithNavigate() {
    onSelectContact?.(id);
    navigate(`/contact/${id}`);
  }

  function handleNameClick() {
    onSelectContact?.(id);
  }

  return (
    <article style={cardStyle} className="contact-card">
      <div className="contact-card-heading">
        <div>
          <h3 className="contact-name">
            <Link to={`/contact/${id}`} onClick={handleNameClick}>
              {name}
            </Link>
            <span className="favorite-star" aria-label={isFavorite ? 'Favorito' : 'No favorito'}>
              {isFavorite ? '⭐' : '☆'}
            </span>
          </h3>
          <Badge text={role} color={roleColors[role] || 'var(--secondary)'} />
        </div>
        {isSelected && <span className="selected-label">Destacado</span>}
      </div>

      <p className="contact-detail">📞 {phone}</p>
      <p className="contact-detail">✉️ {email}</p>

      <div className="contact-actions">
        <button
          className="button button-primary button-small"
          type="button"
          onClick={handleOpenWithNavigate}
        >
          Ver detalle
        </button>
        <button
          className="button button-secondary button-small"
          type="button"
          onClick={() => onToggleFavorite?.(id)}
        >
          {isFavorite ? 'Quitar favorito' : 'Marcar favorito'}
        </button>
        <button
          className="button button-danger button-small"
          type="button"
          onClick={() => onDeleteContact?.(id)}
        >
          Eliminar
        </button>
      </div>
    </article>
  );
}
