import React, { useState, useEffect } from "react";
import { db } from "../firebase";
import {
  collection,
  getDocs,
  doc,
  getDoc,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import "./UploadResult.css";

function UploadResult() {
  const [students, setStudents] = useState([]);
  const [department, setDepartment] = useState("");
  const [level, setLevel] = useState("");
  const [semester, setSemester] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [studentName, setStudentName] = useState("");
  const [studentReg, setStudentReg] = useState("");
  const [studentLevel, setStudentLevel] = useState("");
  const [courses, setCourses] = useState([
    {
      course: "",
      unit: "", // ✅ Added Credit Unit field
      assignment: "",
      quiz: "",
      exam: "",
      total: 0,
      grade: "",
      qp: 0,
    },
  ]);
  const [showPreview, setShowPreview] = useState(false);
  const [existingResults, setExistingResults] = useState([]);
  const [studentId, setStudentId] = useState(null);

  // ✅ Department Options
  const DEPARTMENT_OPTIONS = [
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

  const LEVEL_OPTIONS = ["ND1", "ND2", "HND1", "HND2"];
  const SEMESTER_OPTIONS = ["First Semester", "Second Semester"];

  // Fetch students
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "students"));
        const list = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setStudents(list);
      } catch (error) {
        console.error("Error fetching students:", error);
      }
    };
    fetchStudents();
  }, []);

  // Fetch existing results
  const fetchExistingResults = async (sId) => {
    try {
      const resultDoc = await getDoc(doc(db, "results", sId));
      if (resultDoc.exists()) {
        const fixedResults = (resultDoc.data().courses || []).map((c) => ({
          course: c.course,
          unit: c.unit ?? "", // ✅ Keep saved credit unit
          assignment: c.assignment ?? "-",
          quiz: c.quiz ?? "-",
          exam: c.exam ?? "-",
          total: c.total ?? 0,
          grade: c.grade ?? "-",
          qp: c.qp ?? 0,
        }));
        setExistingResults(fixedResults);
      } else {
        setExistingResults([]);
      }
    } catch (error) {
      console.error("Error fetching results:", error);
    }
  };

  // ✅ Filter students
  const filteredStudents = students
    .filter(
      (s) =>
        (!department || s.department === department) &&
        (!level || s.level === level) &&
        (s.regNumber?.toLowerCase().includes(searchTerm.toLowerCase()) || "")
    )
    .sort((a, b) => a.regNumber.localeCompare(b.regNumber));

  // Grading logic
  const grade = (score) => {
    if (score >= 75) return "A";
    if (score >= 70) return "AB";
    if (score >= 65) return "B";
    if (score >= 60) return "BC";
    if (score >= 55) return "C";
    if (score >= 50) return "CD";
    if (score >= 45) return "D";
    if (score >= 40) return "E";
    return "F";
  };

  // Grade Point
  const gradePoint = (g) => {
    switch (g) {
      case "A":
        return 5;
      case "AB":
        return 4.5;
      case "B":
        return 4;
      case "BC":
        return 3.5;
      case "C":
        return 3;
      case "CD":
        return 2.5;
      case "D":
        return 2;
      case "E":
        return 1;
      case "F":
        return 0;
      default:
        return 0;
    }
  };

  // ✅ Recalculate row with Unit
  const recalcRow = (row) => {
    const unit = parseInt(row.unit || 0, 10);
    const assignment = Math.min(20, Math.max(0, parseInt(row.assignment || 0, 10)));
    const quiz = Math.min(20, Math.max(0, parseInt(row.quiz || 0, 10)));
    const exam = Math.min(60, Math.max(0, parseInt(row.exam || 0, 10)));
    const total = assignment + quiz + exam;
    const g = grade(total);
    const gp = gradePoint(g);
    const qp = gp * unit; // ✅ QP = GP × Credit Unit
    return { ...row, unit, assignment, quiz, exam, total, grade: g, qp };
  };

  const handleMarksChange = (index, field, value) => {
    setCourses((prev) => {
      const next = [...prev];
      next[index] = recalcRow({ ...next[index], [field]: value });
      return next;
    });
  };

  const handleCourseChange = (index, field, value) => {
    setCourses((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], [field]: value };
      return next;
    });
  };

  const handleAddCourse = () => {
    setCourses((prev) => [
      ...prev,
      {
        course: "",
        unit: "",
        assignment: "",
        quiz: "",
        exam: "",
        total: 0,
        grade: "",
        qp: 0,
      },
    ]);
  };

  const handleRemoveRow = (index) => {
    setCourses((prev) =>
      prev.length === 1 ? prev : prev.filter((_, i) => i !== index)
    );
  };

  // ✅ Delete course from Firestore
  const handleRemovePreview = async (index) => {
    if (!studentId) {
      alert("⚠️ Please select a student first.");
      return;
    }

    try {
      const resultRef = doc(db, "results", studentId);
      const resultSnap = await getDoc(resultRef);

      if (resultSnap.exists()) {
        let updatedCourses = [...existingResults];
        updatedCourses.splice(index, 1);

        await updateDoc(resultRef, {
          courses: updatedCourses,
        });

        setExistingResults(updatedCourses);
        alert("✅ Course deleted successfully");
      }
    } catch (error) {
      console.error("Error deleting course:", error);
      alert("❌ Error deleting course. Try again.");
    }
  };

  // ✅ Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!semester) {
      alert("⚠️ Please select a semester.");
      return;
    }

    if (courses.some((c) => !c.course || !c.unit)) {
      alert("⚠️ Please enter course code and credit unit for every row.");
      return;
    }

    try {
      const sId = students.find((s) => s.regNumber === studentReg)?.id;
      if (!sId) {
        alert("⚠️ Please select a student before uploading.");
        return;
      }
      setStudentId(sId);

      const resultRef = doc(db, "results", sId);
      const resultSnap = await getDoc(resultRef);
      const newCourses = courses.map(recalcRow);

      let updatedCourses = [];

      if (resultSnap.exists()) {
        const prevData = resultSnap.data();
        const prevCourses = prevData.courses || [];

        updatedCourses = [...prevCourses];
        newCourses.forEach((newC) => {
          const idx = updatedCourses.findIndex(
            (c) => c.course.trim().toLowerCase() === newC.course.trim().toLowerCase()
          );
          if (idx !== -1) {
            updatedCourses[idx] = newC;
          } else {
            updatedCourses.push(newC);
          }
        });

        await updateDoc(resultRef, {
          studentName,
          studentReg,
          studentLevel,
          department,
          level,
          semester,
          courses: updatedCourses,
        });
      } else {
        updatedCourses = newCourses;
        await setDoc(resultRef, {
          studentName,
          studentReg,
          studentLevel,
          department,
          level,
          semester,
          courses: updatedCourses,
        });
      }

      alert("✅ Result Uploaded Successfully");

      await fetchExistingResults(sId);

      setCourses([
        {
          course: "",
          unit: "",
          assignment: "",
          quiz: "",
          exam: "",
          total: 0,
          grade: "",
          qp: 0,
        },
      ]);
      setShowPreview(false);
    } catch (error) {
      console.error("Error uploading result:", error);
      alert("❌ Error uploading result. Please try again.");
    }
  };

  const mergedResults = [
    ...existingResults,
    ...courses.filter((c) => c.course).map(recalcRow),
  ];

  const totalUnits = mergedResults.reduce((sum, r) => sum + (r.unit || 0), 0);
  const totalQP = mergedResults.reduce((sum, r) => sum + (r.qp || 0), 0);
  const GPA = totalUnits > 0 ? (totalQP / totalUnits).toFixed(2) : 0;

  // Remarks
  const fCount = mergedResults.filter((r) => r.grade === "F").length;
  let remark = "PASS";
  if (fCount > 0 && fCount < 5) {
    remark = `R${fCount}`;
  } else if (fCount >= 5) {
    remark = "PROBATION";
  }

  const gradeStyle = (g) => {
    switch (g) {
      case "A":
      case "AB":
        return { color: "green", fontWeight: "bold" };
      case "B":
      case "BC":
        return { color: "blue", fontWeight: "bold" };
      case "C":
      case "CD":
        return { color: "orange", fontWeight: "bold" };
      case "D":
        return { color: "darkorange", fontWeight: "bold" };
      case "E":
        return { color: "brown", fontWeight: "bold" };
      case "F":
        return { color: "red", fontWeight: "bold" };
      default:
        return {};
    }
  };

  return (
    <div className="upload-container">
      <h2>📊 Upload Student Result</h2>

      {/* Department + Level + Semester */}
      <select value={department} onChange={(e) => setDepartment(e.target.value)}>
        <option value="">-- Select Department --</option>
        {DEPARTMENT_OPTIONS.map((d) => (
          <option key={d} value={d}>
            {d}
          </option>
        ))}
      </select>

      <select value={level} onChange={(e) => setLevel(e.target.value)}>
        <option value="">-- Select Level --</option>
        {LEVEL_OPTIONS.map((lvl) => (
          <option key={lvl} value={lvl}>
            {lvl}
          </option>
        ))}
      </select>

      <select value={semester} onChange={(e) => setSemester(e.target.value)}>
        <option value="">-- Select Semester --</option>
        {SEMESTER_OPTIONS.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>

      {/* Search by Reg Number */}
      <input
        type="text"
        placeholder="Search by Reg Number..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
        disabled={!department || !level || !semester}
      />

      {searchTerm && (
        <div className="search-results">
          {filteredStudents.length > 0 ? (
            filteredStudents.map((s) => (
              <div
                key={s.id}
                className="search-item"
                onClick={() => {
                  setStudentName(s.fullName || s.name || "");
                  setStudentReg(s.regNumber || "");
                  setStudentLevel(s.level || "");
                  setStudentId(s.id);
                  fetchExistingResults(s.id);
                  setSearchTerm("");
                }}
              >
                {s.regNumber} - {s.fullName || s.name} ({s.department}, {s.level})
              </div>
            ))
          ) : (
            <p className="no-result">No student found</p>
          )}
        </div>
      )}

      {/* Upload Form */}
      <form onSubmit={handleSubmit} className="upload-form">
        <input type="text" placeholder="Reg Number" value={studentReg} readOnly />
        <input type="text" placeholder="Student Name" value={studentName} readOnly />
        <input type="text" placeholder="Level" value={studentLevel} readOnly />
        <input type="text" placeholder="Semester" value={semester} readOnly />

        <table className="upload-table">
          <thead>
            <tr>
              <th>Course Code</th>
              <th>Unit</th> {/* ✅ New column */}
              <th>Assignment (20)</th>
              <th>Quiz (20)</th>
              <th>Exam (60)</th>
              <th>Total</th>
              <th>Grade</th>
              <th>QP</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {courses.map((c, index) => (
              <tr key={index}>
                <td>
                  <input
                    type="text"
                    placeholder="Enter Course Code"
                    value={c.course}
                    onChange={(e) =>
                      handleCourseChange(index, "course", e.target.value)
                    }
                    required
                  />
                </td>
                <td>
                  <input
                    type="number"
                    placeholder="Unit"
                    value={c.unit}
                    onChange={(e) =>
                      handleCourseChange(index, "unit", e.target.value)
                    }
                    required
                    min="1"
                    max="6"
                  />
                </td>
                <td>
                  <input
                    type="number"
                    placeholder="0-20"
                    value={c.assignment}
                    onChange={(e) =>
                      handleMarksChange(index, "assignment", e.target.value)
                    }
                    required
                    min="0"
                    max="20"
                  />
                </td>
                <td>
                  <input
                    type="number"
                    placeholder="0-20"
                    value={c.quiz}
                    onChange={(e) =>
                      handleMarksChange(index, "quiz", e.target.value)
                    }
                    required
                    min="0"
                    max="20"
                  />
                </td>
                <td>
                  <input
                    type="number"
                    placeholder="0-60"
                    value={c.exam}
                    onChange={(e) =>
                      handleMarksChange(index, "exam", e.target.value)
                    }
                    required
                    min="0"
                    max="60"
                  />
                </td>
                <td>{c.total}</td>
                <td style={gradeStyle(c.grade)}>{c.grade}</td>
                <td>{c.qp}</td>
                <td>
                  <button
                    type="button"
                    className="row-del-btn"
                    onClick={() => handleRemoveRow(index)}
                  >
                    ❌
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <button type="button" onClick={handleAddCourse} className="add-btn">
          ➕ Add Another Course
        </button>
        <button
          type="button"
          className="preview-btn"
          onClick={() => setShowPreview((v) => !v)}
          disabled={!studentReg}
        >
          {showPreview ? "Hide Preview" : "Preview Result"}
        </button>
        <button type="submit" className="submit-btn">
          ✅ Upload Result
        </button>
      </form>

      {/* Preview */}
      {showPreview && (
        <div>
          <h3 style={{ marginTop: 10 }}>Preview (All Results)</h3>
          <table className="preview-table">
            <thead>
              <tr>
                <th>Course Code</th>
                <th>Unit</th>
                <th>Assignment</th>
                <th>Quiz</th>
                <th>Exam</th>
                <th>Total</th>
                <th>Grade</th>
                <th>QP</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {mergedResults.map((r, i) => (
                <tr key={i}>
                  <td>{r.course}</td>
                  <td>{r.unit}</td>
                  <td>{r.assignment}</td>
                  <td>{r.quiz}</td>
                  <td>{r.exam}</td>
                  <td>{r.total}</td>
                  <td style={gradeStyle(r.grade)}>{r.grade}</td>
                  <td>{r.qp}</td>
                  <td>
                    <button
                      type="button"
                      className="row-del-btn"
                      onClick={() => handleRemovePreview(i)}
                    >
                      ❌
                    </button>
                  </td>
                </tr>
              ))}
              <tr style={{ fontWeight: "bold", background: "#f4f4f4" }}>
                <td colSpan="7">Total Units</td>
                <td colSpan="2">{totalUnits}</td>
              </tr>
              <tr style={{ fontWeight: "bold", background: "#f4f4f4" }}>
                <td colSpan="7">Total QP</td>
                <td colSpan="2">{totalQP}</td>
              </tr>
              <tr style={{ fontWeight: "bold", background: "#f4f4f4" }}>
                <td colSpan="7">GPA</td>
                <td colSpan="2">{GPA}</td>
              </tr>
              <tr style={{ fontWeight: "bold", background: "#f4f4f4" }}>
                <td colSpan="7">Remark</td>
                <td colSpan="2">{remark}</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default UploadResult;
