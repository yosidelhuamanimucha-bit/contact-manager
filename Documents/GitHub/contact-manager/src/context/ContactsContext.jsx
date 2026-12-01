import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  createContact as createContactRequest,
  deleteContact as deleteContactRequest,
  fetchContacts,
  getErrorMessage,
  updateContact as updateContactRequest,
} from '@/services/contactService';
import { getFavorites, saveFavorites } from '@/utils/storage';

const ContactsContext = createContext(null);

export function ContactsProvider({ children }) {
  const [contacts, setContacts] = useState([]);
  const [favoriteIds, setFavoriteIds] = useState(() => getFavorites());
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [lastSelectedContactId, setLastSelectedContactId] = useState(null);
  const didInitialLoad = useRef(false);

  const loadContacts = useCallback(async ({ quiet = false } = {}) => {
    if (quiet) setIsRefreshing(true);
    else setIsLoading(true);
    setError(null);

    try {
      const data = await fetchContacts();
      setContacts(data);
      setLastUpdated(new Date());
      return data;
    } catch (requestError) {
      const friendlyMessage = getErrorMessage(requestError);
      setError(friendlyMessage);
      throw requestError;
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  // Carga automática al montar. El ref evita duplicados en StrictMode durante desarrollo.
  useEffect(() => {
    if (didInitialLoad.current) return;
    didInitialLoad.current = true;
    loadContacts().catch(() => {});
  }, [loadContacts]);

  useEffect(() => {
    saveFavorites(favoriteIds);
  }, [favoriteIds]);

  const refreshContacts = useCallback(() => loadContacts({ quiet: true }), [loadContacts]);

  const createContact = useCallback(
    async (contactData) => {
      const created = await createContactRequest(contactData);
      // El POST de algunas APIs no devuelve el recurso completo; GET sincroniza el listado.
      try {
        const refreshedContacts = await loadContacts({ quiet: true });
        if (created?.id == null && Array.isArray(refreshedContacts)) {
          const matchingContact = [...refreshedContacts].reverse().find((contact) =>
            contact.fullname === contactData.fullname &&
            contact.phonenumber === contactData.phonenumber &&
            contact.email === contactData.email,
          );
          if (matchingContact) return matchingContact;
        }
      } catch {
        // La creación pudo completarse aunque falle la recarga del listado.
      }
      return created;
    },
    [loadContacts],
  );

  const updateContact = useCallback(
    async (id, contactData) => {
      const updated = await updateContactRequest(id, contactData);
      try {
        await loadContacts({ quiet: true });
      } catch {
        // PUT completado: se deja el mensaje de carga en contexto y se conserva la vista.
        setContacts((current) =>
          current.map((contact) =>
            String(contact.id) === String(id) ? { ...contact, ...updated } : contact,
          ),
        );
      }
      return updated;
    },
    [loadContacts],
  );

  const deleteContact = useCallback(async (id) => {
    await deleteContactRequest(id);
    setContacts((current) => current.filter((contact) => String(contact.id) !== String(id)));
    setFavoriteIds((current) => current.filter((favoriteId) => favoriteId !== String(id)));
    setLastSelectedContactId((current) => (String(current) === String(id) ? null : current));
  }, []);

  const clearAllContacts = useCallback(async () => {
    const ids = contacts.map((contact) => contact.id).filter((id) => id != null);
    for (const id of ids) {
      // Se elimina uno por uno para conservar en pantalla los que no se hayan podido borrar.
      await deleteContactRequest(id);
      setContacts((current) => current.filter((contact) => String(contact.id) !== String(id)));
      setFavoriteIds((current) => current.filter((favoriteId) => favoriteId !== String(id)));
    }
    setLastSelectedContactId(null);
  }, [contacts]);

  const toggleFavorite = useCallback((id) => {
    const normalizedId = String(id);
    setFavoriteIds((current) =>
      current.includes(normalizedId)
        ? current.filter((favoriteId) => favoriteId !== normalizedId)
        : [...current, normalizedId],
    );
  }, []);

  const selectContact = useCallback((id) => {
    setLastSelectedContactId(id == null ? null : String(id));
  }, []);

  const clearError = useCallback(() => setError(null), []);

  const contactsWithFavorites = useMemo(
    () =>
      contacts.map((contact) => ({
        ...contact,
        isFavorite: favoriteIds.includes(String(contact.id)),
      })),
    [contacts, favoriteIds],
  );

  const lastSelectedContact = useMemo(
    () => contactsWithFavorites.find((contact) => String(contact.id) === lastSelectedContactId) ?? null,
    [contactsWithFavorites, lastSelectedContactId],
  );

  const value = useMemo(
    () => ({
      contacts,
      contactsWithFavorites,
      favoriteIds,
      isLoading,
      isRefreshing,
      error,
      lastUpdated,
      lastSelectedContact,
      loadContacts,
      refreshContacts,
      createContact,
      updateContact,
      deleteContact,
      clearAllContacts,
      toggleFavorite,
      selectContact,
      clearError,
    }),
    [
      contacts,
      contactsWithFavorites,
      favoriteIds,
      isLoading,
      isRefreshing,
      error,
      lastUpdated,
      lastSelectedContact,
      loadContacts,
      refreshContacts,
      createContact,
      updateContact,
      deleteContact,
      clearAllContacts,
      toggleFavorite,
      selectContact,
      clearError,
    ],
  );

  return <ContactsContext.Provider value={value}>{children}</ContactsContext.Provider>;
}

export function useContacts() {
  const context = useContext(ContactsContext);
  if (!context) {
    throw new Error('useContacts debe utilizarse dentro de ContactsProvider.');
  }
  return context;
}
