import { useEffect, useMemo, useState } from 'react';
import ContactCard from '@/components/ContactCard';
import ContactSkeleton from '@/components/ContactSkeleton';
import { useContacts } from '@/context/ContactsContext';
import { contactService } from '@/services/contactService';
import {
  getSearchPreference,
  getSortPreference,
  saveSearchPreference,
  saveSortPreference,
} from '@/utils/storage';

export default function ContactList({ contacts: contactsProp, onContactSelect, onEditContact, initialQuery, onQueryChange }) {
  const {
    contactsWithFavorites: contextContacts,
    isLoading,
    isRefreshing,
    error,
    lastUpdated,
    refreshContacts,
    deleteContact,
    clearAllContacts,
    toggleFavorite,
    lastSelectedContact,
  } = useContacts();
  // También acepta contacts por props para conservar el patrón padre → hijo del Módulo 1.
  const contactsWithFavorites = contactsProp ?? contextContacts;

  const [searchQuery, setSearchQuery] = useState(() => initialQuery ?? getSearchPreference());
  const [sortOrder, setSortOrder] = useState(() => getSortPreference());
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(false);
  const [showStats, setShowStats] = useState(false);
  const [deletingContact, setDeletingContact] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState(null);
  const [isClearingAll, setIsClearingAll] = useState(false);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    if (initialQuery !== undefined) setSearchQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    saveSearchPreference(searchQuery);
    onQueryChange?.(searchQuery);
  }, [searchQuery, onQueryChange]);

  useEffect(() => {
    saveSortPreference(sortOrder);
  }, [sortOrder]);

  useEffect(() => {
    if (!autoRefresh) return undefined;
    const intervalId = window.setInterval(() => {
      refreshContacts().catch(() => {});
    }, 30000);
    return () => window.clearInterval(intervalId);
  }, [autoRefresh, refreshContacts]);

  const displayedContacts = useMemo(() => {
    const query = searchQuery.trim().toLocaleLowerCase('es');
    return contactsWithFavorites
      .filter((contact) => {
        const matchesQuery = !query || [contact.fullname, contact.phonenumber, contact.email]
          .filter(Boolean)
          .some((value) => String(value).toLocaleLowerCase('es').includes(query));
        const matchesFavorite = !showOnlyFavorites || contact.isFavorite;
        return matchesQuery && matchesFavorite;
      })
      .sort((a, b) => {
        const result = String(a.fullname).localeCompare(String(b.fullname), 'es', { sensitivity: 'base' });
        return sortOrder === 'asc' ? result : -result;
      });
  }, [contactsWithFavorites, searchQuery, showOnlyFavorites, sortOrder]);

  async function handleRefresh() {
    try {
      await refreshContacts();
    } catch {
      // El mensaje amigable ya queda disponible en el contexto.
    }
  }

  function showServiceStats() {
    setStats(contactService.getStats());
    setShowStats((current) => !current);
  }

  async function handleClearAll() {
    if (contactsWithFavorites.length === 0) return;
    const confirmed = window.confirm('¿Deseas eliminar todos los contactos de la agenda? Esta acción no se puede deshacer.');
    if (!confirmed) return;
    setIsClearingAll(true);
    setDeleteError(null);
    try {
      await clearAllContacts();
    } catch (requestError) {
      setDeleteError(requestError.message || 'No se pudieron eliminar todos los contactos.');
    } finally {
      setIsClearingAll(false);
    }
  }

  async function confirmDelete() {
    if (!deletingContact) return;
    setIsDeleting(true);
    setDeleteError(null);
    try {
      await deleteContact(deletingContact.id);
      setDeletingContact(null);
    } catch (requestError) {
      setDeleteError(requestError.message || 'No se pudo eliminar el contacto.');
    } finally {
      setIsDeleting(false);
    }
  }

  const formattedLastUpdated = lastUpdated
    ? new Intl.DateTimeFormat('es-PE', { dateStyle: 'short', timeStyle: 'short' }).format(lastUpdated)
    : 'Todavía no se ha cargado';

  return (
    <section className="panel contact-list-panel">
      <div className="section-heading list-heading">
        <div>
          <p className="eyebrow">TU AGENDA</p>
          <h2>📞 Mis contactos</h2>
          <p className="muted small-text">Los datos se cargan automáticamente desde la API.</p>
        </div>
        <div className="list-heading-actions">
          <button className="button button-outline" type="button" onClick={handleRefresh} disabled={isLoading || isRefreshing || isClearingAll}>
            {isLoading || isRefreshing ? '⏳ Cargando...' : '🔄 Actualizar'}
          </button>
          <button className="button button-danger button-small" type="button" onClick={handleClearAll} disabled={contactsWithFavorites.length === 0 || isClearingAll}>
            {isClearingAll ? '⏳ Limpiando...' : 'Limpiar todo'}
          </button>
        </div>
      </div>

      <div className="list-tools">
        <label className="search-control">
          <span className="sr-only">Buscar por nombre, teléfono o correo</span>
          <span aria-hidden="true">🔎</span>
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Buscar nombre, teléfono o correo..."
          />
        </label>
        <button className="button button-outline button-small" type="button" onClick={() => setSortOrder((current) => current === 'asc' ? 'desc' : 'asc')}>
          Orden: {sortOrder === 'asc' ? 'A–Z ↑' : 'Z–A ↓'}
        </button>
      </div>

      <div className="list-options">
        <label className="checkbox-field compact-checkbox">
          <input type="checkbox" checked={showOnlyFavorites} onChange={(event) => setShowOnlyFavorites(event.target.checked)} />
          Solo favoritos ({contactsWithFavorites.filter((contact) => contact.isFavorite).length})
        </label>
        <label className="checkbox-field compact-checkbox">
          <input type="checkbox" checked={autoRefresh} onChange={(event) => setAutoRefresh(event.target.checked)} />
          Auto-refresh (30 s)
        </label>
      </div>

      <div className="list-summary">
        <span>Mostrando <strong>{displayedContacts.length}</strong> de <strong>{contactsWithFavorites.length}</strong> contactos</span>
        <span className="muted small-text">Última carga: {formattedLastUpdated}</span>
      </div>

      <div className="service-tools">
        <span className="service-label">🌐 Service Layer activo</span>
        <button className="text-button" type="button" onClick={showServiceStats}>Estadísticas del servicio</button>
      </div>
      {showStats && stats && (
        <div className="stats-panel">
          <p><strong>Solicitudes realizadas:</strong> {stats.requestCount}</p>
          <p><strong>Última solicitud:</strong> {stats.lastRequestAt ? new Date(stats.lastRequestAt).toLocaleString('es-PE') : 'Ninguna'}</p>
          <p><strong>Endpoint:</strong> <code>{stats.apiUrl}</code></p>
        </div>
      )}

      {error && (
        <div className="alert alert-error" role="alert">
          <strong>❌ No se pudieron cargar los contactos.</strong>
          <p>{error}</p>
          <button className="button button-danger button-small" type="button" onClick={handleRefresh} disabled={isRefreshing}>Reintentar</button>
        </div>
      )}

      {deleteError && <div className="alert alert-error" role="alert">{deleteError}</div>}

      {isLoading && contactsWithFavorites.length === 0 && (
        <div className="skeleton-list">
          <ContactSkeleton /><ContactSkeleton /><ContactSkeleton />
          <p className="muted centered">⏳ Cargando contactos desde API...</p>
        </div>
      )}

      {!isLoading && !error && contactsWithFavorites.length === 0 && (
        <div className="empty-state">
          <span>📭</span>
          <h3>No hay contactos todavía.</h3>
          <p>Los contactos que agregues aparecerán aquí.</p>
        </div>
      )}

      {!isLoading && contactsWithFavorites.length > 0 && displayedContacts.length === 0 && (
        <div className="empty-state">
          <span>🔎</span>
          <h3>No encontramos resultados.</h3>
          <p>Prueba con otro nombre, teléfono o correo.</p>
          <button className="button button-outline button-small" type="button" onClick={() => { setSearchQuery(''); setShowOnlyFavorites(false); }}>Limpiar filtros</button>
        </div>
      )}

      {displayedContacts.length > 0 && (
        <div className="contacts-grid">
          {displayedContacts.map((contact) => (
            <ContactCard
              key={contact.id}
              id={contact.id}
              name={contact.fullname}
              phone={contact.phonenumber}
              email={contact.email}
              isFavorite={contact.isFavorite}
              role={contact.type}
              contactData={contact}
              onDelete={setDeletingContact}
              onToggleFavorite={toggleFavorite}
              onSelect={onContactSelect}
              onEdit={onEditContact}
              isSelected={String(lastSelectedContact?.id) === String(contact.id)}
            />
          ))}
        </div>
      )}

      {deletingContact && (
        <div className="modal-backdrop" role="presentation">
          <section className="modal-card confirm-card" role="dialog" aria-modal="true" aria-labelledby="delete-title">
            <p className="eyebrow">ACCIÓN PERMANENTE</p>
            <h2 id="delete-title">⚠️ Confirmar eliminación</h2>
            <p>¿Estás seguro de eliminar a <strong>{deletingContact.fullname}</strong>?</p>
            <p className="muted small-text">Esta acción no se puede deshacer.</p>
            <div className="modal-actions">
              <button className="button button-outline" type="button" onClick={() => setDeletingContact(null)} disabled={isDeleting}>Cancelar</button>
              <button className="button button-danger" type="button" onClick={confirmDelete} disabled={isDeleting}>
                {isDeleting ? '⏳ Eliminando...' : '🗑️ Eliminar'}
              </button>
            </div>
          </section>
        </div>
      )}
    </section>
  );
}
