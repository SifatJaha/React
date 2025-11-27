import React from "react";
import "./Service.css";
import { FaFileAlt, FaUpload, FaRobot } from "react-icons/fa";

function Service() {
  return (
    <div className="service">
      <div className="container">

        {/* Top Title */}
        <h1 className="service-title">Our Services</h1>

        {/* Cards Section */}
        <div className="service-card-row">
          
          {/* Card 1 */}
          <div className="service-card">
            <FaFileAlt className="service-icon" />
            <h3>Resume Building</h3>
            <p>
              Create a professional, polished resume effortlessly within minutes,
              designed to increase your hiring chances.
            </p>
          </div>

          {/* Card 2 */}
          <div className="service-card">
            <FaUpload className="service-icon" />
            <h3>Resume Upload & Analysis</h3>
            <p>
              Upload your resume to get insights, formatting checks, and instant
              recommendations to improve your profile.
            </p>
          </div>

          {/* Card 3 */}
          <div className="service-card">
            <FaRobot className="service-icon" />
            <h3>AI Job Matching</h3>
            <p>
              Our AI engine scans job listings and matches you with positions
              that perfectly fit your resume and skills.
            </p>
          </div>

        </div>

        {/* Big Bold Line Below Cards */}
        <h2 className="service-bottom-heading">
          Our Service — <span>Built to Help You Get Hired Faster</span>
        </h2>

      </div>
    </div>
  );
}
export default Service;