import React, { useState } from "react";
import "./CourseOutlines.css";

export default function CourseOutlines() {
  const [department, setDepartment] = useState("");
  const [level, setLevel] = useState("");

  // Example course outlines (PDFs or Docs)
  const outlines = {
    "Computer Science": {
      ND1: [
        { code: "COM 111", title: "Introduction to Computing", file: "/outlines/CS/ND1/COM111.pdf" },
        { code: "COM 112", title: "Basic Programming", file: "/outlines/CS/ND1/COM112.pdf" },
      ],
      ND2: [
        { code: "COM 221", title: "Data Structures", file: "/outlines/CS/ND2/COM221.pdf" },
        { code: "COM 222", title: "Operating Systems", file: "/outlines/CS/ND2/COM222.pdf" },
      ],
    },
    Accountancy: {
      ND1: [
        { code: "ACC 101", title: "Principles of Accounting I", file: "/outlines/ACC/ND1/ACC101.pdf" },
      ],
    },
  };

  const departments = Object.keys(outlines);
  const levels = ["ND1", "ND2", "HND1", "HND2"];

  return (
    <div className="course-outlines">
      {/* Hero */}
      <section className="outlines-hero">
        <div className="overlay">
          <h2>📚 Course Outlines & Curriculum</h2>
          <p>Select your department and level to view/download course outlines.</p>
        </div>
      </section>

      {/* Form */}
      <section className="outline-form container">
        <div className="form-group">
          <label>Department</label>
          <select value={department} onChange={(e) => setDepartment(e.target.value)}>
            <option value="">-- Select Department --</option>
            {departments.map((dept, idx) => (
              <option key={idx} value={dept}>{dept}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Level</label>
          <select value={level} onChange={(e) => setLevel(e.target.value)}>
            <option value="">-- Select Level --</option>
            {levels.map((lvl, idx) => (
              <option key={idx} value={lvl}>{lvl}</option>
            ))}
          </select>
        </div>
      </section>

      {/* Display Outlines */}
      <section className="outline-display container">
        {department && level && outlines[department]?.[level] ? (
          <ul>
            {outlines[department][level].map((course, idx) => (
              <li key={idx}>
                <span className="course-code">{course.code}</span>
                <span className="course-title">{course.title}</span>
                <a href={course.file} target="_blank" rel="noreferrer" className="download-btn">
                  View / Download
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="info">⚠️ Please select department and level.</p>
        )}
      </section>
    </div>
  );
}
