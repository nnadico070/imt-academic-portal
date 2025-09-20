// src/pages/ExaminationGuidelines.jsx
import React from "react";
import "./ExaminationGuidelines.css";

export default function ExaminationGuidelines() {
  return (
    <div className="exam-guidelines">
      {/* Hero Section */}
      <section className="exam-hero">
        <div className="overlay">
          <h2>📘 Examination Guidelines</h2>
          <p>
            Official rules and regulations every student of IMT must follow during
            examinations.
          </p>
        </div>
      </section>

      {/* Guidelines Section */}
      <section className="guidelines container">
        <h3>Rules & Regulations</h3>
        <ul>
          <li>✅ Students must present a valid Student ID card to enter the exam hall.</li>
          <li>✅ No mobile phones, smart watches, or electronic devices allowed.</li>
          <li>✅ Students must be seated 15 minutes before the exam begins.</li>
          <li>✅ Late entry after 30 minutes will not be permitted.</li>
          <li>✅ Silence must be maintained at all times in the exam hall.</li>
          <li>✅ Sharing of materials (pens, calculators, etc.) is strictly prohibited.</li>
          <li>✅ Examination malpractice will result in suspension or expulsion.</li>
          <li>✅ Students should bring their own writing materials (pen, ruler, calculator if allowed).</li>
          <li>✅ Answer booklets must be properly filled with name, reg number, and course code.</li>
          <li>✅ Leaving the exam hall requires permission from the invigilator.</li>
        </ul>
      </section>

      {/* Footer Note */}
      <section className="note container">
        <p>
          ⚠️ <strong>Note:</strong> Violation of these rules will attract disciplinary
          action in line with the IMT Examination Code of Conduct.
        </p>
      </section>
    </div>
  );
}
