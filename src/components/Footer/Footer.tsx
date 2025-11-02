import React from 'react';
import './Footer.scss';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        {/* ABOUT */}
        <div className="footer-section about">
          <h3>EcoCircle Marketplace</h3>
          <p>
            Empowering industries to recycle, reuse, and reduce waste
            through smart circular economy solutions. Together we build a cleaner planet.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-section links">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><a href="#about">About</a></li>
            <li><a href="#reviews">Reviews</a></li>
            <li><a href="#partners">Partners</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        {/* CONTACT */}
        <div className="footer-section contact">
          <h3>Contact</h3>
          <p>📍 Mumbai, India</p>
          <p>📞 +91 87799 99778</p>
          <p>✉️ support@ecocircle.com</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} EcoCircle Marketplace — All Rights Reserved</p>
      </div>
    </footer>
  );
};

export default Footer;
