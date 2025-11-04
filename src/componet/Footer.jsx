import React from "react";
import "../css/Footer.css";

function Footer() {
  return (
    <>
      <div className="container-footer">
        <setion className="sesion-container">
          <div className="acerca">
            <h4>Acerca de</h4>
            <p>¿Quienes somos?</p>
            <p>Empleo</p>
            <p>Ponte en contacto con nosotros</p>
            <p>Blog</p>
            <p>Inversores</p>
          </div>
          <div className="acerca">
            <h4>Descubre JS CURSO</h4>
            <p>Consigue la app</p>
            <p>Enseña en JS CURSO</p>
            <p>Planes y Precios</p>
            <p>Afiliados</p>
            <p>Ayuda y asistencia</p>
          </div>
          <div className="acerca">
            <h4>JS CURSO for business</h4>
            <p>JS CURSO Business</p>
          </div>
          <div className="acerca">
            <h4>Aspectos legales y accesibilidad</h4>
            <p>Declaración de accesibilidad</p>
            <p>Politica de privacidad</p>
            <p>Mapa del sitio</p>
            <p>Condiciones</p>
          </div>

        </setion>
        <hr />
        <p>&copy; Derechos reservados JS CURSOS 2025.</p>
      </div>
    </>
  );
}

export default Footer;
