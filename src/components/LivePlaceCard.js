import React from 'react';

function LivePlaceCard({ place }) {
  const photo = place.photo?.images?.large?.url || 'https://via.placeholder.com/400x300?text=No+Image';
  const rating = place.rating || 'N/A';
  const reviews = place.num_reviews || 0;
  const priceLevel = place.price_level || '';
  
  return (
    <div className="live-place-card">
      <div className="place-image-container">
        <img 
          src={photo} 
          alt={place.name} 
          className="place-image"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/400x300?text=No+Image';
          }}
        />
        {priceLevel && (
          <span className="price-badge">{priceLevel}</span>
        )}
      </div>
      
      <div className="place-info">
        <h3>{place.name}</h3>
        
        <p className="place-address">
          📍 {place.address || 'Address not available'}
        </p>
        
        <div className="place-stats">
          <span className="rating">⭐ {rating}</span>
          <span className="reviews">({reviews} reviews)</span>
        </div>

        {place.cuisine && place.cuisine.length > 0 && (
          <div className="place-cuisine">
            {place.cuisine.slice(0, 3).map((c, i) => (
              <span key={i} className="cuisine-tag">{c.name}</span>
            ))}
          </div>
        )}

        {place.web_url && (
          <a 
            href={place.web_url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="view-btn"
          >
            View Details →
          </a>
        )}
      </div>
    </div>
  );
}

export default LivePlaceCard;

