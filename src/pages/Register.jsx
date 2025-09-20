import React, { useState } from "react";
import { db } from "../firebase";
import { collection, addDoc, query, where, getDocs } from "firebase/firestore";
import "./Register.css";

export default function Register() {
  const [formData, setFormData] = useState({
    name: "",
    department: "",
    level: "",
    email: "",
    phone: "",
    regNumberYear: "",
    regNumberSuffix: "",
    profilePicPath: "",
  });

  const [regNumberPrefix, setRegNumberPrefix] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const departments = [
    { name: "Accounting", code: "ACC" },
    { name: "Biology", code: "BIO" },
    { name: "Business Administration", code: "BA" },
    { name: "Chemistry", code: "CHE" },
    { name: "Computer Science", code: "CS" },
    { name: "Economics", code: "ECO" },
    { name: "Engineering", code: "ENGR" },
    { name: "English", code: "ENG" },
    { name: "Geography", code: "GEO" },
    { name: "History", code: "HIS" },
    { name: "Law", code: "LAW" },
    { name: "Marketing", code: "MKT" },
    { name: "Mass Communication", code: "MAC" },
    { name: "Mathematics", code: "MAT" },
    { name: "Nursing", code: "NUR" },
    { name: "Physics", code: "PHY" },
    { name: "Political Science", code: "POL" },
    { name: "Psychology", code: "PSY" },
    { name: "Science Lab Tech", code: "SLT" },
    { name: "Sociology", code: "SOC" },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "department") {
      setFormData({ ...formData, department: value });
      const dept = departments.find((d) => d.name === value);
      setRegNumberPrefix(dept ? `IMT/${dept.code}` : "");
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const normalizeRegNumber = (prefix, year, suffix) => {
    // Uppercase everything
    prefix = prefix.toUpperCase();
    year = year.toUpperCase();

    // Ensure year starts with N or H (ND/HND)
    if (!/^[NH]\d{4}$/i.test(year)) {
      return null;
    }

    // Validate suffix "batch/regNo"
    const match = suffix.match(/^(\d{1,2})\/(\d{1,3})$/);
    if (!match) return null;

    const batch = match[1];
    let regNum = match[2].padStart(3, "0"); // always 3 digits

    // Final normalized reg no
    return `${prefix}/${year}/${batch}/${regNum}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const { name, department, level, regNumberYear, regNumberSuffix, profilePicPath } = formData;

    if (!name || !department || !level || !regNumberYear || !regNumberSuffix || !profilePicPath) {
      setMessage("❌ All fields including profile picture path are required.");
      setLoading(false);
      return;
    }

    const fullRegNumber = normalizeRegNumber(regNumberPrefix, regNumberYear, regNumberSuffix);

    if (!fullRegNumber) {
      setMessage("❌ Invalid Reg No format. Example: IMT/CS/N2023/0/001");
      setLoading(false);
      return;
    }

    try {
      // Check if reg number already exists (case-insensitive)
      const q = query(collection(db, "students"), where("regNumber", "==", fullRegNumber));
      const snapshot = await getDocs(q);
      if (!snapshot.empty) {
        setMessage("❌ Registration number already exists.");
        setLoading(false);
        return;
      }

      await addDoc(collection(db, "students"), {
        name,
        department,
        level,
        email: formData.email,
        phone: formData.phone,
        regNumber: fullRegNumber, // always stored normalized
        profilePicURL: `/${profilePicPath}`,
        createdAt: new Date(),
      });

      setMessage(`✅ Registration successful! Reg No: ${fullRegNumber}`);
      setFormData({
        name: "",
        department: "",
        level: "",
        email: "",
        phone: "",
        regNumberYear: "",
        regNumberSuffix: "",
        profilePicPath: "",
      });
      setRegNumberPrefix("");
    } catch (error) {
      console.error(error);
      setMessage("❌ Error registering student. Try again.");
    }

    setLoading(false);
  };

  return (
    <div className="register-page">
      <h2>📝 Student Registration</h2>
      <form className="register-form" onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} required />

        <select name="department" value={formData.department} onChange={handleChange} required>
          <option value="">Select Department</option>
          {departments.map((dept, index) => (
            <option key={index} value={dept.name}>
              {dept.name}
            </option>
          ))}
        </select>

        <select name="level" value={formData.level} onChange={handleChange} required>
          <option value="">Select Level</option>
          <option value="ND1">ND1</option>
          <option value="ND2">ND2</option>
          <option value="HND1">HND1</option>
          <option value="HND2">HND2</option>
        </select>

        <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} />

        <input type="tel" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} />

        <div className="reg-number-group">
          <input type="text" value={regNumberPrefix} readOnly className="reg-prefix" />
          <input
            type="text"
            name="regNumberYear"
            placeholder="Enter Year e.g. N2023 or H2024"
            value={formData.regNumberYear}
            onChange={handleChange}
            required
            className="reg-year"
          />
          <input
            type="text"
            name="regNumberSuffix"
            placeholder="0/001"
            value={formData.regNumberSuffix}
            onChange={handleChange}
            required
            className="reg-suffix"
          />
        </div>

        <input
          type="text"
          name="profilePicPath"
          placeholder="Enter image path e.g. student/dimma.jpg"
          value={formData.profilePicPath}
          onChange={handleChange}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Registering..." : "Register"}
        </button>
      </form>

      {message && <p className="message">{message}</p>}
    </div>
  );
}
