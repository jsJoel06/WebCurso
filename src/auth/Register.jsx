import React, { useState } from 'react';
import { getRegister } from '../service/registerService';
import { useNavigate } from "react-router-dom";
import '../css/Login.css'

function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nombre, setNombre] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [open, setOpen] = useState(false); 
  const navigate = useNavigate();

  const handleOpen = () => setOpen(true);

  const handleSubmit = async (e) => {
    e.preventDefault();
    handleOpen();

    try {
      const data = await getRegister(nombre, email, password);
      if (data) {
        localStorage.setItem('usuario', JSON.stringify({
          nombre: data.nombre,
          email: data.email,
          rol: data.rol
        }));
        setMensaje('✅ Registro exitoso...');
        navigate('/');
      }
    } catch (err) {
      setMensaje(err.response?.data?.message || '⚠️ Error al registrarte');
      console.error('Error al registrar:', err.response?.data || err.message);
    }
  };

  return (
    <section className="login-container">
      <div className="login-card">
        <h2>Registro</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={nombre}
            placeholder="Nombre Completo"
            onChange={(e) => setNombre(e.target.value)}
            required
          />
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
          <button type="submit">Registrar</button>
        </form>

        {mensaje && <p>{mensaje}</p>}
        {open && <p>🚀 ¡Has hecho click en Registrar!</p>}
      </div>
    </section>
  );
}

export default Register;
