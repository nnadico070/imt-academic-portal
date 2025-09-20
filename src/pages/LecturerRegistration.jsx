// src/pages/LecturerRegistration.jsx
import React, { useState } from "react";
import "./LecturerRegistration.css";

function LecturerRegistration() {
  const [title, setTitle] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [department, setDepartment] = useState("");
  const [profilePath, setProfilePath] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !name || !phone || !department || !profilePath) {
      setError("❌ All fields including profile picture path are required!");
      return;
    }

    try {
      // Get old lecturers from localStorage
      const storedLecturers = JSON.parse(localStorage.getItem("lecturers")) || [];

      // New lecturer object
      const newLecturer = {
        id: Date.now(),
        title,
        name,
        phone,
        department,
        profileURL: profilePath,
      };

      // Save new list
      const updatedLecturers = [...storedLecturers, newLecturer];
      localStorage.setItem("lecturers", JSON.stringify(updatedLecturers));

      setSuccess("✅ Lecturer registered successfully!");
      setTitle("");
      setName("");
      setPhone("");
      setDepartment("");
      setProfilePath("");
      setError("");
    } catch (err) {
      console.error(err);
      setError("❌ Something went wrong");
    }
  };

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

  return (
    <div className="lecturer-registration">
      <h2>➕ Register Lecturer</h2>
      <form onSubmit={handleSubmit}>
        <label>Title</label>
        <select value={title} onChange={(e) => setTitle(e.target.value)} required>
          <option value="">Select Title</option>
          <option value="Prof">Prof</option>
          <option value="Dr">Dr</option>
          <option value="Mr">Mr</option>
          <option value="Mrs">Mrs</option>
          <option value="Miss">Miss</option>
        </select>

        <label>Name</label>
        <input
          type="text"
          placeholder="Enter lecturer name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label>Phone Number</label>
        <input
          type="text"
          placeholder="Enter phone number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />

        <label>Department</label>
        <select value={department} onChange={(e) => setDepartment(e.target.value)} required>
          <option value="">Select Department</option>
          {departments.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>

        <label>Profile Picture Path</label>
        <input
          type="text"
          placeholder="e.g. lecturers/ceo.jpg"
          value={profilePath}
          onChange={(e) => setProfilePath(e.target.value)}
          required
        />

        {error && <p className="error">{error}</p>}
        {success && <p className="success">{success}</p>}

        <button type="submit">Register Lecturer</button>
      </form>
    </div>
  );
}

export default LecturerRegistration;
