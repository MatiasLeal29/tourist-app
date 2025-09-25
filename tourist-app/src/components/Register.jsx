import React, { useState } from 'react';

export default function Register({ onRegister, onSwitchToLogin }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    securityToken: ''
  });
  const [error, setError] = useState('');

  // Token de seguridad predefinido
  const validSecurityToken = 'TOURIST2024';

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Validaciones
    if (formData.password !== formData.confirmPassword) {
      setError('Las contraseñas no coinciden');
      return;
    }

    if (formData.password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres');
      return;
    }

    if (formData.securityToken !== validSecurityToken) {
      setError('Token de seguridad inválido');
      return;
    }

    // Verificar si el usuario ya existe
    const users = JSON.parse(localStorage.getItem('tourist_users') || '[]');
    if (users.find(u => u.email === formData.email)) {
      setError('Este email ya está registrado');
      return;
    }

    // Crear nuevo usuario
    const newUser = {
      id: Date.now(),
      name: formData.name,
      email: formData.email,
      password: formData.password,
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    localStorage.setItem('tourist_users', JSON.stringify(users));
    onRegister(newUser);
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Crear Cuenta</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nombre completo</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              placeholder="Tu nombre"
              required
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              placeholder="tu@email.com"
              required
            />
          </div>

          <div className="form-group">
            <label>Contraseña</label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              placeholder="Mínimo 6 caracteres"
              required
            />
          </div>

          <div className="form-group">
            <label>Confirmar contraseña</label>
            <input
              type="password"
              value={formData.confirmPassword}
              onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
              placeholder="Repite tu contraseña"
              required
            />
          </div>

          <div className="form-group">
            <label>Token de seguridad</label>
            <input
              type="text"
              value={formData.securityToken}
              onChange={(e) => setFormData({...formData, securityToken: e.target.value})}
              placeholder="Token proporcionado"
              required
            />
            <small>Token válido: TOURIST2024</small>
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="btn-primary">Registrarse</button>
        </form>

        <div className="auth-switch">
          <p>¿Ya tienes cuenta? <span onClick={onSwitchToLogin}>Inicia sesión aquí</span></p>
        </div>
      </div>
    </div>
  );
}