import React from 'react';
import { Link } from 'react-router-dom';
import './FooterComponent.css'; // Asegúrate de tener un archivo CSS con tus estilos

function FooterComponent() {
  return (
    <footer className="footer">
  <div className="container">
    <div className="footer-content">
      
      <div className="footer-links">
        <h4>Compañía</h4>
        <ul>
          <li><a href="/">Inicio</a></li>
          <li><a href="/Servicios">Servicios</a></li>
          <li><a href="/Contactanos">Contáctanos</a></li>
        </ul>
      </div>

      <div className="footer-links">
        <h4>Quiénes Somos</h4>
        <ul>
          <li><a href="/SobreNosotros">Sobre Nosotros</a></li>
          <li><a href="/Marcas">Marcas</a></li>
          <li><a href="/Experiencias">Experiencias</a></li>
        </ul>
      </div>

      <div className="footer-links">
        <h4>Conéctate</h4>
        <div className="input-send">
          <input type="email" placeholder="Ingresa tu correo" />
          <button type="submit">Enviar</button>
        </div>
        <div className="social-link">
          <a href="#"><i className="fab fa-facebook-f"></i></a>
          <a href="#"><i className="fab fa-instagram"></i></a>
          <a href="#"><i className="fab fa-twitter"></i></a>
        </div>
      </div>

    </div>
  </div>
</footer>


  );
}

export default FooterComponent;
