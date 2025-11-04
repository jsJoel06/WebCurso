import React, { useEffect, useState } from "react";
import { getUsuario, deleteUsuario } from "../service/usuarioService";
import "../css/Usuario.css";
import Header from "../componet/Header";
import { Link } from "react-router-dom";

function Usuarios() {
  const [user, setUser] = useState("");
  const [usuario, setUsuario] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    cargarUsuarios();
    const storeUser = localStorage.getItem("usuario");
    if (storeUser) {
      setUser(JSON.parse(storeUser));
    }
  }, []);

  const cargarUsuarios = async () => {
    try {
      const response = await getUsuario();
      setUsuario(response);
    } catch (err) {
      console.error("Error al cargar en Usuario.jsx ", err);
    }
  };

  // Filtrar usuarios según búsqueda
  const usuariosFiltrados = usuario.filter((u) =>
    u.nombre.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = async (id) => {
    try {
      const confirmacion = window.confirm(
        "¿Seguro que quieres eliminar este registro?"
      );
      if (!confirmacion) return;

      await deleteUsuario(id); // 👈 aquí sí pasamos el id

      alert("Usuario eliminado correctamente ✅");

      // 👇 actualiza la lista eliminando el usuario borrado
      setUsuario((prev) => prev.filter((u) => u.id !== id));
    } catch (err) {
      console.error("Error al eliminar:", err);
      alert("Hubo un error al eliminar el usuario ❌");
    }
  };

  return (
    <>
      <Header search={search} setSearch={setSearch} />
      <div className="container-binvenido">
        {user ? (
          <h1 className="container-title">Bienvenido {user.nombre}</h1>
        ) : (
          <h4>Usuario no encontrado</h4>
        )}
      </div>
      <h2>Lista de Usuarios Registrados</h2>
      <table className="container-table">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Email</th>
            <th>Rol</th>
            <th>Password</th>
            <th>Fecha de Creación</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {usuariosFiltrados.map((u) => (
            <tr key={u.id}>
              <td>{u.nombre}</td>
              <td>{u.email}</td>
              <td>{u.rol}</td>
              <td>{u.password}</td>
              <td>{new Date(u.fecha_creacion).toLocaleString()}</td>
              <td>
                <Link className="container-link" to={`/usuarios/${u.id}`}>
                  Editar
                </Link>
                <button
                  onClick={() => handleDelete(u.id)}
                  className="container-delete"
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default Usuarios;
