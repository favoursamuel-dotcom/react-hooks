import React, { useState } from 'react';

function ContactImage({ name, url }) {
  const [failed, setFailed] = useState(false);
  const initials = name.split(/\s+/).slice(0, 2).map(word => word[0]).join('').toUpperCase();

  return (
    <div className="avatar" aria-hidden="true">
      {url && !failed ? <img src={url} alt="" onError={() => setFailed(true)} /> : initials}
    </div>
  );
}

export default function ContactCard({ contact, onEdit, onDelete }) {
  const { id, fullName, email, phoneNumber, image } = contact;

  return (
    <article className="card">
      <ContactImage key={image} name={fullName} url={image} />
      <div className="contact-details">
        <h2>{fullName}</h2>
        <a href={'mailto:' + email}>{email}</a>
        {phoneNumber && <a href={'tel:' + phoneNumber.replace(/[^\d+]/g, '')}>{phoneNumber}</a>}
      </div>
      <div className="card-actions">
        <button type="button" aria-label={'Edit ' + fullName} onClick={() => onEdit(contact)}>Edit</button>
        <button className="delete" type="button" aria-label={'Delete ' + fullName} onClick={() => onDelete(id)}>Delete</button>
      </div>
    </article>
  );
}
