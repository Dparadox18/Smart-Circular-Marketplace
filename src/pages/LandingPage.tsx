import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { FaSearch } from "react-icons/fa";
import "../styles/LandingPage.scss";
import heroImage from "../assets/hero.png";
import cam from "../assets/camera.png";
import watch from "../assets/watch.png";
import mobile from "../assets/mobile.png";
import earphone from "../assets/earphones.jpg";
import laptop from "../assets/laptop.png";
import tv from "../assets/tv.jpg";
import { useNavigate } from "react-router-dom";

const LandingPage: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchActive, setSearchActive] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const categories = [
    { name: "Camera", image: cam },
    { name: "Watches", image: watch },
    { name: "Mobiles", image: mobile },
    { name: "Earphones", image: earphone },
    { name: "Laptops", image: laptop },
    { name: "TV", image: tv },
  ];

  const featured = [
    { name: "Sony Alpha s600", price: "₹19,454", oldPrice: "₹40,000", image: cam },
    { name: "Oppo F31", price: "₹12,700", oldPrice: "₹22,000", image: mobile },
    { name: "Lenovo LOQ", price: "₹20,345", oldPrice: "₹54,000", image: laptop },
    { name: "Samsung Galaxy Note 4", price: "₹42,000", oldPrice: "₹81,000", image: laptop },
    { name: "LG HD Ready Smart TV", price: "₹56,780", oldPrice: "₹74,600", image: tv },
    { name: "Nothing CMF Buds", price: "₹1,280", oldPrice: "₹4,500", image: earphone },
  ];

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="landing-page">
      {/* Header */}
      <header className="landing-header">
        <div className="logo">
          <img src="/logo.png" alt="Logo" />
          <span>EcoMarket</span>
        </div>

        {/* Search Bar */}
        <motion.div
          className={`search-container ${searchActive ? "active" : ""}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <FaSearch
            className="search-icon"
            onClick={() => setSearchActive(!searchActive)}
          />
          {searchActive && (
            <motion.input
              type="text"
              placeholder="Search products..."
              className="search-input"
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 180, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.4 }}
            />
          )}
        </motion.div>

        {/* Auth Buttons */}
        <motion.div
          className="auth-buttons"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <button className="login-btn" onClick={() => navigate("/login")}>
            Login
          </button>
          <button className="signup-btn" onClick={() => navigate("/signup")}>
            Signup
          </button>
        </motion.div>

        {/* Hamburger Menu */}
        <div className="hamburger-menu" ref={menuRef}>
          <div
            className={`hamburger ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>

          {menuOpen && (
            <motion.ul
              className="dropdown"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <li onClick={() => navigate("/profile")}>Profile</li>
              <li onClick={() => navigate("/sell")}>Sell Item</li>
              <li onClick={() => navigate("/history")}>History</li>
              <li onClick={() => navigate("/logout")}>Logout</li>
            </motion.ul>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h4>EXCLUSIVE COLLECTION</h4>
          <h1>
            PREMIUM CLOTHES & ACCESSORIES <br /> COLLECTION
          </h1>
          <p>
            Level up your fashion experience with up to 50% off top-quality
            products and limited-time brand deals.
          </p>
          <button className="explore">Explore Deals</button>
        </motion.div>

        <motion.img
          src={heroImage}
          alt="Fashion"
          className="hero-image"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
        />
      </section>

      {/* Categories */}
      <motion.section
        className="categories"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          SHOP BY CATEGORY
        </motion.h2>

        <div className="category-grid">
          {categories.map((cat, index) => (
            <motion.div
              className="category-card"
              key={index}
              whileHover={{ scale: 1.07, y: -5 }}
              transition={{ duration: 0.3 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              onClick={() => navigate(`/category/${cat.name.toLowerCase()}`)}
            >
              <img src={cat.image} alt={cat.name} />
              <h3>{cat.name}</h3>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Featured Products */}
      <motion.section
        className="featured"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2>FEATURED PRODUCTS</h2>
        <div className="product-grid">
          {featured.map((item, index) => (
            <motion.div
              className="product-card"
              key={index}
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.3 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <img src={item.image} alt={item.name} />
              <h3>{item.name}</h3>
              <p className="price">
                {item.price} <span className="old">{item.oldPrice}</span>
              </p>
              <button>View Details</button>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Footer */}
      <motion.footer
        className="landing-footer"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="footer-content">
          <div>
            <h4>About Us</h4>
            <p>
              EcoMarket connects buyers and sellers of quality refurbished and
              eco-friendly products.
            </p>
          </div>
          <div>
            <h4>Quick Links</h4>
            <a href="#">Home</a>
            <a href="#">Shop</a>
            <a href="#">Contact</a>
          </div>
          <div>
            <h4>Follow Us</h4>
            <p>Instagram | Twitter | Facebook</p>
          </div>
        </div>
        <div className="footer-bottom">
          © 2025 EcoMarket. All Rights Reserved.
        </div>
      </motion.footer>
    </div>
  );
};

export default LandingPage;
