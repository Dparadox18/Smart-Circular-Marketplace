import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import "../styles/History.scss";

interface Product {
  brand: string;
  model: string;
  condition: string;
  expiryDate: string;
  resale: number;
  description?: string;
  images?: string[];
  status: string;
  date: string;
}

const History: React.FC = () => {
  const [history, setHistory] = useState<Product[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    try {
      const stored = localStorage.getItem("productHistory");
      if (stored && stored !== "undefined") {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setHistory(parsed);
        } else {
          setHistory([]);
        }
      } else {
        setHistory([]);
      }
    } catch (err) {
      console.error("Error loading history:", err);
      setHistory([]);
    }
  }, []);

  return (
    <div className="history-page">
      {/* ✅ Header same as ProductSum */}
      <motion.header
        className="sell-header"
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="logo" onClick={() => navigate("/landing")}>
          <img src="/logo.png" alt="EcoMarket" />
          <h2>EcoMarket</h2>
        </div>

        <motion.button
          className="back-btn"
          onClick={() => navigate("/sell")}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          style={{ marginRight: "3.5rem" }}
        >
          ⬅ Back
        </motion.button>
      </motion.header>

      {/* ✅ Main Section */}
      <motion.main
        className="history-container"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <h1 className="page-title">📜 Product History</h1>

        {history.length === 0 ? (
          <p className="empty">No products have been submitted yet.</p>
        ) : (
          <div className="history-grid">
            {history.map((item, index) => (
              <motion.div
                key={index}
                className="history-card"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <div className="card-header">
                  <h2>{item.brand || "Unknown"}</h2>
                  <span className={`status ${item.status?.toLowerCase() || "selling"}`}>
                    {item.status || "Selling"}
                  </span>
                </div>

                <p><strong>Model:</strong> {item.model || "N/A"}</p>
                <p><strong>Condition:</strong> {item.condition || "N/A"}</p>
                <p><strong>Expiry:</strong> {item.expiryDate || "N/A"}</p>
                <p><strong>Resale:</strong> ₹{item.resale || "N/A"}</p>
                <p><strong>Date:</strong> {item.date || "N/A"}</p>

                {item.description && (
                  <p className="desc">
                    <strong>Description:</strong> {item.description}
                  </p>
                )}

                {item.images && item.images.length > 0 && (
                  <div className="image-gallery">
                    {item.images.map((src, i) => (
                      <img key={i} src={src} alt={`Product ${i}`} />
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </motion.main>

      <footer className="sell-footer">
        © 2025 EcoMarket. All Rights Reserved.
      </footer>
    </div>
  );
};

export default History;
