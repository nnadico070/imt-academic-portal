import React from "react";
import "./About.css";

// Import images from src/assets
import rectorImg from "../assets/imt-rector.jpeg";
import deputyRectorImg from "../assets/imt-deputy-rector.jpeg";
import registrarImg from "../assets/registrar.jpeg";
import bursarImg from "../assets/imt-bursar.jpeg";
import heroBg from "../assets/university-building.jpeg";

export default function About() {
  const leaders = [
    {
      name: "Prof. John Okafor",
      role: "Rector",
      image: rectorImg,
      description:
        "Prof. Okafor provides visionary leadership to ensure IMT remains a hub of academic excellence and innovation.",
    },
    {
      name: "Dr. Grace Uchenna",
      role: "Deputy Rector",
      image: deputyRectorImg,
      description:
        "Dr. Uchenna supports academic and administrative functions, ensuring smooth academic delivery and student services.",
    },
    {
      name: "Mr. Chinedu Eze",
      role: "Registrar",
      image: registrarImg,
      description:
        "Mr. Eze oversees records, admissions, and academic documentation with utmost professionalism.",
    },
    {
      name: "Mrs. Amaka Ofor",
      role: "Bursar",
      image: bursarImg,
      description:
        "Mrs. Ofor ensures transparent and effective financial management for the institution.",
    },
  ];

  return (
    <div className="about">
      {/* Hero Section */}
      <section
        className="about-hero"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="overlay">
          <h2>About IMT Academic Portal</h2>
          <p>
            The Institute of Management and Technology (IMT) Academic Portal
            provides students, lecturers, and staff with seamless access to
            academic resources, results, and services.
          </p>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="leadership container">
        <h3>Our Leadership</h3>
        <div className="leaders-grid">
          {leaders.map((leader, index) => (
            <div className="leader-card" key={index}>
              <img src={leader.image} alt={leader.name} className="leader-img" />
              <h4>{leader.name}</h4>
              <p className="role">{leader.role}</p>
              <p className="desc">{leader.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
