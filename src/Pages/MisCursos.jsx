import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../componet/Navbar";
import "../css/Curso.css";

function MisCursos() {
  const [cursos, setCursos] = useState([]);
  const profesor = JSON.parse(localStorage.getItem("usuario"));

  useEffect(() => {
    if (profesor?.id) {
      axios
        .get(`http://localhost:8080/cursos/profesor/${profesor.id}`)
        .then((res) => setCursos(res.data))
        .catch((err) => console.error("Error al cargar cursos:", err));
    }
  }, [profesor]);

  return (
    <div>
      <Navbar />

      <h2>Mis Cursos</h2>
      <hr />

      <div className="container-list">
        {cursos.length > 0 ? (
          cursos.map((c) => (
            <ol key={c.id} className="curso-card">
              <li>
                <img
                  src={c.imagen}
                  alt={c.titulo}
                  style={{
                    width: "250px",
                    height: "150px",
                    objectFit: "cover",
                    borderRadius: "8px",
                  }}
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
          <p>No tienes cursos disponibles.</p>
        )}
      </div>
    </div>
  );
}

export default MisCursos;
