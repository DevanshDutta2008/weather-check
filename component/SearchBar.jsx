// components/SearchBar.jsx
import React, { useState } from 'react';

const SearchBar = ({ onSearch, loading }) => {
  const [city, setCity] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city.trim());
      setCity('');
    }
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter city name..."
        disabled={loading}
        className="search-input"
      />
      <button type="submit" disabled={loading || !city.trim()} className="search-button">
        Search
      </button>
    </form>
  );
};

export default SearchBar;