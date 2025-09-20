// src/pages/DashboardHome.jsx
import React from "react";
import "./DashboardHome.css";

function DashboardHome() {
  return (
    <div className="dashboard-home">
      <h1>Welcome Admin 🎉</h1>
      <p>Select a menu option from the sidebar to get started.</p>

      <div className="dashboard-cards">
        <div className="dashboard-card">👨‍🏫 Lecturers</div>
        <div className="dashboard-card">👨‍🎓 Students</div>
        <div className="dashboard-card">➕ Register Lecturer</div>
      </div>
    </div>
  );
}

export default DashboardHome;
