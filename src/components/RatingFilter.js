import React from 'react';

function RatingFilter({ selected, onChange }) {
  const ratings = [
    { value: 0, label: 'All' },
    { value: 3, label: '3★+' },
    { value: 4, label: '4★+' },
    { value: 4.5, label: '4.5★+' }
  ];

  return (
    <div className="rating-filter">
      <span className="filter-label">Minimum Rating:</span>
      <div className="rating-buttons">
        {ratings.map(rating => (
          <button
            key={rating.value}
            className={`rating-btn ${selected === rating.value ? 'active' : ''}`}
            onClick={() => onChange(rating.value)}
          >
            {rating.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default RatingFilter;
