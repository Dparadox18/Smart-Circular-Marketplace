import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/signup.scss";

const Signup: React.FC = () => {
  const [userType, setUserType] = useState<"user" | "manufacturer">("user");

  return (
    <div className="signup-container">
      <Link to="/" className="back-link">← Back to website</Link>

      <div className="signup-box">
        <h2>Register</h2>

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

        <form className="form">
          {userType === "user" ? (
            <>
              <input type="text" placeholder="Username" required />
              <input type="text" placeholder="Mobile Number" required />
              <input type="password" placeholder="Password" required />
              <input type="password" placeholder="Confirm Password" required />
            </>
          ) : (
            <>
              <input type="text" placeholder="Company Unique ID" required />
              <input type="text" placeholder="Company Name" required />
              <input type="text" placeholder="Company Type" required />
              <input type="password" placeholder="Password" required />
              <input type="password" placeholder="Confirm Password" required />
            </>
          )}

          <div className="terms">
            <input type="checkbox" id="terms" required />
            <label htmlFor="terms">
              Read and Accepted{" "}
              <a href="/terms" target="_blank" rel="noopener noreferrer">
                Terms and Conditions
              </a>
            </label>
          </div>

          <button className="signup-btn" type="submit">
            Register
          </button>

          <p style={{ marginTop: "1rem" }}>
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Signup;
