import React from 'react';

function CategoryFilter({ selected, onChange }) {
  const categories = [
    { id: 'restaurants', label: 'Restaurants', icon: '🍽️' },
    { id: 'hotels', label: 'Hotels', icon: '🏨' },
    { id: 'attractions', label: 'Attractions', icon: '🎭' }
  ];

  return (
    <div className="category-filter">
      {categories.map(cat => (
        <button
          key={cat.id}
          className={`category-btn ${selected === cat.id ? 'active' : ''}`}
          onClick={() => onChange(cat.id)}
        >
          <span className="category-icon">{cat.icon}</span>
          <span>{cat.label}</span>
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;