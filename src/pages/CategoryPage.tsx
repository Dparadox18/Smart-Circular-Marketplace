import React, { useState, useRef, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FaSearch } from "react-icons/fa";
import "../styles/CategoryPage.scss";

import laptop from "../assets/laptop.png";
import mobile from "../assets/mobile.png";
import tv from "../assets/tv.jpg";

const allProducts = [
  { name: "Lenovo LOQ", category: "laptops", price: 20000, image: laptop },
  { name: "HP Pavilion", category: "laptops", price: 30000, image: laptop },
  { name: "Dell Inspiron", category: "laptops", price: 25000, image: laptop },
  { name: "Samsung note 4", category: "laptops", price: 23984, image: laptop },

  { name: "Samsung Galaxy", category: "mobiles", price: 12000, image: mobile },
  { name: "Oppo F21", category: "mobiles", price: 10000, image: mobile },

  { name: "LG Smart TV", category: "tv", price: 40000, image: tv },
];

const CategoryPage: React.FC = () => {
  const { name } = useParams();
  const navigate = useNavigate();

  const [maxPrice, setMaxPrice] = useState(50000);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchActive, setSearchActive] = useState(false);
  const [showBulk, setShowBulk] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);

  const filteredProducts = allProducts.filter(
    (item) => item.category === name && item.price <= maxPrice
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="landing-page">

      {/* HEADER */}
      <header className="landing-header">
        <div className="logo">
          <img src="/logo.png" alt="Logo" />
          <span>EcoCircle</span>
        </div>

        <div className={`search-container ${searchActive ? "active" : ""}`}>
          <FaSearch
            className="search-icon"
            onClick={() => setSearchActive(!searchActive)}
          />
          {searchActive && (
            <input className="search-input" placeholder="Search..." />
          )}
        </div>

        <div className="auth-buttons">
          <button className="login-btn" onClick={() => navigate("/login")}>
            Login
          </button>
          <button className="signup-btn" onClick={() => navigate("/signup")}>
            Signup
          </button>
        </div>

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
            <ul className="dropdown">
              <li onClick={() => navigate("/")}>Home</li>
              <li onClick={() => navigate("/sell")}>Sell Item</li>
              <li onClick={() => navigate("/history")}>History</li>
            </ul>
          )}
        </div>
      </header>

      {/* MAIN */}
      <section className="category-container">

        {/* FILTER */}
        <div className="filter-panel">
          <h3>Filters</h3>
          <label>Max Price: ₹{maxPrice}</label>
          <input
            type="range"
            min="5000"
            max="50000"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
          />
        </div>

        {/* PRODUCTS */}
        <div className="products-section">

          <div className="products-header">
            <h2>{name?.toUpperCase()} PRODUCTS</h2>

            <button className="bulk-btn" onClick={() => setShowBulk(true)}>
              Bulk Order
            </button>
          </div>

          <div className="product-grid">
            {filteredProducts.map((item, index) => (
              <div className="product-card" key={index}>
                <img src={item.image} alt={item.name} />

                <div className="product-info">
                  <h3>{item.name}</h3>
                  <p>₹{item.price}</p>
                </div>

                <button>View Details</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 🔥 BULK POPUP */}
      {showBulk && (
        <div className="popup-overlay">
          <div className="popup-box">
            <h3>Bulk Order Request</h3>

            <input placeholder="Brand (e.g. Dell, HP)" />

            <input placeholder="Processor (e.g. i5, Ryzen 7)" />

            <select>
              <option>Storage Type</option>
              <option>SSD</option>
              <option>HDD</option>
            </select>

            {/* ✅ NEW FIELD */}
            <input
              type="number"
              placeholder="Quantity (e.g. 50, 100)"
              min="1"
            />

            <div className="popup-buttons">
              <button onClick={() => alert("Bulk Request Sent!")}>
                Submit
              </button>
              <button onClick={() => setShowBulk(false)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="landing-footer">
        <div className="footer-content">
          <div>
            <h4>About Us</h4>
            <p>EcoMarket connects buyers and sellers.</p>
          </div>

          <div>
            <h4>Quick Links</h4>
            <a href="#">Home</a>
            <a href="#">Shop</a>
          </div>

          <div>
            <h4>Follow Us</h4>
            <p>Instagram | Twitter</p>
          </div>
        </div>

        <div className="footer-bottom">
          © 2025 EcoMarket. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
};

export default CategoryPage;