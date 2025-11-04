import React, { useState } from 'react';
import { getLogin } from "../service/registerService";
import { useNavigate } from "react-router-dom";
import '../css/Login.css'

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [open, setOpen] = useState(false); 
  const navigate = useNavigate();

  const handleOpen = () => setOpen(true);

  const handleSubmit = async (e) => {
    e.preventDefault();
    handleOpen();

    try {
      const data = await getLogin(email, password);
      if (data) {
        localStorage.setItem('usuario', JSON.stringify(data));

        setMensaje('✅ Login exitoso...');
        navigate('/');
      } else {
        setMensaje('❌ Credenciales incorrectas');
      }
    } catch (err) {
      setMensaje(err.response?.data?.message || '⚠️ Error al iniciar sesión');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Iniciar Sesión</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            value={email}
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            value={password}
            placeholder="Contraseña"
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Iniciar</button>
        </form>

        {mensaje && <p>{mensaje}</p>}
        {open && <p>🚀 ¡Has hecho click en Iniciar Sesión!</p>}
      </div>
    </div>
  );
}

export default Login;
