import React from "react";
import { Link } from "react-router-dom";
import "./Signup.css";

function Signup() {
  return (
    <div className="signup-page">
      <div className="signup-container">

        <h1 className="signup-title">Create Account</h1>

        <input type="text" className="input-box" placeholder="Full Name" />
        <input type="email" className="input-box" placeholder="Email" />
        <input type="password" className="input-box" placeholder="Password" />

        <button className="primary-btn signup-btn">Signup</button>

        <p className="login-text">
          Already have an account? <Link to="/login">Login</Link>
        </p>

      </div>
    </div>
  );
}

export default Signup;
