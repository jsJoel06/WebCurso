import React, { useEffect, useState } from "react";
import { getCursos } from "../service/cursoService";
import "../css/Curso.css";
import Navbar from "../componet/Navbar";
import Footer from "../componet/Footer";

function Curso() {
  const [user, setUser] = useState(null);
  const [curso, setCurso] = useState([]);
  const [search, setSearch] = useState(""); // Estado para búsqueda

  useEffect(() => {
    cargarCurso();

    const storedUser = localStorage.getItem("usuario");
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      console.log("Rol del usuario:", parsedUser.rol);
    }
  }, []);

  const cargarCurso = async () => {
    try {
      const datos = await getCursos();
      setCurso(datos);
    } catch (err) {
      console.error("Error al obtener cursos:", err);
    }
  };

  // Filtrado dinámico de cursos según búsqueda
  const cursosFiltrados = curso.filter((c) =>
    (c.titulo || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      {/* Navbar recibe search y setSearch */}
      <Navbar search={search} setSearch={setSearch} />

      <div className="rol-container">
        {user ? <h3>Bienvenido {user.nombre}</h3> : <p>Por favor inicia sesión</p>}
      </div>

      <h2>Habilidades para transformar tu carrera profesional y tu vida</h2>
      <div className="line"><hr /></div>

      <div className="container-list">
        {cursosFiltrados.length > 0 ? (
          cursosFiltrados.map((c) => (
            <ol key={c.id}>
              <li>
                <img
                  src={c.imagen}
                  alt={c.titulo}
                  className="img"
                 
                />
              </li>
              <h3>{c.titulo}</h3>
              <li>{c.descripcion}</li>
              <li>
                <strong>Profesor/a: </strong>
                {c.profesor.nombre}
              </li>
              <li>
                <strong>Rol: </strong>
                {c.profesor.rol}
              </li>
            </ol>
          ))
        ) : (
          <p>No hay cursos disponibles.</p>
        )}
      </div>

      <Footer />
    </>
  );
}

export default Curso;
