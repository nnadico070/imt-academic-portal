import React from "react";
import "./ELibrary.css";

export default function ELibrary() {
  const resources = [
    {
      title: "Introduction to Computer Science",
      type: "Book (PDF)",
      file: "/elibrary/computer-science-intro.pdf",
    },
    {
      title: "Business Administration Principles",
      type: "Research Journal",
      file: "/elibrary/business-journal.pdf",
    },
    {
      title: "Data Structures & Algorithms",
      type: "e-Book",
      file: "/elibrary/data-structures.pdf",
    },
  ];

  return (
    <div className="e-library">
      {/* Hero */}
      <section className="elib-hero">
        <div className="overlay">
          <h2>📖 e-Library & Research Materials</h2>
          <p>Access e-books, journals, and research resources for your studies.</p>
        </div>
      </section>

      {/* Resources */}
      <section className="elib-resources container">
        {resources.map((res, idx) => (
          <div key={idx} className="elib-card">
            <h3>{res.title}</h3>
            <p>{res.type}</p>
            <a href={res.file} target="_blank" rel="noreferrer" className="download-btn">
              📥 Download / View
            </a>
          </div>
        ))}
      </section>
    </div>
  );
}
