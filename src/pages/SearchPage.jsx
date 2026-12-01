import { useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import ContactList from '@/components/ContactList';
import { useContacts } from '@/context/ContactsContext';

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { selectContact } = useContacts();
  const query = searchParams.get('q') ?? '';

  const handleQueryChange = useCallback((nextQuery) => {
    setSearchParams(nextQuery ? { q: nextQuery } : {}, { replace: true });
  }, [setSearchParams]);

  return (
    <div className="page-stack">
      <section className="page-intro">
        <p className="eyebrow">BÚSQUEDA</p>
        <h2>Encuentra un contacto</h2>
        <p>Busca por nombre, teléfono o correo. Los resultados se filtran mientras escribes.</p>
      </section>
      <ContactList initialQuery={query} onQueryChange={handleQueryChange} onContactSelect={(contact) => selectContact(contact.id)} />
    </div>
  );
}
