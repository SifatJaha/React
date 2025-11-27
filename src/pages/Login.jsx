import React from "react";
import { Link } from "react-router-dom";
import "./Login.css";

function Login() {
  return (
    <div className="login-page">
      <div className="login-container">

        <h1 className="login-title">Login</h1>

        <input type="email" className="input-box" placeholder="Email" />
        <input type="password" className="input-box" placeholder="Password" />

        <p className="forgot-text">Forgot password?</p>

        <button className="primary-btn login-btn">Login</button>

        <p className="signup-text">
          Don’t have an account? <Link to="/signup">Signup</Link>
        </p>

        <div className="divider">
          <span>OR</span>
        </div>

        <button className="social-btn fb">Login with Facebook</button>
        <button className="social-btn google">Login with Google</button>

      </div>
    </div>
  );
}

export default Login;
