import React, { useState, useEffect } from "react";
import { db } from "../firebase";
import { collection, getDocs, query, where } from "firebase/firestore";
import "./StudentsDashboard.css";

function StudentsDashboard() {
  const [department, setDepartment] = useState("");
  const [search, setSearch] = useState("");
  const [students, setStudents] = useState([]);
  const [filtered, setFiltered] = useState([]);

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
    "Science Lab Tech",
    "Sociology",
  ];

  // Fetch students for selected department
  useEffect(() => {
    const fetchStudents = async () => {
      if (!department) return;

      const q = query(
        collection(db, "students"),
        where("department", "==", department)
      );
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setStudents(data);
      setFiltered(data);
    };

    fetchStudents();
  }, [department]);

  // Filter by name, regNumber, or level
  useEffect(() => {
    const filteredData = students.filter((stu) => {
      const searchLower = search.toLowerCase();
      return (
        stu.name.toLowerCase().includes(searchLower) ||
        (stu.regNumber && stu.regNumber.toLowerCase().includes(searchLower)) ||
        (stu.level && stu.level.toLowerCase().includes(searchLower)) ||
        (stu.phone && stu.phone.toLowerCase().includes(searchLower))
      );
    });
    setFiltered(filteredData);
  }, [search, students]);

  return (
    <div className="students-dashboard">
      <h2>👨‍🎓 Students Dashboard</h2>

      <div className="controls">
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

        {department && (
          <input
            type="text"
            placeholder="Search by name, reg no, phone, or level..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        )}
      </div>

      <div className="student-list">
        {filtered.length === 0 && department && <p>No students found.</p>}
        {filtered.map((stu) => (
          <div className="student-card" key={stu.id}>
            {/* Profile Picture */}
            {stu.profilePicURL ? (
              <img
                src={stu.profilePicURL}
                alt={`${stu.name}'s profile`}
                className="student-pic"
              />
            ) : (
              <div className="student-pic placeholder">No Image</div>
            )}

            <div className="student-info">
              <p><strong>{stu.name}</strong></p>
              <p>Reg No: {stu.regNumber}</p>
              <p>Level: {stu.level}</p>
              <p>Department: {stu.department}</p>
              <p>Phone: {stu.phone || "N/A"}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default StudentsDashboard;
