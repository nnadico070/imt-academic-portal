// src/pages/Academics.jsx
import React from "react";
import { Link } from "react-router-dom";
import "./Academics.css";

export default function Academics() {
  return (
    <div className="academics">
      {/* Hero Section */}
      <section className="academics-hero">
        <div className="overlay">
          <h2>Academics at IMT</h2>
          <p>
            Access academic resources, semester timetables, and notices from the
            administration.
          </p>
        </div>
      </section>

      {/* Academic Resources (Clickable Links) */}
      <section className="resources container">
        <h3>Academic Resources</h3>
        <ul>
          <li>
            <Link className="link-btn" to="/course-outlines">
              Course Outlines & Curriculum
            </Link>
          </li>
          <li>
            <Link className="link-btn" to="/elibrary">
              e-Library & Research Materials
            </Link>
          </li>
          <li>
            <Link className="link-btn" to="/past-questions">
              Lecture Notes & Past Questions
            </Link>
          </li>
          <li>
            <Link className="link-btn" to="/academic-calendar">
              Academic Calendar
            </Link>
          </li>
          <li>
            <Link className="link-btn" to="/exam-guidelines">
              Examination Guidelines
            </Link>
          </li>
        </ul>
      </section>
    </div>
  );
}
