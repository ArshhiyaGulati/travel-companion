import React from 'react';
import LivePlaceCard from './LivePlaceCard';

function LivePlaceList({ places, loading, category }) {
  if (loading) {
    return (
      <div className="places-list">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading {category}...</p>
        </div>
      </div>
    );
  }

  if (places.length === 0) {
    return (
      <div className="places-list">
        <div className="empty-state">
          <p>😕 No {category} found in this area</p>
          <p className="empty-hint">Try zooming out or moving the map</p>
        </div>
      </div>
    );
  }

  return (
    <div className="places-list">
      <div className="places-count">
        Found {places.length} {category}
      </div>
      {places.map((place, index) => (
        <LivePlaceCard key={place.location_id || index} place={place} />
      ))}
    </div>
  );
}

export default LivePlaceList;