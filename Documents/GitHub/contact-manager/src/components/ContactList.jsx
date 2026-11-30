import ContactCard from '@/components/ContactCard';

export default function ContactList({
  contacts,
  onDeleteContact,
  onToggleFavorite,
  onSelectContact,
  selectedContactId,
  emptyMessage = 'No hay contactos para mostrar.',
}) {
  if (contacts.length === 0) {
    return <p className="empty-state">{emptyMessage}</p>;
  }

  return (
    <div className="contact-list">
      {contacts.map((contact) => (
        <ContactCard
          key={contact.id}
          id={contact.id}
          name={contact.name}
          phone={contact.phone}
          email={contact.email}
          isFavorite={contact.isFavorite}
          role={contact.role}
          onDeleteContact={onDeleteContact}
          onToggleFavorite={onToggleFavorite}
          onSelectContact={onSelectContact}
          isSelected={contact.id === selectedContactId}
        />
      ))}
    </div>
  );
}
