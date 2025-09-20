import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        {/* About Section */}
        <div className="footer-section">
          <h3>About IMT</h3>
          <p>
            The Institute of Management and Technology (IMT) Academic Portal
            provides students and staff with access to academic resources,
            results, and services that promote excellence in learning.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/academics">Academics</a></li>
            <li><a href="/register">Register</a></li>
            <li><a href="/checkResult">Check Result</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-section">
          <h3>Contact</h3>
          <p>Email: info@imt.edu.ng</p>
          <p>Phone: +234 800 123 4567</p>
          <p>Location: Enugu, Nigeria</p>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} IMT Academic Portal. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
