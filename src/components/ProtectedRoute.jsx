// src/components/ProtectedRoute.jsx
import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../firebase";

function ProtectedRoute({ children }) {
  const [user, loading] = useAuthState(auth);
  const location = useLocation();

  if (loading) {
    return <p>Loading...</p>; // 🔄 Show while Firebase checks auth
  }

  if (!user) {
    // Redirect to login and save the current page they wanted
    return <Navigate to="/adminLogin" state={{ from: location }} replace />;
  }

  return children;
}

export default ProtectedRoute;
