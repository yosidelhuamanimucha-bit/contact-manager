import { useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from '@/components/Header';
import Navbar from '@/components/Navbar';
import Breadcrumbs from '@/components/Breadcrumbs';
import Footer from '@/components/Footer';
import HomePage from '@/pages/HomePage';
import AboutPage from '@/pages/AboutPage';
import ContactDetailPage from '@/pages/ContactDetailPage';
import NotFoundPage from '@/pages/NotFoundPage';

const initialContacts = [
  {
    id: 1,
    name: 'Ana García',
    phone: '+1 (555) 123-4567',
    email: 'ana@email.com',
    isFavorite: true,
    role: 'Familia',
  },
  {
    id: 2,
    name: 'Carlos López',
    phone: '+1 (555) 987-6543',
    email: 'carlos@email.com',
    isFavorite: false,
    role: 'Trabajo',
  },
  {
    id: 3,
    name: 'María Torres',
    phone: '+1 (555) 456-7890',
    email: 'maria@email.com',
    isFavorite: true,
    role: 'Amigo',
  },
];

export default function App() {
  // El estado vive en App para conservar los contactos al cambiar de ruta.
  const [contacts, setContacts] = useState(initialContacts);
  const [lastSelectedContactId, setLastSelectedContactId] = useState(null);
  const location = useLocation();

  // Estado derivado: no necesita otro useState.
  const favoriteCount = contacts.filter((contact) => contact.isFavorite).length;
  const lastSelectedContact = contacts.find(
    (contact) => contact.id === lastSelectedContactId,
  );

  function handleAddContact() {
    const nextNumber = contacts.length + 1;
    const newContact = {
      id: Date.now(),
      name: `Contacto ${nextNumber}`,
      phone: '000-0000',
      email: `contacto${nextNumber}@ejemplo.com`,
      isFavorite: false,
      role: 'Nuevo',
    };

    // Se crea un array nuevo; no se modifica contacts directamente.
    setContacts((currentContacts) => [...currentContacts, newContact]);
  }

  function handleDeleteContact(contactId) {
    const contactToDelete = contacts.find((contact) => contact.id === contactId);
    if (!contactToDelete) return;

    const confirmed = window.confirm(
      `¿Estás seguro de que deseas eliminar a ${contactToDelete.name}?`,
    );
    if (!confirmed) return;

    setContacts((currentContacts) =>
      currentContacts.filter((contact) => contact.id !== contactId),
    );

    if (lastSelectedContactId === contactId) {
      setLastSelectedContactId(null);
    }
  }

  function handleToggleFavorite(contactId) {
    setContacts((currentContacts) =>
      currentContacts.map((contact) =>
        contact.id === contactId
          ? { ...contact, isFavorite: !contact.isFavorite }
          : contact,
      ),
    );
  }

  function handleClearAll() {
    if (contacts.length === 0) return;
    const confirmed = window.confirm('¿Deseas eliminar todos los contactos?');
    if (!confirmed) return;

    setContacts([]);
    setLastSelectedContactId(null);
  }

  function handleSelectContact(contactId) {
    setLastSelectedContactId(contactId);
  }

  return (
    <div className="app-shell">
      <div className="app-container">
        <Header />
        <Navbar />
        <Breadcrumbs contacts={contacts} />

        <main className="main-content">
          <div
            key={`${location.pathname}${location.search}`}
            className="page-transition"
          >
            <Routes>
              <Route
                path="/"
                element={
                  <HomePage
                    contacts={contacts}
                    favoriteCount={favoriteCount}
                    lastSelectedContact={lastSelectedContact}
                    onAddContact={handleAddContact}
                    onDeleteContact={handleDeleteContact}
                    onToggleFavorite={handleToggleFavorite}
                    onSelectContact={handleSelectContact}
                    onClearAll={handleClearAll}
                  />
                }
              />
              <Route
                path="/search"
                element={
                  <HomePage
                    contacts={contacts}
                    favoriteCount={favoriteCount}
                    lastSelectedContact={lastSelectedContact}
                    onAddContact={handleAddContact}
                    onDeleteContact={handleDeleteContact}
                    onToggleFavorite={handleToggleFavorite}
                    onSelectContact={handleSelectContact}
                    onClearAll={handleClearAll}
                  />
                }
              />
              <Route
                path="/contact/:id"
                element={
                  <ContactDetailPage
                    contacts={contacts}
                    onSelectContact={handleSelectContact}
                  />
                }
              />
              <Route path="/about" element={<AboutPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}
