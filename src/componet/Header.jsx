import React from "react";
import { Link } from "react-router-dom";

function Header({ search, setSearch }) {
  return (
    <div>
      <header>
        <div className="container-header">
          <p className="title">JS CURSOS</p>
          <p className="parrafo">Explora</p>

          <input
            type="text"
            placeholder="🔎 Buscar cualquier curso"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <p className="parrafo">
            <Link
              style={{ textDecoration: "none", 
                color: "rgb(58, 58, 58)" }}
              to={"/form"}
            >
              {" "}
              Agregar Usuario
            </Link>{" "}
          </p>
          <p className="parrafo">Planes y Precios</p>
          <p className="parrafo">Enseñanza de JS</p>
          <p className="parrafo">Ideas</p>
          <p className="parrafo">Perfil</p>
        </div>
      </header>
    </div>
  );
}

export default Header;
