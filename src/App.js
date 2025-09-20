// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Academics from "./pages/Academics";
import Register from "./pages/Register";
import Contact from "./pages/Contact";
import CheckResult from "./pages/CheckResult";
import AdminLogin from "./pages/AdminLogin";

import ProtectedRoute from "./components/ProtectedRoute";   // ✅ wrapper for admin
import ProtectedUploadRoute from "./components/ProtectedUploadRoute"; // ✅ wrapper for upload
import AdminDashboard from "./pages/AdminDashboard";        
import LecturersDashboard from "./pages/LecturersDashboard"; 
import StudentsPage from "./pages/StudentsDashboard";             
import LecturerRegistration from "./pages/LecturerRegistration"; 
import DashboardHome from "./pages/DashboardHome";

import UploadResultLogin from "./pages/UploadResultLogin";   // ✅ new
import UploadResult from "./pages/UploadResult";             // ✅ new

// ✅ newly added pages
import PastQuestions from "./pages/PastQuestions";
import CourseOutlines from "./pages/CourseOutlines";
import AcademicCalendar from "./pages/AcademicCalendar";
import ExaminationGuidelines from "./pages/ExaminationGuidelines";
import ELibrary from "./pages/ELibrary";

// Layout wrapper to hide Navbar/Footer on admin dashboard routes (not login)
function AppLayout({ children }) {
  const location = useLocation();

  // Hide Navbar/Footer only on real admin dashboard pages
  const isAdminDashboard =
    location.pathname.startsWith("/adminDashboard") && location.pathname !== "/adminLogin";

  return (
    <>
      {!isAdminDashboard && <Navbar />}
      {children}
      {!isAdminDashboard && <Footer />}
    </>
  );
}

function App() {
  return (
    <Router>
      <AppLayout>
        <Routes>
          {/* 🌍 Public routes */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/academics" element={<Academics />} />
          <Route path="/register" element={<Register />} />
          <Route path="/checkResult" element={<CheckResult />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/adminLogin" element={<AdminLogin />} />

          {/* 📘 Academic resource routes */}
          <Route path="/past-questions" element={<PastQuestions />} />
          <Route path="/course-outlines" element={<CourseOutlines />} />
          <Route path="/academic-calendar" element={<AcademicCalendar />} />
          <Route path="/exam-guidelines" element={<ExaminationGuidelines />} />
          <Route path="/elibrary" element={<ELibrary />} />

          {/* 🔒 Admin Dashboard with nested routes */}
          <Route
            path="/adminDashboard"
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            }
          >
            <Route index element={<DashboardHome />} />
            <Route path="lecturers" element={<LecturersDashboard />} />
            <Route path="students" element={<StudentsPage />} />
            <Route path="lecturer-registration" element={<LecturerRegistration />} />
          </Route>

          {/* 🔒 Strict Upload Result flow */}
          <Route path="/uploadResultLogin" element={<UploadResultLogin />} />
          <Route
            path="/admin/upload-result"
            element={
              <ProtectedUploadRoute>
                <UploadResult />
              </ProtectedUploadRoute>
            }
          />
        </Routes>
      </AppLayout>
    </Router>
  );
}

export default App;
