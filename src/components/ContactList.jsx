import React from 'react';
import ContactCard from './ContactCard.jsx';

export default function ContactList({ contacts, searching, onEdit, onDelete }) {
  if (!contacts.length) {
    return <p className="empty">{searching ? 'No contacts match your search.' : 'Your contacts will appear here.'}</p>;
  }

  return (
    <ul className="contact-list">
      {contacts.map(contact => (
        <li key={contact.id}><ContactCard contact={contact} onEdit={onEdit} onDelete={onDelete} /></li>
      ))}
    </ul>
  );
}
