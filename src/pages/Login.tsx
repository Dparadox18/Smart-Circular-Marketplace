import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/login.scss";
import TermsModal from "../components/TC/TermsModal";

const Login = () => {
  const [userType, setUserType] = useState("user");
  const [showTerms, setShowTerms] = useState(false);

  return (
    <div className="login-container">
      <Link to="/" className="back-link">← Back to website</Link>

      <div className="login-box">
        <h2>Login</h2>

        <div className="toggle-buttons">
          <button className={userType === "user" ? "active" : ""} onClick={() => setUserType("user")}>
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
            <span
              style={{ color: "#007bff", cursor: "pointer" }}
              onClick={() => setShowTerms(true)}
            >
              Terms & Conditions
            </span>
          </div>

          <button className="login-btn">Login</button>

          <p style={{ marginTop: "1rem" }}>
            Don’t have an account? <Link to="/signup">Register</Link>
          </p>
        </div>
      </div>

      <TermsModal show={showTerms} onClose={() => setShowTerms(false)} mode="login" />
    </div>
  );
};

export default Login;
