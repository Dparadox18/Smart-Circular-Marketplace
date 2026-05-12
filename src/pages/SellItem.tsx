import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import "../styles/SellItem.scss";

const SellItem: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [prediction, setPrediction] = useState<{ resale: string; expiryDate: string; expiryDays: number } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showInfo, setShowInfo] = useState(false);

  const [form, setForm] = useState({
    brand: "",
    model: "",
    processor: "",
    ram: "",
    storage: "",
    storageType: "",
    manufactureDate: "",
    condition: "",
    repairs: "",
    repairedParts: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setPrediction(null);

    try {
      const response = await fetch("http://127.0.0.1:8000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          brand: form.brand,
          model: form.model,
          processor: form.processor,
          ram: Number(form.ram),
          storage: Number(form.storage),
          storageType: form.storageType,
          manufactureDate: form.manufactureDate,
          condition: form.condition,
          repairs: Number(form.repairs),
          repairedParts: form.repairedParts || "None",
        }),
      });

      if (!response.ok) throw new Error("Prediction request failed");
      const data = await response.json();

      if (data.error) throw new Error(data.error);

      setPrediction({
        resale: data.resale_value,
        expiryDate: data.predicted_expiry_date,
        expiryDays: data.predicted_expiry_days,
      });
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="sell-page">
      {/* ==== Header ==== */}
      <motion.header
        className="sell-header"
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7 }}
      >
        <div className="logo" onClick={() => navigate("/landing")}>
          <img src="/logo.png" alt="EcoCircle" />
          <h2>EcoMarket</h2>
        </div>
        <motion.button
          className="back-btn"
          onClick={() => navigate("/landing")}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
        >
          ⬅ Back
        </motion.button>
      </motion.header>

      {/* ==== Main ==== */}
      <motion.main
        className="sell-container"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <motion.div
          className="glass-card"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1>💻 Sell Your Laptop</h1>
          <p>Get precise resale value and estimated lifespan powered by AI.</p>

          <form onSubmit={handleSubmit} className="sell-form">
            <div className="form-grid">
              <input name="brand" placeholder="Brand (e.g., Dell)" required onChange={handleChange} />
              <input name="model" placeholder="Model (e.g., Inspiron 15)" required onChange={handleChange} />
              <input name="processor" placeholder="Processor (e.g., i5, Ryzen 7)" required onChange={handleChange} />
              <input name="ram" type="number" placeholder="RAM (GB)" required onChange={handleChange} />
              <input name="storage" type="number" placeholder="Storage (GB)" required onChange={handleChange} />
              <select name="storageType" required onChange={handleChange}>
                <option value="">Storage Type</option>
                <option value="SSD">SSD</option>
                <option value="HDD">HDD</option>
              </select>
              <input name="manufactureDate" type="date" required onChange={handleChange} />
              <select name="condition" required onChange={handleChange}>
                <option value="">Condition</option>
                <option value="New">New</option>
                <option value="Good">Good</option>
                <option value="Fair">Fair</option>
                <option value="Poor">Poor</option>
              </select>
              <input name="repairs" type="number" placeholder="No. of Repairs" required onChange={handleChange} />
              <input name="repairedParts" placeholder="Repaired Parts (if any)" onChange={handleChange} />
            </div>

            <motion.button
              type="submit"
              className="predict-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              disabled={loading}
            >
              {loading ? "Predicting..." : "Predict Value"}
            </motion.button>
          </form>

          {error && (
            <motion.p className="error-text" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
              {error}
            </motion.p>
          )}

          {prediction && (
            <motion.div
              className="prediction-box"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h3>📈 Prediction Results</h3>
              <p>
                <strong>Predicted Resale Value:</strong> ₹{prediction.resale}
              </p>
              <p>
                <strong>Expected Lifespan:</strong> {prediction.expiryDays} days
              </p>
              <p className="expiry-with-info">
                <strong>Predicted Expiry Date:</strong> {prediction.expiryDate}
                <span className="info-icon" onClick={() => setShowInfo(!showInfo)}>ℹ️</span>
                {showInfo && (
                  <div className="info-popup">
                    The expiry date refers to when software updates typically end and hardware becomes outdated.
                  </div>
                )}
              </p>

              <motion.button
                className="proceed-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() =>
                  navigate("/product-summary", {
                    state: {
                      resale: prediction.resale,
                      expiryDate: prediction.expiryDate,
                      brand: form.brand,
                      model: form.model,
                      condition: form.condition,
                    },
                  })
                }
              >
                Proceed Ahead
              </motion.button>
            </motion.div>
          )}
        </motion.div>
      </motion.main>

      {/* ==== Footer ==== */}
      <footer className="sell-footer">© 2025 EcoMarket. All Rights Reserved.</footer>
    </div>
  );
};

export default SellItem;
