import { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {

  // Hook para abrir/cerrar menú
  const [menuOpen, setMenuOpen] = useState(false);

  // Función para cambiar estado
  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <nav className="navbar">

      {/* Logo */}
      <h1 className="logo">
        Coffee House
      </h1>

      {/* Botón hamburguesa */}
      <button
        className="menu-button"
        onClick={toggleMenu}
      >
        ☰
      </button>

      {/* Navegación */}
      <ul className={menuOpen ? "nav-links active" : "nav-links"}>

        <li>
          <NavLink to="/">
            Home
          </NavLink>
        </li>

        <li>
          <NavLink to="/menu">
            Menu
          </NavLink>
        </li>

        <li>
          <NavLink to="/acerca">
            About
          </NavLink>
        </li>

        <li>
          <NavLink to="/contacto">
            Contact
          </NavLink>
        </li>

        <li>
          <NavLink to="/resenas">
            Reviews
          </NavLink>
        </li>

      </ul>

    </nav>
  );
}

export default Navbar;