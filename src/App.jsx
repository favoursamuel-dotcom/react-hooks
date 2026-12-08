import React, { useEffect, useState } from 'react';
import ContactForm from './components/ContactForm.jsx';
import ContactList from './components/ContactList.jsx';
import SearchBar from './components/SearchBar.jsx';

const storageKey = 'contact-list.contacts';
const examples = [
  ['Amara Okafor', 'amara@example.com', '+234 800 000 0101'],
  ['Daniel Reyes', 'daniel@example.com', '+1 415 555 0102'],
  ['Hana Kim', 'hana@example.com', '+1 415 555 0103'],
].map(([fullName, email, phoneNumber], index) => ({
  id: 'example-' + index, fullName, email, phoneNumber, image: '',
}));

export default function App() {
  // null means localStorage has not been read yet. An empty array means there are no contacts.
  const [contacts, setContacts] = useState(null);
  const [search, setSearch] = useState('');
  const [sortOrder, setSortOrder] = useState('asc');
  const [editing, setEditing] = useState(null);
  const [storageError, setStorageError] = useState('');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      const parsed = saved === null ? examples : JSON.parse(saved);
      setContacts(Array.isArray(parsed) ? parsed : []);
    } catch {
      setContacts([]);
    }
  }, []);

  useEffect(() => {
    if (contacts === null) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify(contacts));
      setStorageError('');
    } catch {
      setStorageError('Changes could not be saved to this browser.');
    }
  }, [contacts]);

  const searchTerm = search.trim().toLowerCase();
  const matchingContacts = (contacts ?? []).filter(contact =>
    contact.fullName.toLowerCase().includes(searchTerm),
  );

  // filter creates a new array, so sorting it leaves React state untouched.
  matchingContacts.sort((first, second) => {
    const order = first.fullName.localeCompare(second.fullName, undefined, { sensitivity: 'base' });
    return sortOrder === 'asc' ? order : -order;
  });

  const count = matchingContacts.length;
  const contactCount = count === 1 ? '1 contact' : count + ' contacts';

  function saveContact(fields) {
    if (editing) {
      setContacts(current => current.map(contact => {
        if (contact.id === editing.id) {
          return { ...contact, ...fields };
        }
        return contact;
      }));
      setEditing(null);
      return;
    }

    const id = globalThis.crypto?.randomUUID?.() ?? Date.now() + '-' + Math.random().toString(36).slice(2);
    setContacts(current => [...current, { id, ...fields }]);
  }

  function deleteContact(id) {
    setContacts(current => current.filter(contact => contact.id !== id));
    if (editing?.id === id) setEditing(null);
  }

  return (
    <div className="app">
      <header className="masthead">
        <span className="brand-icon" aria-hidden="true">✦</span>
        <span>Address Book</span>
      </header>
      <main>
        <div className="intro">
          <h1>Contacts</h1>
          <p>Keep the people you know in one place.</p>
        </div>
        {storageError && <p className="notice" role="alert">{storageError}</p>}
        <div className="workspace">
          <section className="directory" aria-label="Contact directory">
            <div className="toolbar">
              <SearchBar value={search} onChange={setSearch} />
              <select aria-label="Sort by full name" value={sortOrder} onChange={event => setSortOrder(event.target.value)}>
                <option value="asc">Name A–Z</option>
                <option value="desc">Name Z–A</option>
              </select>
            </div>
            <p className="count" aria-live="polite">
              {contacts === null ? 'Loading contacts…' : contactCount}
            </p>
            {contacts !== null && (
              <ContactList contacts={matchingContacts} searching={searchTerm !== ''}
                onEdit={setEditing} onDelete={deleteContact} />
            )}
          </section>
          {/* Changing the key gives the form fresh inputs when switching contacts. */}
          <ContactForm key={editing?.id ?? 'add'} contact={editing} disabled={contacts === null}
            onSave={saveContact} onCancel={() => setEditing(null)} />
        </div>
      </main>
    </div>
  );
}
