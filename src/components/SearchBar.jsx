import React from 'react';

export default function SearchBar({ value, onChange }) {
  return (
    <div className="search">
      <span className="search-icon" aria-hidden="true" />
      <input type="search" aria-label="Search by full name" placeholder="Search by full name"
        value={value} onChange={event => onChange(event.target.value)} />
    </div>
  );
}
