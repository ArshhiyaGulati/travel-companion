import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix marker icons
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

function MapView({ center, places, onCenterChange, userLocation }) {
  const mapRef = useRef(null);
  const leafletMapRef = useRef(null);
  const markersRef = useRef([]);

  useEffect(() => {
    if (!mapRef.current) return;

    const map = L.map(mapRef.current).setView([center.lat, center.lng], 13);

    // FREE OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 19
    }).addTo(map);

    leafletMapRef.current = map;

    map.on('moveend', () => {
      const newCenter = map.getCenter();
      onCenterChange({
        lat: newCenter.lat,
        lng: newCenter.lng
      });
    });

    if (userLocation) {
      L.circleMarker([userLocation.lat, userLocation.lng], {
        radius: 10,
        fillColor: '#4285F4',
        color: 'white',
        weight: 3,
        opacity: 1,
        fillOpacity: 1
      }).addTo(map).bindPopup('📍 Your Location');
    }

    return () => map.remove();
  }, []);

  useEffect(() => {
    if (!leafletMapRef.current) return;

    markersRef.current.forEach(marker => marker.remove());
    markersRef.current = [];

    places.forEach(place => {
      if (place.latitude && place.longitude) {
        const marker = L.marker([
          parseFloat(place.latitude),
          parseFloat(place.longitude)
        ]).addTo(leafletMapRef.current);

        marker.bindPopup(`
          <div style="padding: 10px;">
            <h4 style="margin: 0 0 8px 0;">${place.name}</h4>
            <p style="margin: 5px 0;">⭐ ${place.rating || 'N/A'}</p>
            ${place.address ? `<p style="font-size: 12px;">${place.address}</p>` : ''}
          </div>
        `);

        markersRef.current.push(marker);
      }
    });
  }, [places]);

  useEffect(() => {
    if (leafletMapRef.current && center) {
      leafletMapRef.current.setView([center.lat, center.lng]);
    }
  }, [center]);

  return (
    <div className="map-wrapper">
      <div ref={mapRef} style={{ height: '600px', width: '100%' }} />
      <div className="map-hint">💡 Move the map to explore different areas</div>
    </div>
  );
}

export default MapView;