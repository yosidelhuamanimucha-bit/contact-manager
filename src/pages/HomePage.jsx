import { useState } from 'react';
import ContactForm from '@/components/ContactForm';
import ContactList from '@/components/ContactList';
import ContactEditForm from '@/components/ContactEditForm';
import { useContacts } from '@/context/ContactsContext';

export default function HomePage() {
  const { lastSelectedContact, selectContact, contactsWithFavorites } = useContacts();
  const [editingContact, setEditingContact] = useState(null);

  function handleContactCreated(contact) {
    console.info('Nuevo contacto creado:', contact);
  }

  function handleContactSelect(contact) {
    selectContact(contact.id);
    console.info('Contacto seleccionado:', contact);
  }

  return (
    <div className="page-stack">
      <section className="welcome-panel">
        <div>
          <p className="eyebrow">TU AGENDA PERSONAL</p>
          <h2>Organiza tus conexiones.</h2>
          <p>Registra, consulta, actualiza y administra tus contactos desde una sola aplicación.</p>
        </div>
        <div className="welcome-stat">
          <strong>{contactsWithFavorites.length}</strong>
          <span>contactos</span>
        </div>
      </section>

      <ContactForm onContactCreated={handleContactCreated} />
      <ContactList onContactSelect={handleContactSelect} onEditContact={setEditingContact} />

      {lastSelectedContact && (
        <section className="selected-contact-panel">
          <div>
            <p className="eyebrow">ÚLTIMA SELECCIÓN</p>
            <h3>📋 {lastSelectedContact.fullname}</h3>
            <p>📞 {lastSelectedContact.phonenumber || 'Sin teléfono'}</p>
            <p>✉️ {lastSelectedContact.email || 'Sin correo'}</p>
          </div>
          <span className="selected-chip">Contacto destacado</span>
        </section>
      )}

      {editingContact && (
        <ContactEditForm
          contact={editingContact}
          onContactUpdated={() => setEditingContact(null)}
          onCancel={() => setEditingContact(null)}
        />
      )}
    </div>
  );
}
