import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import Register from './components/Register';
import MapView from './components/MapView';
import PointDetails from './components/PointDetails';
import './App.css';

export default function App() {
  const [user, setUser] = useState(null);
  const [currentView, setCurrentView] = useState('login');
  const [selectedPoint, setSelectedPoint] = useState(null);

  // Verificar si hay usuario logueado al cargar
  useEffect(() => {
    const savedUser = localStorage.getItem('tourist_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setCurrentView('map');
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('tourist_user', JSON.stringify(userData));
    setCurrentView('map');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('tourist_user');
    setCurrentView('login');
  };

  const handleRegister = (userData) => {
    setUser(userData);
    localStorage.setItem('tourist_user', JSON.stringify(userData));
    setCurrentView('map');
  };

  return (
    <div className="tourist-app">
      {currentView === 'login' && (
        <Login 
          onLogin={handleLogin}
          onSwitchToRegister={() => setCurrentView('register')}
        />
      )}

      {currentView === 'register' && (
        <Register 
          onRegister={handleRegister}
          onSwitchToLogin={() => setCurrentView('login')}
        />
      )}

      {currentView === 'map' && user && (
        <MapView 
          user={user}
          onLogout={handleLogout}
          onPointSelect={setSelectedPoint}
          onAddPoint={() => setCurrentView('add-point')}
        />
      )}

      {selectedPoint && (
        <PointDetails 
          point={selectedPoint}
          user={user}
          onClose={() => setSelectedPoint(null)}
          onBack={() => setSelectedPoint(null)}
        />
      )}
    </div>
  );
}