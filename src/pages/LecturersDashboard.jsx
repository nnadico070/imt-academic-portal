// src/pages/LecturersDashboard.jsx
import React, { useEffect, useState } from "react";
import "./LecturersDashboard.css";

function LecturersDashboard() {
  const [department, setDepartment] = useState("");
  const [search, setSearch] = useState("");
  const [lecturers, setLecturers] = useState([]);
  const [filteredLecturers, setFilteredLecturers] = useState([]);

  // ✅ Departments sorted alphabetically
  const departments = [
    "Accounting",
    "Biology",
    "Business Administration",
    "Chemistry",
    "Computer Science",
    "Economics",
    "Engineering",
    "English",
    "Geography",
    "History",
    "Law",
    "Marketing",
    "Mass Communication",
    "Mathematics",
    "Nursing",
    "Physics",
    "Political Science",
    "Psychology",
    "SLT",
    "Sociology",
  ];

  useEffect(() => {
    // Always fetch lecturers from localStorage
    const storedLecturers = JSON.parse(localStorage.getItem("lecturers")) || [];
    setLecturers(storedLecturers);

    // If department is selected, filter by department
    if (department) {
      setFilteredLecturers(
        storedLecturers.filter((lec) => lec.department === department)
      );
    } else {
      setFilteredLecturers(storedLecturers);
    }
  }, [department]);

  useEffect(() => {
    // Search filter
    const filtered = lecturers.filter(
      (lec) =>
        lec.name.toLowerCase().includes(search.toLowerCase()) &&
        (!department || lec.department === department)
    );
    setFilteredLecturers(filtered);
  }, [search, lecturers, department]);

  return (
    <div className="lecturers-dashboard">
      <h2>👨‍🏫 Lecturers Dashboard</h2>

      <div className="filters">
        <select
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        >
          <option value="">Select Department</option>
          {departments.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>

        <input
          type="text"
          placeholder="Search by lecturer name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="lecturers-list">
        {filteredLecturers.length === 0 ? (
          <p>No lecturers found.</p>
        ) : (
          filteredLecturers.map((lec) => (
            <div key={lec.id} className="lecturer-card">
              <img
                src={lec.profileURL}
                alt={lec.name}
                className="profile-pic"
              />
              <div className="lecturer-info">
                <p>
                  <strong>{lec.title}</strong> {lec.name}
                </p>
                <p>📞 {lec.phone}</p>
                <p>🏫 {lec.department}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default LecturersDashboard;
