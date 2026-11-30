import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import ContactList from '@/components/ContactList';

export default function HomePage({
  contacts,
  favoriteCount,
  lastSelectedContact,
  onAddContact,
  onDeleteContact,
  onToggleFavorite,
  onSelectContact,
  onClearAll,
}) {
  const [searchParams] = useSearchParams();
  const [searchDraft, setSearchDraft] = useState(searchParams.get('q') || '');
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const activeQuery = searchParams.get('q') || '';

  useEffect(() => {
    setSearchDraft(activeQuery);
  }, [activeQuery]);

  function handleSearchSubmit(event) {
    event.preventDefault();
    const normalizedQuery = searchDraft.trim();

    if (!normalizedQuery) {
      navigate('/');
      return;
    }

    navigate(`/search?q=${encodeURIComponent(normalizedQuery)}`);
  }

  function handleClearSearch() {
    setSearchDraft('');
    navigate('/');
  }

  // Primero filtramos; ContactList se encarga de renderizar el resultado con map().
  const visibleContacts = contacts.filter((contact) => {
    const matchesName = contact.name
      .toLocaleLowerCase()
      .includes(activeQuery.toLocaleLowerCase());
    const matchesFavorite = !favoritesOnly || contact.isFavorite;
    return matchesName && matchesFavorite;
  });

  const isSearchPage = location.pathname === '/search';

  return (
    <section>
      <div className="page-heading">
        <div>
          <h2>{isSearchPage ? 'Resultados de búsqueda' : 'Mis contactos'}</h2>
          <p className="muted-text">Tu agenda personal, organizada en un solo lugar.</p>
        </div>
        <div className="stats-panel">
          <span><strong>{contacts.length}</strong> contactos</span>
          <span><strong>{favoriteCount}</strong> favoritos</span>
        </div>
      </div>

      <form className="search-form" onSubmit={handleSearchSubmit}>
        <label className="visually-hidden" htmlFor="contact-search">Buscar contacto por nombre</label>
        <input
          id="contact-search"
          type="search"
          placeholder="Buscar por nombre..."
          value={searchDraft}
          onChange={(event) => setSearchDraft(event.target.value)}
        />
        <button className="button button-primary" type="submit">Buscar</button>
        {(activeQuery || searchDraft) && (
          <button className="button button-ghost" type="button" onClick={handleClearSearch}>
            Limpiar búsqueda
          </button>
        )}
      </form>

      <div className="toolbar">
        <label className="favorite-filter">
          <input
            type="checkbox"
            checked={favoritesOnly}
            onChange={(event) => setFavoritesOnly(event.target.checked)}
          />
          Mostrar solo favoritos
        </label>
        <div className="toolbar-actions">
          <button className="button button-primary" type="button" onClick={onAddContact}>
            + Agregar contacto
          </button>
          <button
            className="button button-danger-outline"
            type="button"
            onClick={onClearAll}
            disabled={contacts.length === 0}
          >
            Limpiar todo
          </button>
        </div>
      </div>

      {lastSelectedContact && (
        <aside className="featured-contact">
          <div>
            <strong>⭐ Último contacto seleccionado</strong>
            <p>{lastSelectedContact.name} · {lastSelectedContact.phone}</p>
          </div>
          <Link to={`/contact/${lastSelectedContact.id}`}>Ver destacado</Link>
        </aside>
      )}

      <div className="list-heading">
        <h3>Lista de contactos</h3>
        <span className="muted-text">Mostrando {visibleContacts.length} de {contacts.length}</span>
      </div>

      {isSearchPage && activeQuery && (
        <p className="muted-text search-summary">Búsqueda por nombre: “{activeQuery}”</p>
      )}

      <ContactList
        contacts={visibleContacts}
        onDeleteContact={onDeleteContact}
        onToggleFavorite={onToggleFavorite}
        onSelectContact={onSelectContact}
        selectedContactId={lastSelectedContact?.id ?? null}
        emptyMessage={
          contacts.length === 0
            ? 'Todavía no tienes contactos. Usa “Agregar contacto” para comenzar.'
            : 'No se encontraron contactos con esos filtros.'
        }
      />
    </section>
  );
}
