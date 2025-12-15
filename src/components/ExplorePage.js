import React, { useState, useEffect } from 'react';
import MapView from './MapView';
import LivePlaceList from './LivePlaceList';
import CategoryFilter from './CategoryFilter';
import RatingFilter from './RatingFilter';
import '../styles/explore.css'; 
import { mockRestaurants, mockHotels, mockAttractions } from './mockData';

function ExplorePage() {
  const [userLocation, setUserLocation] = useState(null);
  const [places, setPlaces] = useState([]);
  const [category, setCategory] = useState('restaurants');
  const [rating, setRating] = useState(0);
  const [loading, setLoading] = useState(false);
  const [mapCenter, setMapCenter] = useState({ lat: 31.6340, lng: 74.8723 }); // Ludhiana default
  const [error, setError] = useState(null);

  // Get user location on mount
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const coords = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          };
          setUserLocation(coords);
          // DON'T set map center to user location by default
          // setMapCenter(coords); // Commented out
        },
        (error) => {
          console.log('Location access denied, using default location');
          setError('Location access denied. Showing results for Ludhiana.');
        }
      );
    }
  }, []);

  // Debounce function to limit data updates
  useEffect(() => {
    const timer = setTimeout(() => {
      if (mapCenter) {
        fetchPlaces(mapCenter, category);
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [mapCenter, category]);

  const fetchPlaces = async (coords, type) => {
    setLoading(true);
    setError(null);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      
      let data = [];
      if (type === 'restaurants') {
        data = mockRestaurants;
      } else if (type === 'hotels') {
        data = mockHotels;
      } else if (type === 'attractions') {
        data = mockAttractions;
      }
      
      setPlaces(data);
      console.log(`Loaded ${data.length} ${type} from mock data`);
      
    } catch (error) {
      console.error('Error loading places:', error);
      setError('Failed to load places. Please try again.');
      setPlaces([]);
    } finally {
      setLoading(false);
    }
  };

  // ⭐ NEW: Reset to Ludhiana (where mock data is located)
  const resetToDefaultLocation = () => {
    setMapCenter({ lat: 31.6340, lng: 74.8723 });
    setError(null);
  };

  const filteredPlaces = places.filter(place => {
    const placeRating = parseFloat(place.rating) || 0;
    return placeRating >= rating;
  });

  return (
    <div className="explore-page">
      <div className="explore-header">
        <h1>🗺️ Discover Places Near You</h1>
        <p>Find restaurants, hotels, and attractions in real-time</p>
        {error && <div className="error-message">{error}</div>}
      </div>

      <div className="explore-controls">
        <CategoryFilter 
          selected={category} 
          onChange={setCategory} 
        />
        <RatingFilter 
          selected={rating} 
          onChange={setRating} 
        />
        {/* ⭐ NEW: Reset Location Button */}
        <button 
          className="reset-location-btn"
          onClick={resetToDefaultLocation}
          title="Go to Ludhiana (where sample data is located)"
        >
          📍 Go to Sample Location
        </button>
      </div>

      <div className="explore-content">
        <div className="places-sidebar">
          <LivePlaceList 
            places={filteredPlaces} 
            loading={loading}
            category={category}
          />
        </div>
        
        <div className="map-container">
          <MapView 
            center={mapCenter}
            places={filteredPlaces}
            onCenterChange={setMapCenter}
            userLocation={userLocation}
          />
        </div>
      </div>
    </div>
  );
}

export default ExplorePage;