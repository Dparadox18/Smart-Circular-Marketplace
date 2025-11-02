// src/components/Header.tsx
import { Link } from "react-router-dom";
import React from "react";
import "../Header/header.scss";

const Header = () => {
  return (
    <header className="header">
      <div className="header__logo">
        <img src="/logo.png" alt="EcoCircle Logo" />
        <h1>EcoCircle</h1>
      </div>

      <nav className="header__nav">
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/reviews">Review</Link></li>
          <li><Link to="/partners">Partners</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </nav>

      <div className="header__actions">
        <Link to="/login" className="login">Login</Link>
        <Link to="/signup" className="signup">Signup</Link>
      </div>
    </header>
  );
};

export default Header;
