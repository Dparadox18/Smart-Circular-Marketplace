import React, { useState, useRef, useEffect } from "react";
import { FaSearch } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "../styles/ManufacturerDashboard.scss";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

const ManufacturerDashboard: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchActive, setSearchActive] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const barData = [
    { name: "Laptops", value: 40 },
    { name: "Mobiles", value: 25 },
    { name: "TV", value: 20 },
    { name: "Others", value: 15 },
  ];

  const pieData = [
    { name: "Completed", value: 60 },
    { name: "Pending", value: 25 },
    { name: "Cancelled", value: 15 },
  ];

  const COLORS = ["#004d40", "#00796b", "#26a69a"];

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
    <div className="landing-page dashboard-page">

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
            <input
              type="text"
              placeholder="Search..."
              className="search-input"
            />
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

      {/* DASHBOARD */}
      <div className="dashboard-container">

        {/* SIDEBAR */}
        <div className="dashboard-sidebar">
          <h3>SAKEC Manufacturers</h3>
          <p>Manufacturer Panel</p>

          <ul>
            <li>Overview</li>
            <li>Orders</li>
            <li>Inventory</li>
            <li>Analytics</li>
          </ul>
        </div>

        {/* MAIN CONTENT */}
        <div className="dashboard-content">

          {/* KPI SECTION */}
          <div className="kpi-row">

            <div className="kpi-box">
              <h4>Total Orders Placed</h4>
              <p>128</p>
            </div>

            <div className="kpi-box">
              <h4>Active Bulk Orders</h4>
              <p>12</p>
            </div>

            <div className="kpi-box">
              <h4>Total Orders Received</h4>
              <p>86</p>
            </div>

            <div className="kpi-box">
              <h4>Products for Sale</h4>
              <p>34</p>
            </div>

          </div>

          {/* ANALYTICS */}
          <div className="analytics-section">

            <h2>Insights & Analytics</h2>

            <div className="analytics-cards">

              <div className="analytics-card">
                <h5>Most Purchased Category</h5>
                <p>Laptops</p>
              </div>

              <div className="analytics-card">
                <h5>Average Order Size</h5>
                <p>₹24,500</p>
              </div>

              <div className="analytics-card highlight">
                <h5>Eco Impact</h5>
                <p>Saved 320kg Waste</p>
              </div>

            </div>

            {/* CHARTS */}
            <div className="charts-section">

              <div className="chart-card">
                <h3>Category Demand</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={barData}>
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" fill="#004d40" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="chart-card">
                <h3>Order Status</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie data={pieData} dataKey="value" outerRadius={100}>
                      {pieData.map((_, index) => (
                        <Cell key={index} fill={COLORS[index]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>

            </div>

          </div>

        </div>
      </div>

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

export default ManufacturerDashboard;