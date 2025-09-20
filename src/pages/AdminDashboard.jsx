// src/pages/AdminDashboard.jsx
import React, { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase"; // ✅ make sure the path matches your firebase.js
import "./AdminDashboard.css";

function AdminDashboard() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/adminLogin");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  // Close sidebar when a link is clicked (on mobile)
  const handleLinkClick = () => {
    if (window.innerWidth <= 768) {
      setMenuOpen(false);
    }
  };

  return (
    <div className="admin-dashboard">
      {/* Sidebar */}
      <aside className={`admin-sidebar ${menuOpen ? "open" : ""}`}>
        <h2 className="logo">🏫 School Admin</h2>
        <ul>
  <li>
    <NavLink to="/adminDashboard/lecturers" onClick={handleLinkClick}>
      👨‍🏫 Lecturers
    </NavLink>
  </li>
  <li>
    <NavLink to="/adminDashboard/students" onClick={handleLinkClick}>
      👨‍🎓 Students
    </NavLink>
  </li>
  <li>
    <NavLink to="/adminDashboard/lecturer-registration" onClick={handleLinkClick}>
      ➕ Register Lecturer
    </NavLink>
  </li>
  <li>
    <NavLink to="/uploadResultLogin" onClick={handleLinkClick}>
      📤 Upload Result
    </NavLink>
  </li>
</ul>

        <button className="logout-btn" onClick={handleLogout}>
          🚪 Logout
        </button>
      </aside>

      {/* Hamburger Button */}
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
        ☰ 
      </button>

      {/* Main Content */}
      <main className="admin-content">
        <Outlet />
      </main>
    </div>
  );
}

export default AdminDashboard;


