import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/signup.scss";
import TermsModal from "../components/TC/TermsModal";

const Signup: React.FC = () => {
  const [userType, setUserType] = useState<"user" | "manufacturer">("user");
  const [showTerms, setShowTerms] = useState(false);
  const [termsAgreed, setTermsAgreed] = useState(false);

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
            <input type="checkbox" id="terms" checked={termsAgreed} readOnly />
            <label htmlFor="terms">
              I have read and accepted{" "}
              <span
                style={{ color: "#007bff", cursor: "pointer" }}
                onClick={() => setShowTerms(true)}
              >
                Terms and Conditions
              </span>
            </label>
          </div>

          <button className="signup-btn" type="submit" disabled={!termsAgreed}>
            Register
          </button>

          <p style={{ marginTop: "1rem" }}>
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </form>
      </div>

      <TermsModal
        show={showTerms}
        onClose={() => setShowTerms(false)}
        onAgree={() => setTermsAgreed(true)}
        mode="signup"
      />
    </div>
  );
};

export default Signup;
