import React from "react";
import { Navigate } from "react-router-dom";

function UploadProtectedRoute({ children }) {
  const isUploadAuth = localStorage.getItem("uploadAuth") === "true";

  if (!isUploadAuth) {
    return <Navigate to="/uploadResultLogin" replace />;
  }

  return children;
}

export default UploadProtectedRoute;
