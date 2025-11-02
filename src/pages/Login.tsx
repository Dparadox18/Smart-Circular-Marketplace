// src/pages/Login.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/login.scss";

const Login = () => {
  const [userType, setUserType] = useState("user"); // "user" or "manufacturer"

  return (
    <div className="login-container">
      <Link to="/" className="back-link">← Back to website</Link>

      <div className="login-box">
        <h2>Login</h2>

        <div className="toggle-buttons">
          <button
            className={userType === "user" ? "active" : ""}
            onClick={() => setUserType("user")}
          >
            User
          </button>
          <button
            className={userType === "manufacturer" ? "active" : ""}
            onClick={() => setUserType("manufacturer")}
          >
            Manufacturer / Business
          </button>
        </div>

        <div className="form">
          {userType === "user" ? (
            <>
              <input type="text" placeholder="Username" />
              <input type="password" placeholder="Password" />
            </>
          ) : (
            <>
              <input type="text" placeholder="Company ID" />
              <input type="password" placeholder="Password" />
            </>
          )}

          <div className="options">
            <label>
              <input type="checkbox" /> Remember me
            </label>
            <a href="#">Forgot password?</a>
          </div>

          <button className="login-btn">Login</button>

          <p style={{ marginTop: "1rem" }}>
            Don’t have an account? <Link to="/signup">Register</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
