// src/pages/CheckResult.jsx
import React, { useState, useRef } from "react";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";
import "./CheckResult.css";

function CheckResult() {
  const [department, setDepartment] = useState("");
  const [level, setLevel] = useState("");
  const [semester, setSemester] = useState("");
  const [regNumber, setRegNumber] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const resultRef = useRef();

  // ✅ Departments in alphabetical order
  const DEPARTMENTS = [
    "Accounting",
    "Agricultural Engineering",
    "Banking & Finance",
    "Biochemistry",
    "Business Administration",
    "Chemical Engineering",
    "Civil Engineering",
    "Computer Engineering",
    "Computer Science",
    "Electrical Engineering",
    "Estate Management",
    "Food Science",
    "Hospitality Management",
    "Insurance",
    "Marketing",
    "Mass Communication",
    "Mechanical Engineering",
    "Office Technology Management",
    "Public Administration",
    "Quantity Surveying",
    "Science Laboratory Technology",
    "Statistics",
    "Surveying & Geoinformatics",
    "Urban & Regional Planning",
  ].sort();

  const LEVELS = ["ND1", "ND2", "HND1", "HND2"];
  const SEMESTERS = ["First Semester", "Second Semester"];

  // ✅ Grading system
  const calculateGrade = (total) => {
    if (total >= 75) return "A";
    if (total >= 70) return "AB";
    if (total >= 65) return "B";
    if (total >= 60) return "BC";
    if (total >= 55) return "C";
    if (total >= 50) return "CD";
    if (total >= 45) return "D";
    if (total >= 40) return "E";
    return "F";
  };

  // ✅ Grade points
  const gradeToPoint = (grade) => {
    switch (grade) {
      case "A": return 5;
      case "AB": return 4.5;
      case "B": return 4;
      case "BC": return 3.5;
      case "C": return 3;
      case "CD": return 2.5;
      case "D": return 2;
      case "E": return 1;
      case "F": return 0;
      default: return 0;
    }
  };

  // ✅ Grade colors
  const gradeStyle = (g) => {
    switch (g) {
      case "A": return { color: "green", fontWeight: "bold" };
      case "AB": return { color: "darkgreen", fontWeight: "bold" };
      case "B": return { color: "blue", fontWeight: "bold" };
      case "BC": return { color: "darkblue", fontWeight: "bold" };
      case "C": return { color: "orange", fontWeight: "bold" };
      case "CD": return { color: "darkorange", fontWeight: "bold" };
      case "D": return { color: "brown", fontWeight: "bold" };
      case "E": return { color: "purple", fontWeight: "bold" };
      case "F": return { color: "red", fontWeight: "bold" };
      default: return {};
    }
  };

  // ✅ Fetch result
  const handleSearch = async () => {
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const querySnapshot = await getDocs(collection(db, "results"));
      const allResults = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      const studentResult = allResults.find(
        (r) =>
          r.studentReg?.toLowerCase() === regNumber.toLowerCase() &&
          r.department === department &&
          r.level === level &&
          r.semester === semester
      );

      if (!studentResult) {
        setError("❌ No result found. Please check your inputs.");
      } else {
        // ✅ Recalculate grades, QP, GPA, Remark
        let totalUnits = 0;
        let totalQP = 0;
        let fCount = 0;

        const coursesWithGrades = studentResult.courses.map((c) => {
          const total = Number(c.assignment) + Number(c.quiz) + Number(c.exam);
          const grade = calculateGrade(total);
          const gp = gradeToPoint(grade);
          const unit = Number(c.unit || 3); // default 3 units
          const qp = gp * unit;

          if (grade === "F") fCount++;

          totalUnits += unit;
          totalQP += qp;

          return { ...c, total, grade, qp, unit };
        });

        const gpa = totalUnits > 0 ? (totalQP / totalUnits).toFixed(2) : 0;

        let remark = "Pass";
        if (fCount >= 5) {
          remark = "Probation";
        } else if (fCount > 0) {
          remark = `R${fCount}`;
        }

        setResult({
          ...studentResult,
          courses: coursesWithGrades,
          totalQP,
          gpa,
          remark,
        });
      }
    } catch (err) {
      console.error(err);
      setError("❌ Error fetching result. Try again.");
    }

    setLoading(false);
  };

  // ✅ Print function
  const handlePrint = () => {
    if (resultRef.current) {
      window.print();
    }
  };

  return (
    <div className="check-result-container">
      <h2>📘 University Result Checker</h2>

      <div className="search-box">
        <select value={department} onChange={(e) => setDepartment(e.target.value)}>
          <option value="">-- Select Department --</option>
          {DEPARTMENTS.map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>

        <select
          value={level}
          onChange={(e) => setLevel(e.target.value)}
          disabled={!department}
        >
          <option value="">-- Select Level --</option>
          {LEVELS.map((lvl) => (
            <option key={lvl} value={lvl}>{lvl}</option>
          ))}
        </select>

        <select
          value={semester}
          onChange={(e) => setSemester(e.target.value)}
          disabled={!level}
        >
          <option value="">-- Select Semester --</option>
          {SEMESTERS.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>

        <input
          type="text"
          placeholder="Enter Reg Number"
          value={regNumber}
          onChange={(e) => setRegNumber(e.target.value)}
          disabled={!semester}
        />

        <button onClick={handleSearch} disabled={!regNumber}>
          🔍 Check Result
        </button>
      </div>

      {loading && <p>Loading result...</p>}
      {error && <p className="not-found">{error}</p>}

      {result && (
        <div className="result-card" ref={resultRef}>
          <h3>{result.studentName}</h3>
          <p><strong>Reg No:</strong> {result.studentReg}</p>
          <p><strong>Department:</strong> {result.department}</p>
          <p><strong>Level:</strong> {result.level}</p>
          <p><strong>Semester:</strong> {result.semester}</p>

          <div className="table-wrapper">
            <table className="result-table">
              <thead>
                <tr>
                  <th>Course</th>
                  <th>Unit</th>
                  <th>Assignment</th>
                  <th>Quiz</th>
                  <th>Exam</th>
                  <th>Total</th>
                  <th>Grade</th>
                  <th>QP</th>
                </tr>
              </thead>
              <tbody>
                {result.courses?.map((c, i) => (
                  <tr key={i}>
                    <td>{c.course}</td>
                    <td>{c.unit}</td>
                    <td>{c.assignment}</td>
                    <td>{c.quiz}</td>
                    <td>{c.exam}</td>
                    <td>{c.total}</td>
                    <td style={gradeStyle(c.grade)}>{c.grade}</td>
                    <td>{c.qp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="summary">
            <p><strong>Total CQP:</strong> {result.totalQP}</p>
            <p><strong>GPA:</strong> {result.gpa}</p>
            <p><strong>Remark:</strong> {result.remark}</p>
          </div>

          <button className="print-btn" onClick={handlePrint}>
            🖨️ Print / Save as PDF
          </button>
        </div>
      )}
    </div>
  );
}

export default CheckResult;
