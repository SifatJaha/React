import React from "react";
import "./About.css";

function About() {
  return (
    <div className="about">
      <div className="container">

        {/* ---------- ABOUT US SECTION ---------- */}
        <section className="about-section">
          <h1>About Us</h1>
          <p>
            We provide a modern platform that helps users create professional resumes,
            upload existing resumes, and discover job opportunities that match their
            skills and goals. Our mission is to simplify your career-building journey.
          </p>
        </section>

        {/* ---------- MISSION VISION VALUES ---------- */}
        <section className="mvv-section">
          <div className="mvv-card">
            <h2>Our Mission</h2>
            <p>
              To empower job seekers by offering smart tools for creating resumes
              and connecting with the right opportunities.
            </p>
          </div>

          <div className="mvv-card">
            <h2>Our Vision</h2>
            <p>
              To become the most trusted platform for career growth by combining
              simplicity, innovation, and AI-driven insights.
            </p>
          </div>

          <div className="mvv-card">
            <h2>Our Values</h2>
            <p>
              We believe in quality, transparency, user empowerment, and building
              tools that make a real difference in people’s careers.
            </p>
          </div>
        </section>

        {/* ---------- WHY CHOOSE US SECTION ---------- */}
        <section className="why-section">
          <h2>Why Choose Us?</h2>

          <ul className="why-list">
            <li>✔ AI-assisted resume creation for better results</li>
            <li>✔ Modern templates designed for all job categories</li>
            <li>✔ Upload your existing resume for instant job suggestions</li>
            <li>✔ Fast, clean, and user-friendly interface</li>
            <li>✔ No complications — simple tools built for everyone</li>
          </ul>
        </section>

      </div>
    </div>
  );
}

export default About;
