import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { postUsuario, putUsuario, getUsuario } from "../service/usuarioService";
import "../css/Form.css";

function Form() {
  const [user, setUser] = useState({
    id: null,
    nombre: "",
    email: "",
    rol: "",
    password: "",
    fecha_creacio: new Date().toLocaleString(),
  });
  const [mensaje, setMensaje] = useState("");
  const navigate = useNavigate();
  const { id } = useParams(); 

  
  useEffect(() => {
    const fetchUsuario = async () => {
      if (id) {
        try {
          const usuarios = await getUsuario();
          const usuarioEncontrado = usuarios.find((u) => u.id === parseInt(id));
          if (usuarioEncontrado) setUser(usuarioEncontrado);
        } catch (err) {
          console.error("Error al cargar usuario:", err);
        }
      }
    };
    fetchUsuario();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (user.id) {
        // 🔁 Actualizar
        await putUsuario(user.id, user);
        setMensaje("Usuario actualizado correctamente!");
      } else {
        // 🆕 Crear
        await postUsuario(user);
        setMensaje("Usuario creado correctamente!");
      }

      setUser({
        id: null,
        nombre: "",
        email: "",
        rol: "",
        password: "",
        fecha_creacio: new Date().toLocaleString(),
      });

      setTimeout(() => navigate("/registro"), 1000);
    } catch (err) {
      setMensaje("Error al guardar usuario");
      console.error(err);
    }
  };

  return (
    <div className="form-container">
      <h2>{user.id ? "Editar Usuario" : "Crear Usuario"}</h2>

      <form onSubmit={handleSubmit}>
        <label>Nombre:</label>
        <input
          type="text"
          name="nombre"
          value={user.nombre}
          onChange={handleChange}
          required
        />

        <label>Email:</label>
        <input
          type="email"
          name="email"
          value={user.email}
          onChange={handleChange}
          required
        />

        <label>Rol:</label>
        <select name="rol" value={user.rol} onChange={handleChange} required>
          <option value="">Seleccione un rol</option>
          <option value="ADMIN">ADMIN</option>
          <option value="PROFESOR">PROFESOR</option>
          <option value="ESTUDIANTE">ESTUDIANTE</option>
        </select>

        <label>Password:</label>
        <input
          type="password"
          name="password"
          value={user.password}
          onChange={handleChange}
          placeholder={user.id ? "Nueva contraseña (opcional)" : ""}
          required={!user.id}
        />

        <button type="submit">{user.id ? "Actualizar" : "Crear"}</button>
      </form>

      {mensaje && (
        <p className={mensaje.includes("Error") ? "error" : "success"}>
          {mensaje}
        </p>
      )}
    </div>
  );
}

export default Form;
