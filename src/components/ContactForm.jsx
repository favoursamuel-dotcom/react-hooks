import React, { useState } from 'react';

const emptyContact = { fullName: '', email: '', phoneNumber: '', image: '' };

export default function ContactForm({ contact, disabled, onSave, onCancel }) {
  const [fields, setFields] = useState(contact || emptyContact);
  const [error, setError] = useState('');

  function updateField(event) {
    const { name, value } = event.target;
    // Each input's name matches a property in the form state.
    setFields(current => ({ ...current, [name]: value }));
    setError('');
  }

  function submit(event) {
    event.preventDefault();
    const contactDetails = {
      fullName: fields.fullName.trim(),
      email: fields.email.trim(),
      phoneNumber: fields.phoneNumber.trim(),
      image: fields.image.trim(),
    };

    if (!contactDetails.fullName || !contactDetails.email) {
      setError('Enter a full name and email address.');
      return;
    }

    onSave(contactDetails);
    setFields(emptyContact);
    setError('');
  }

  return (
    <section className="form-panel" aria-labelledby="form-title">
      <h2 id="form-title">{contact ? 'Edit contact' : 'Add contact'}</h2>
      <form onSubmit={submit}>
        <label>Full name <span aria-hidden="true">*</span>
          <input autoFocus={Boolean(contact)} name="fullName" autoComplete="name"
            placeholder="e.g. Amara Okafor" value={fields.fullName} onChange={updateField} required />
        </label>
        <label>Email <span aria-hidden="true">*</span>
          <input name="email" type="email" autoComplete="email" placeholder="name@example.com"
            value={fields.email} onChange={updateField} required />
        </label>
        <label>Phone number
          <input name="phoneNumber" type="tel" autoComplete="tel" placeholder="+1 555 000 0000"
            value={fields.phoneNumber} onChange={updateField} />
        </label>
        <label>Image URL
          <input name="image" type="url" placeholder="https://example.com/photo.jpg"
            value={fields.image} onChange={updateField} />
        </label>
        {error && <p className="notice" role="alert">{error}</p>}
        <div className="form-actions">
          <button className="primary" type="submit" disabled={disabled}>
            {contact ? 'Save changes' : 'Add contact'}
          </button>
          {contact && <button type="button" onClick={onCancel}>Cancel</button>}
        </div>
      </form>
    </section>
  );
}
