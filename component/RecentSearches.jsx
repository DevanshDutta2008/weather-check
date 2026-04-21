// components/RecentSearches.jsx
import React from 'react';

const RecentSearches = ({ searches, onSelectCity }) => {
  if (!searches || searches.length === 0) return null;

  return (
    <div className="recent-searches">
      <h3>Recent Searches</h3>
      <div className="searches-list">
        {searches.map((city, index) => (
          <button
            key={`${city}-${index}`}
            onClick={() => onSelectCity(city)}
            className="recent-city-button"
          >
            {city}
          </button>
        ))}
      </div>
    </div>
  );
};

export default RecentSearches;
