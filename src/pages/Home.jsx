import React from "react";
import "./Home.css";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">
      <div className="container">

        {/* LOGIN / SIGNUP BUTTON (Top Right) */}
        <div className="top-right">
          <button className="primary-btn" onClick={() => navigate("/login")}>
  Login / Signup
</button>
        </div>

        {/* CENTER IMAGE */}
        <div className="home-image">
          <img src="/job image.jpg" alt= "Banner" className="home-image img"/>
        </div>

        {/* MAIN HEADING */}
        <h1 className="home-title">
          Create your Resume and find your matching job here
        </h1>

        {/* DESCRIPTION PARAGRAPH */}
        <p className="home-desc">
          Build your perfect resume in minutes and discover jobs that match your skills. 
          Our platform helps you create, upload, and connect your resume with opportunities 
          that fit your career goals.
        </p>

        {/* CREATE RESUME BUTTON */}
        <div className="button-section">
          <button
            className="primary-btn full-btn"
            onClick={() => navigate("/resume-builder")}
          >
            Create Resume
          </button>

          {/* UPLOAD RESUME BUTTON */}
          <button className="primary-btn full-btn">
            Upload Resume
          </button>
        </div>
        {/* GET STARTED HEADING */}
<h2 className="start-heading">Get Started in 3 Easy Ways</h2>

{/* THREE CARDS SECTION */}
<div className="start-cards">

  <div className="start-card">
    <h3>Get Your Resume</h3>
    <p>Create a stunning resume instantly.</p>
  </div>

  <div className="start-card">
    <h3>Upload It</h3>
    <p>Upload your resume for smart analysis.</p>
  </div>

  <div className="start-card">
    <h3>Get Hired</h3>
    <p>Find jobs that match your profile.</p>
  </div>

</div>
      </div>
    </div>
  );
}

export default Home;
