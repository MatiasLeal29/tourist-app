import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Icon } from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix para iconos de leaflet en React
delete Icon.Default.prototype._getIconUrl;
Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

export default function MapView({ user, onLogout, onPointSelect, onAddPoint }) {
  const [points, setPoints] = useState([]);
  const [userLocation, setUserLocation] = useState(null);

  // Cargar puntos de interés
  useEffect(() => {
    const savedPoints = JSON.parse(localStorage.getItem('tourist_points') || '[]');
    setPoints(savedPoints);

    // Obtener ubicación del usuario
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        () => {
          // Fallback a una ubicación por defecto (Santiago, Chile)
          setUserLocation({ lat: -33.4489, lng: -70.6693 });
        }
      );
    }
  }, []);

  const handleMapClick = (e) => {
    const newPoint = {
      id: Date.now(),
      lat: e.latlng.lat,
      lng: e.latlng.lng,
      name: `Punto ${points.length + 1}`,
      description: '',
      comments: [],
      createdBy: user.id,
      createdAt: new Date().toISOString()
    };
    
    const updatedPoints = [...points, newPoint];
    setPoints(updatedPoints);
    localStorage.setItem('tourist_points', JSON.stringify(updatedPoints));
    onPointSelect(newPoint);
  };

  return (
    <div className="map-view">
      <header className="map-header">
        <div className="user-info">
          <h3>Hola, {user.name}</h3>
          <span>Mapa Turístico</span>
        </div>
        <div className="header-actions">
          <button onClick={onAddPoint} className="btn-secondary">
            + Agregar Punto
          </button>
          <button onClick={onLogout} className="btn-logout">
            Cerrar Sesión
          </button>
        </div>
      </header>

      <div className="map-container">
        {userLocation && (
          <MapContainer
            center={userLocation}
            zoom={13}
            style={{ height: '100%', width: '100%' }}
            onClick={handleMapClick}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            />
            
            {/* Marcador de ubicación del usuario */}
            <Marker position={userLocation}>
              <Popup>Tu ubicación actual</Popup>
            </Marker>

            {/* Puntos de interés */}
            {points.map(point => (
              <Marker 
                key={point.id} 
                position={[point.lat, point.lng]}
                eventHandlers={{
                  click: () => onPointSelect(point)
                }}
              >
                <Popup>
                  <div>
                    <h4>{point.name}</h4>
                    <p>{point.description || 'Sin descripción'}</p>
                    <small>{point.comments.length} comentarios</small>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        )}
      </div>
    </div>
  );
}