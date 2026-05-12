import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { FaSearch } from "react-icons/fa";
import "../styles/LandingPage.scss";

import cam from "../assets/camera.png";
import mobile from "../assets/mobile.png";
import laptop from "../assets/laptop.png";
import tv from "../assets/tv.jpg";
import earphone from "../assets/earphones.jpg";
import watch from "../assets/watch.png";

import { useNavigate } from "react-router-dom";

const Manufacturer: React.FC = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [searchActive, setSearchActive] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);
    const navigate = useNavigate();

    // Categories (same as landing)
    const categories = [
        { name: "Camera", image: cam },
        { name: "Watches", image: watch },
        { name: "Mobiles", image: mobile },
        { name: "Earphones", image: earphone },
        { name: "Laptops", image: laptop },
        { name: "TV", image: tv },
    ];

    // Manufacturer products
    const products = [
        { name: "Refurbished Laptop", price: "₹20,345", oldPrice: "₹54,000", image: laptop },
        { name: "Used Mobile", price: "₹12,700", oldPrice: "₹22,000", image: mobile },
        { name: "Recycled Earphones", price: "₹1,280", oldPrice: "₹4,500", image: earphone },
        { name: "Refurbished Camera", price: "₹19,454", oldPrice: "₹40,000", image: cam },
        { name: "Smart TV (Repaired)", price: "₹56,780", oldPrice: "₹74,600", image: tv },
    ];

    // Close menu on outside click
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

            {/* 🔝 HEADER */}
            <header className="landing-header">
                <div className="logo">
                    <img src="/logo.png" alt="Logo" />
                    <span>EcoCircle</span>
                </div>

                <motion.div className={`search-container ${searchActive ? "active" : ""}`}>
                    <FaSearch
                        className="search-icon"
                        onClick={() => setSearchActive(!searchActive)}
                    />
                    {searchActive && (
                        <motion.input
                            type="text"
                            placeholder="Search products..."
                            className="search-input"
                            initial={{ width: 0 }}
                            animate={{ width: 180 }}
                        />
                    )}
                </motion.div>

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
                        <motion.ul className="dropdown">
                            <li onClick={() => navigate("/")}>Home</li>
                            <li onClick={() => navigate("/sell")}>Sell Item</li>
                            <li onClick={() => navigate("/history")}>History</li>
                        </motion.ul>
                    )}
                </div>
            </header>

            {/* 🔥 HERO SECTION */}
            <section className="hero-section">
                <motion.div
                    className="hero-content"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h4>BULK PROCUREMENT PLATFORM</h4>

                    <h1>
                        BUY, RECYCLE & MANAGE PRODUCTS <br />
                        AT SCALE
                    </h1>

                    <p>
                        Source refurbished, reusable, and recyclable products in bulk.
                        Reduce costs and build a sustainable manufacturing ecosystem.
                    </p>

                    <button
                        className="explore"
                        onClick={() => navigate("/manufacturer-dashboard")}
                    >
                        Explore Inventory
                    </button>
                </motion.div>
            </section>

            {/* 🛍️ SHOP BY CATEGORY */}
            <motion.section
                className="categories"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <h2>SHOP BY CATEGORY</h2>

                <div className="category-grid">
                    {categories.map((cat, index) => (
                        <motion.div
                            className="category-card"
                            key={index}
                            whileHover={{ scale: 1.07 }}
                            onClick={() => navigate(`/category/${cat.name.toLowerCase()}`)}
                        >
                            <img src={cat.image} alt={cat.name} />
                            <h3>{cat.name}</h3>
                        </motion.div>
                    ))}
                </div>
            </motion.section>

            {/* 📦 PRODUCTS */}
            <motion.section
                className="featured"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <h2>Available Products</h2>

                <div className="product-grid">
                    {products.map((item, index) => (
                        <motion.div className="product-card" key={index}>
                            <img src={item.image} alt={item.name} />
                            <h3>{item.name}</h3>
                            <p className="price">
                                {item.price} <span className="old">{item.oldPrice}</span>
                            </p>
                            <button>Manage</button>
                        </motion.div>
                    ))}
                </div>
            </motion.section>

            {/* 🔻 FOOTER */}
            <footer className="landing-footer">
                <div className="footer-content">
                    <div>
                        <h4>About Us</h4>
                        <p>
                            EcoMarket connects buyers and sellers of eco-friendly and refurbished products.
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
            </footer>
        </div>
    );
};

export default Manufacturer;