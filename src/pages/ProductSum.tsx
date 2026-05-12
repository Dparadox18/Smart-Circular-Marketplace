import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import "../styles/ProductSum.scss";

interface ProductData {
  resale?: string;
  expiryDate?: string;
  brand?: string;
  model?: string;
  condition?: string;
}

const ProductSum: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const {
    resale = "0",
    expiryDate = "N/A",
    brand = "N/A",
    model = "N/A",
    condition = "N/A",
  } = (location.state as ProductData) || {};

  const [description, setDescription] = useState("");
  const [savedDescription, setSavedDescription] = useState("");
  const [preview, setPreview] = useState<string[]>([]);

  const handleSaveDescription = () => {
    if (description.trim()) {
      setSavedDescription(description);
      setDescription("");
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files ? Array.from(e.target.files) : [];
    setPreview(files.map((file) => URL.createObjectURL(file)));
  };

  const handleSubmit = () => {
    const numericResale = parseFloat(String(resale).replace(/[^\d.]/g, "")) || 0;
    const platformFee = numericResale > 0 ? Math.round(numericResale * 0.02) : 0;
    const totalPrice = numericResale > 0 ? numericResale + platformFee : 0;

    const payload = {
      brand,
      model,
      condition,
      expiryDate,
      resale: totalPrice,
      description: savedDescription,
      images: preview,
      status: "Selling",
      date: new Date().toLocaleDateString(),
    };

    const existing = JSON.parse(localStorage.getItem("productHistory") || "[]");
    localStorage.setItem("productHistory", JSON.stringify([...existing, payload]));

    alert("✅ Product summary submitted successfully!");
    navigate("/history");
  };

  const numericResale = parseFloat(String(resale).replace(/[^\d.]/g, "")) || 0;
  const platformFee = numericResale > 0 ? Math.round(numericResale * 0.02) : 0;
  const totalPrice = numericResale > 0 ? numericResale + platformFee : 0;

  return (
    <div className="product-summary-page">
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
          style={{ marginRight: "3.5rem" }} // ✅ Slight inward move for visibility
        >
          ⬅ Back
        </motion.button>
      </motion.header>

      <motion.main
        className="summary-container"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="summary-wrapper">
          <div className="left-section">
            <div className="section-box">
              <h2>🧾 Product Details</h2>
              <p><strong>Brand:</strong> {brand}</p>
              <p><strong>Model:</strong> {model}</p>
              <p><strong>Condition:</strong> {condition}</p>
              <p><strong>Predicted Expiry:</strong> {expiryDate}</p>
              <p><strong>Estimated Resale:</strong> ₹{numericResale || "N/A"}</p>
            </div>

            <div className="section-box">
              <h2>📝 Add Description</h2>
              <textarea
                placeholder="Write something about your product..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
              <button onClick={handleSaveDescription}>💾 Save</button>
              {savedDescription && (
                <p className="saved-text">Saved: {savedDescription}</p>
              )}
            </div>

            <div className="section-box">
              <h2>📸 Upload Product Images</h2>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageUpload}
              />
              <div className="preview-grid">
                {preview.map((src, i) => (
                  <img key={i} src={src} alt={`Preview ${i}`} />
                ))}
              </div>
            </div>

            <div className="submit-box">
              <button onClick={handleSubmit}>Submit Product</button>
            </div>
          </div>

          <motion.div
            className="right-section"
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7 }}
          >
            <div className="price-box">
              <h2>💰 Price Summary</h2>
              <div className="price-row">
                <span>Base Price</span>
                <span>₹{numericResale > 0 ? numericResale : "N/A"}</span>
              </div>
              <div className="price-row">
                <span>Platform Fee (2%)</span>
                <span>₹{platformFee}</span>
              </div>
              <div className="total">
                <span>Total</span>
                <span>
                  {numericResale > 0 ? `₹${totalPrice}` : "N/A"}
                </span>
              </div>
              <p className="note">*Prices shown are estimated resale values.</p>
            </div>
          </motion.div>
        </div>
      </motion.main>

      <footer className="sell-footer">
        © 2025 EcoMarket. All Rights Reserved.
      </footer>
    </div>
  );
};

export default ProductSum;
