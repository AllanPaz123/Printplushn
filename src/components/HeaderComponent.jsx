import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './HeaderComponent.css';

function HeaderComponent() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false); // 🔹 Nuevo estado

  const handleMouseEnter = () => setIsDropdownOpen(true);
  const handleMouseLeave = () => setIsDropdownOpen(false);
  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  // 🔹 Detectar scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar ${isScrolled ? "scrolled" : ""} ${isMobileMenuOpen ? "menu-open" : ""}`}>
      <div className="logo">
        <img src="imagenes/Print_plus_logo2-removebg-preview2.png" alt="Logo" style={{ height: '40px', width: '50px' }} />
      </div>
      <div className="menu-icon" onClick={toggleMobileMenu}>
        &#9776;
      </div>
      <ul className={`nav-links ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="menu-header">Menú</div>
        <li><Link to="/" onClick={toggleMobileMenu}>Inicio</Link></li>
        <li
          className="dropdown"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <Link to="#" onClick={(e) => e.preventDefault()}> Quienes Somos </Link>
          {isDropdownOpen && (
            <div className="dropdown-content">
              <Link to="/SobreNosotros" onClick={toggleMobileMenu}>Sobre Nosotros</Link>
              <Link to="/Experiencias" onClick={toggleMobileMenu}>Experiencias</Link>
              <Link to="/Marcas" onClick={toggleMobileMenu}>Marcas</Link>
            </div>
          )}
        </li>
        <li><Link to="/Servicios" onClick={toggleMobileMenu}>Servicios</Link></li>
        <li><Link to="/Contactanos" onClick={toggleMobileMenu}>Contáctanos</Link></li>
      </ul>
    </nav>
  );
}

export default HeaderComponent;
