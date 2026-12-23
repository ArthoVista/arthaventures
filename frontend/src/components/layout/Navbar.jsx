
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="container nav-container">
        <Link to="/" className="brand" onClick={closeMenu}> <img src="/images/Artha-Ventures-logo.png" alt="Artha Ventures" /> </Link>

        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen} >
          {menuOpen ? "✕" : "☰"}</button>

        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
          <NavLink to="/" onClick={closeMenu}>Home</NavLink>
          <NavLink to="/about" onClick={closeMenu}>About</NavLink>
          <NavLink to="/services" onClick={closeMenu}>Services</NavLink>
          {/* <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink> */}
          <Link to="/contact" className="btn btn-primary nav-cta" onClick={closeMenu} > Contact Us </Link>
        </nav>
      </div>
    </header>
  );
}
