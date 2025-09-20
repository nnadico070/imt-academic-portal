import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./UploadResultLogin.css";

function UploadResultLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // ✅ Only allowed upload admins
  const allowedAdmins = [
    { email: "uploadadmin@school.com", password: "StrictPassword123" },
    { email: "imtresult@gmail.com", password: "UltraSecure456" },
    // Add more admins here if needed
  ];

  const handleLogin = (e) => {
    e.preventDefault();

    // Check if passwords match
    if (password !== confirmPassword) {
      setError("❌ Passwords do not match!");
      return;
    }

    // Validate credentials
    const validAdmin = allowedAdmins.find(
      (admin) => admin.email === email && admin.password === password
    );

    if (validAdmin) {
      localStorage.setItem("uploadAuth", "true");
      navigate("/admin/upload-result");
    } else {
      setError("❌ Access denied! Wrong credentials.");
    }
  };

  return (
    <div className="upload-login-container">
      <form className="upload-login-form" onSubmit={handleLogin}>
        <h2>🔒 Upload Result Login</h2>

        {error && <p className="upload-login-error">{error}</p>}

        <input
          type="email"
          placeholder="Enter upload admin email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        {/* ✅ Password */}
        <div className="password-field">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter upload admin password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button
            type="button"
            className="toggle-btn"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "🙈 Hide" : "👁️ Show"}
          </button>
        </div>

        {/* ✅ Confirm Password */}
        <div className="password-field">
          <input
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Confirm password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
          <button
            type="button"
            className="toggle-btn"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
          >
            {showConfirmPassword ? "🙈 Hide" : "👁️ Show"}
          </button>
        </div>

        <button type="submit" className="upload-login-btn">
          Login & Continue
        </button>
      </form>
    </div>
  );
}

export default UploadResultLogin;
