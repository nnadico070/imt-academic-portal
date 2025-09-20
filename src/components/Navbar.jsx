import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";
import imtLogo from "../assets/imt-logo.png";




export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="nav-content">
        {/* Logo + School Name */}
        <div className="logo-section">
          <img src={imtLogo} alt="IMT Logo" className="logo-img" />
          <h1 className="logo-text">IMT Academic Portal</h1>
        </div>

        {/* Nav Links */}
        <nav className={`nav-links ${isOpen ? "open" : ""}`}>
          <NavLink to="/" onClick={() => setIsOpen(false)}>Home</NavLink>
          <NavLink to="/about" onClick={() => setIsOpen(false)}>About</NavLink>
          <NavLink to="/academics" onClick={() => setIsOpen(false)}>Academics</NavLink>
          <NavLink to="/register" onClick={() => setIsOpen(false)}>Register</NavLink>
          <NavLink to="/checkResult" onClick={() => setIsOpen(false)}>Check Result</NavLink>
          <NavLink to="/contact" onClick={() => setIsOpen(false)}>Contact</NavLink>
          <NavLink to="/adminLogin" onClick={() => setIsOpen(false)}>Admin Login</NavLink>
        </nav>

        {/* Hamburger */}
        <div 
          className={`hamburger ${isOpen ? "active" : ""}`} 
          onClick={() => setIsOpen(!isOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </header>
  );
}
