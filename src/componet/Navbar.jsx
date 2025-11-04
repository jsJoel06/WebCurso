import React, { useEffect, useState } from "react";
import "../css/Navbar.css";
import { Link, useNavigate } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa"; 

function Navbar({ search, setSearch }) {
  const [user, setUser] = useState(null);
  const [perfil, setPerfil] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("usuario");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const handlePerfil = () => setPerfil(!perfil);
  const handleMenu = () => setMenuOpen(!menuOpen);

  const handleLogout = () => {
    localStorage.removeItem("usuario");
    setUser(null);
    setPerfil(false);
    navigate("/");
  };

  const Registro = () => navigate("/registrate");
  const Sesion = () => navigate("/login");

  return (
    <div className="navbar-container">
      <header>
        <div className="container-header">
          <p className="title">JS CURSOS</p>

         
          <button className="menu-toggle" onClick={handleMenu}>
            {menuOpen ? <FaTimes size={25} /> : <FaBars size={25} />}
          </button>

          
          <nav className={`menu ${menuOpen ? "open" : ""}`}>
            <p className="parrafo">Explora</p>

            <input
              type="text"
              placeholder="🔎 Buscar cualquier curso"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {user?.Rol?.trim().toUpperCase() === "PROFESOR" && (
              <p className="parrafo">Agregar Curso</p>
            )}

            {user?.Rol?.toUpperCase().includes("ADMIN") && (
              <Link className="link-container" to={"/registro"}>
                <p className="parrafo">Usuario Registrado</p>
              </Link>
            )}

            <p className="parrafo">Planes y Precios</p>

            {user?.Rol?.trim().toUpperCase() === "PROFESOR" && (
              <p className="parrafo">
                <Link className="link-container" to="/miscursos">
                  Mis Cursos
                </Link>
              </p>
            )}

            <p className="parrafo">Ideas</p>
            <p className="parrafo">Perfil</p>

            {user &&
              user.Rol &&
              user.Rol.toUpperCase() !== "ADMIN" &&
              user.Rol.toUpperCase() !== "PROFESOR" && (
                <p className="parrafo">Mi aprendizaje</p>
              )}

           
            {user ? (
              <div className="user-container">
                <div className="user-initials" onClick={handlePerfil}>
                  {user?.nombre?.slice(0, 2).toUpperCase()}
                </div>
                {perfil && (
                  <div className="dropdown-perfil">
                    <p onClick={handleLogout}>Cerrar sesión</p>
                  </div>
                )}
              </div>
            ) : (
              <>
                <button className="sesion" onClick={Sesion}>
                  Iniciar Sesión
                </button>
                <button className="registro" onClick={Registro}>
                  Registrate
                </button>
              </>
            )}
          </nav>
        </div>
      </header>

      <img src="/curso1.jpeg" alt="Curso" className="navbar-img" />

      <div className="navbar-text">
        <h1>
          Domina hoy las <br /> habilidades del mañana
        </h1>
        <p>
          Potencia tus habilidades de IA, laborales y para la vida <br /> con un
          aprendizaje actualizado e impartido por expertos.
        </p>
        <button>Empezar</button>
      </div>
    </div>
  );
}

export default Navbar;
