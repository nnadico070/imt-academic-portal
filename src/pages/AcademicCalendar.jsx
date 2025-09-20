import React, { useState } from "react";
import "./AcademicCalendar.css";

export default function AcademicCalendar() {
  const [activeSession, setActiveSession] = useState("2024/2025");

  // Calendar data (you can edit this freely)
  const calendarData = {
    "2024/2025": {
      First: [
        { activity: "Resumption & Registration", date: "Oct 7, 2024" },
        { activity: "Orientation Programme", date: "Oct 14, 2024" },
        { activity: "Lectures Begin", date: "Oct 21, 2024" },
        { activity: "Mid-Semester Break", date: "Dec 16 - Dec 20, 2024" },
        { activity: "Revision Week", date: "Jan 6 - Jan 10, 2025" },
        { activity: "Examinations", date: "Jan 13 - Jan 31, 2025" },
      ],
      Second: [
        { activity: "Resumption", date: "Mar 3, 2025" },
        { activity: "Lectures Begin", date: "Mar 10, 2025" },
        { activity: "Mid-Semester Break", date: "May 1 - May 5, 2025" },
        { activity: "Revision Week", date: "June 9 - June 13, 2025" },
        { activity: "Examinations", date: "June 16 - July 4, 2025" },
      ],
    },

    "2025/2026": {
      First: [
        { activity: "Resumption & Registration", date: "Oct 6, 2025" },
        { activity: "Orientation", date: "Oct 13, 2025" },
        { activity: "Lectures Begin", date: "Oct 20, 2025" },
        { activity: "Exams", date: "Jan 12 - Jan 30, 2026" },
      ],
      Second: [
        { activity: "Resumption", date: "Mar 2, 2026" },
        { activity: "Lectures Begin", date: "Mar 9, 2026" },
        { activity: "Exams", date: "June 15 - July 3, 2026" },
      ],
    },
  };

  return (
    <div className="academic-calendar">
      {/* Hero Section */}
      <section className="calendar-hero">
        <div className="overlay">
          <h2>📅 Academic Calendar</h2>
          <p>Check session activities, semester schedules, and key dates.</p>
        </div>
      </section>

      {/* Session Switcher */}
      <section className="session-switcher container">
        {Object.keys(calendarData).map((session, idx) => (
          <button
            key={idx}
            className={`session-btn ${activeSession === session ? "active" : ""}`}
            onClick={() => setActiveSession(session)}
          >
            {session}
          </button>
        ))}
      </section>

      {/* Display Calendar */}
      <section className="calendar-display container">
        {Object.entries(calendarData[activeSession]).map(([semester, activities], idx) => (
          <div key={idx} className="semester-card">
            <h3>{semester} Semester</h3>
            <ul>
              {activities.map((item, i) => (
                <li key={i}>
                  <span className="activity">{item.activity}</span>
                  <span className="date">{item.date}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </div>
  );
}
