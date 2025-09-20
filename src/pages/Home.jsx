// src/pages/Home.jsx
import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

export default function Home() {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="overlay">
          <h2>Welcome to IMT Academic Portal</h2>
          <p>Your gateway to academic excellence, results, and student services.</p>
          <Link to="/register" className="btn">Click to Register</Link>
        </div>
      </section>

      {/* Info Section */}
      <section className="info-section container">
        <div className="info-card">
          <h3>Qualified Lecturers</h3>
          <p>Our lecturers are experts and professionals committed to nurturing the next generation of leaders.</p>
        </div>
        <div className="info-card">
          <h3>Academic Resources</h3>
          <p>Access course materials, results, and research resources anytime through our digital platform.</p>
        </div>
        <div className="info-card">
          <h3>Student Services</h3>
          <p>From admissions to results, the portal is designed to make your academic journey seamless.</p>
        </div>
      </section>

      {/* Quick Links Section */}
      <section className="quick-links container">
        <h3>Quick Access</h3>
        <div className="links-grid">
          <Link to="/checkResult" className="quick-card">Check Results</Link>
          <Link to="/academics" className="quick-card">Academics</Link>
          <Link to="/register" className="quick-card">Register</Link>
          <Link to="/contact" className="quick-card">Contact Us</Link>
        </div>
      </section>
    </div>
  );
}
