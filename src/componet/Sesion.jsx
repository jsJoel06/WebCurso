import React, { useEffect, useState } from "react";
import "../css/Sesion.css";

import { getCursos } from "../service/cursoService";

function Sesion() {
  const [curso, setCurso] = useState([]);

  useEffect(() => {
    cargarCurso();
  }, []);

  const cargarCurso = async () => {
    try {
      const datos = await getCursos();
      setCurso(datos);
    } catch (err) {
      console.error("Error obtener curso: ", err);
    }
  };

  return (
    <>
      <div className="container-sesion">
        <div className="contenido">
          <h2>
            Consigue certificaciones <br /> y avanza en tu carrera <br />{" "}
            profesional
          </h2>
          <p>
            Prepárate para certificaciones con cursos <br /> exhaustivos,
            exámenes de prueba y ofertas <br /> especiales en cupones de examen.
          </p>
        </div>

        <div className="list-container">
          {curso.length > 0 ? (
            curso.slice(0, 3).map((c) => (
              <ol key={c.id}>
                <li>
                  <img
                    src={c.imagen}
                    alt={c.titulo}
                    style={{
                      width: "150px",
                      height: "100px",
                      objectFit: "cover",
                      borderRadius: "8px",
                    }}
                  />
                </li>
                <li>
                    <h3>{c.titulo}</h3>
                </li>
              </ol>
            ))
          ) : (
            <p>No hay cursos disponibles.</p>
          )}
        </div>
      </div>
    </>
  );
}

export default Sesion;
