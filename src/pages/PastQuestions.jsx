import React, { useState } from "react";
import "./PastQuestions.css";

export default function PastQuestions() {
  const [department, setDepartment] = useState("");
  const [level, setLevel] = useState("");
  const [semester, setSemester] = useState("");

  // All past questions mapped manually
  const pastQuestions = {
    // ✅ This is for Accountancy
    Accountancy: {
      ND1: {
        First: [
          { name: "ACC 101", url: "/past-questions/Accountancy/ND1/First/pq1.jpg" },
          { name: "ACC 102", url: "/past-questions/Accountancy/ND1/First/pq2.jpg" },
          { name: "ACC 103", url: "/past-questions/Accountancy/ND1/First/pq3.jpg" },
        ],
        Second: [
          { name: "ACC 201", url: "/past-questions/Accountancy/ND1/Second/pq1.jpg" },
          { name: "ACC 202", url: "/past-questions/Accountancy/ND1/Second/pq2.jpg" },
        ],
      },
      ND2: {
        First: [{ name: "ACC 211", url: "/past-questions/Accountancy/ND2/First/pq1.jpg" }],
        Second: [{ name: "ACC 212", url: "/past-questions/Accountancy/ND2/Second/pq1.jpg" }],
      },
    },

    // ✅ This is for Business Administration
    "Business Administration": {
      ND1: {
        First: [
          { name: "BUS 101", url: "/past-questions/Business-Administration/ND1/First/pq1.jpg" },
          { name: "BUS 102", url: "/past-questions/Business-Administration/ND1/First/pq2.jpg" },
        ],
        Second: [
          { name: "BUS 201", url: "/past-questions/Business-Administration/ND1/Second/pq1.jpg" },
        ],
      },
      ND2: {
        First: [{ name: "BUS 211", url: "/past-questions/Business-Administration/ND2/First/pq1.jpg" }],
        Second: [{ name: "BUS 212", url: "/past-questions/Business-Administration/ND2/Second/pq1.jpg" }],
      },
    },

    // ✅ This is for Computer Science
    "Computer Science": {
      ND1: {
        First: [
         { name: "COM 101", url: "/past-questions/Computer Science/Nd1/First/Com 101.jpg" },
          { name: "COM 112", url: "/past-questions/Computer Science/Nd1/First/Com 112.jpg" },
           { name: "COM 113", url: "/past-questions/Computer Science/Nd1/First/Com 113.jpg" },
          { name: "MTH 111", url: "/past-questions/Computer Science/Nd1/First/Mth 111.jpg" },
           { name: "MTH 112B", url: "/past-questions/Computer Science/Nd1/First/Mth 112B.jpg" },
          { name: "STA 111", url: "/past-questions/Computer Science/Nd1/First/Sta 111.jpg" },
           { name: "STA 111 continunation", url: "/past-questions/Computer Science/Nd1/First/Sta 111 continuation.jpg" },
          { name: "STA 112", url: "/past-questions/Computer Science/Nd1/First/Sta 112.jpg" },
           { name: "STA 112 continuation", url: "/past-questions/Computer Science/Nd1/First/Sta 112 continuation.jpg" },
        
        ],
        Second: [
          { name: "COM 121", url: "/past-questions/Computer Science/Nd1/Second/Com 121.jpg" },
          { name: "COM 122", url: "/past-questions/Computer Science/Nd1/Second/Com 122.jpg" },
          { name: "COM 123", url: "/past-questions/Computer Science/Nd1/Second/Com 123.jpg" },
          { name: "COM 124", url: "/past-questions/Computer Science/Nd1/Second/Com 124.jpg" },
          { name: "COM 125", url: "/past-questions/Computer Science/Nd1/Second/Com 125.jpg" },
          { name: "COM 126", url: "/past-questions/Computer Science/Nd1/Second/Com 126.jpg" },
        ],
      },
      ND2: {
        First: [
          { name: "COM 201", url: "/past-questions/Computer-Science/ND2/First/pq1.jpg" },
        ],
        Second: [
          { name: "COM 221", url: "/past-questions/Computer Science/Nd2/Second/Com 221.jpg" },
          { name: "COM 223", url: "/past-questions/Computer Science/Nd2/Second/Com 223.jpg" },
          { name: "COM 224", url: "/past-questions/Computer Science/Nd2/Second/Com 224.jpg" },
          { name: "COM 225", url: "/past-questions/Computer Science/Nd2/Second/Com 225.jpg" },
          { name: "COM 226", url: "/past-questions/Computer Science/Nd2/Second/Com 226.jpg" },
        ],
      },
    },
    
     // ✅ This is for Computer Science
    "Computer Enginering": {
      ND1: {
        First: [
          { name: "COM 101", url: "/past-questions/Computer Science/Nd1/First/Com 101.jpg" },
          { name: "COM 112", url: "/past-questions/Computer Science/Nd1/First/Com 112.jpg" },
           { name: "COM 113", url: "/past-questions/Computer Science/Nd1/First/Com 113.jpg" },
          { name: "MTH 111", url: "/past-questions/Computer Science/Nd1/First/Mth 111.jpg" },
           { name: "MTH 112B", url: "/past-questions/Computer Science/Nd1/First/Mth 112B.jpg" },
          { name: "STA 111", url: "/past-questions/Computer Science/Nd1/First/Sta 111.jpg" },
           { name: "STA 111 continunation", url: "/past-questions/Computer Science/Nd1/First/Sta 111 continuation.jpg" },
          { name: "STA 112", url: "/past-questions/Computer Science/Nd1/First/Sta 112.jpg" },
           { name: "STA 112 continuation", url: "/past-questions/Computer Science/Nd1/First/Sta 112 continuation.jpg" },
        
        ],
        Second: [
          { name: "COM 121", url: "/past-questions/Computer Science/Nd1/Second/Com 121.jpg" },
          { name: "COM 122", url: "/past-questions/Computer Science/Nd1/Second/Com 122.jpg" },
          { name: "COM 123", url: "/past-questions/Computer Science/Nd1/Second/Com 123.jpg" },
          { name: "COM 124", url: "/past-questions/Computer Science/Nd1/Second/Com 124.jpg" },
          { name: "COM 125", url: "/past-questions/Computer Science/Nd1/Second/Com 125.jpg" },
          { name: "COM 126", url: "/past-questions/Computer Science/Nd1/Second/Com 126.jpg" },
        ],
      },
      ND2: {
        First: [
          { name: "COM 201", url: "/past-questions/Computer-Science/ND2/First/pq1.jpg" },
        ],
        Second: [
          { name: "COM 221", url: "/past-questions/Computer Science/Nd2/Second/Com 221.jpg" },
          { name: "COM 223", url: "/past-questions/Computer Science/Nd2/Second/Com 223.jpg" },
          { name: "COM 224", url: "/past-questions/Computer Science/Nd2/Second/Com 224.jpg" },
          { name: "COM 225", url: "/past-questions/Computer Science/Nd2/Second/Com 225.jpg" },
          { name: "COM 226", url: "/past-questions/Computer Science/Nd2/Second/Com 226.jpg" },
        ],
      },
    },


    // ✅ Add more departments below in the same structure
  };

  const departments = Object.keys(pastQuestions);
  const levels = ["ND1", "ND2", "HND1", "HND2"];
  const semesters = ["First", "Second"];

  // Render selected department + level + semester
  const renderPastQuestions = () => {
    if (!department || !level || !semester) return null;

    const files = pastQuestions[department]?.[level]?.[semester] || [];

    if (files.length === 0) {
      return <p className="info">⚠️ No past questions found for this selection.</p>;
    }

    return (
      <div>
        <h3>
          Showing Past Questions for {department} - {level} - {semester} Semester
        </h3>
        <div className="pq-grid">
          {files.map((file, idx) =>
            file.url.endsWith(".pdf") ? (
              <div key={idx} className="pq-card">
                <embed src={file.url} type="application/pdf" width="100%" height="200px" />
                <p className="pq-label">{file.name}</p>
                <a href={file.url} download className="download-btn">⬇ Download PDF</a>
              </div>
            ) : (
              <div key={idx} className="pq-card">
                <img src={file.url} alt={file.name} />
                <p className="pq-label">{file.name}</p>
                <a href={file.url} download className="download-btn">⬇ Download Image</a>
              </div>
            )
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="past-questions">
      {/* Hero */}
      <section className="pq-hero">
        <div className="overlay">
          <h2>📚 Past Questions</h2>
          <p>Select your department, level, and semester to access past questions.</p>
        </div>
      </section>

      {/* Form */}
      <section className="pq-form container">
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

        <div className="form-group">
          <label>Semester</label>
          <select value={semester} onChange={(e) => setSemester(e.target.value)}>
            <option value="">-- Select Semester --</option>
            {semesters.map((sem, idx) => (
              <option key={idx} value={sem}>{sem}</option>
            ))}
          </select>
        </div>
      </section>

      {/* Display Past Questions */}
      <section className="pq-display container">{renderPastQuestions()}</section>
    </div>
  );
}
