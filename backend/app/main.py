from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.schemas import PredictRequest
import pandas as pd
import joblib
import datetime
import os

app = FastAPI(title="EcoMarket AI Backend", version="2.0")

# ===== Allow Frontend (React) Access =====
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # You can limit later to frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ===== Model Paths =====
base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
resale_model_path = os.path.join(base_dir, "models", "resale_rf_model.joblib")
expiry_model_path = os.path.join(base_dir, "models", "expiry_hgb_model.joblib")

# ===== Reference Date (same as Colab) =====
reference_date = pd.Timestamp("2025-10-12")

# ===== Load Models =====
try:
    resale_model = joblib.load(resale_model_path)
    expiry_model = joblib.load(expiry_model_path)
    print("✅ Models loaded successfully.")
except Exception as e:
    print(f"❌ Failed to load models: {e}")
    resale_model = None
    expiry_model = None


# ===== Helper: Preprocess Function (Colab-accurate) =====
def preprocess_input(input_dict, resale_model, expiry_model):
    df = pd.DataFrame([input_dict])

    # === Compute Age ===
    if "manufactureDate" in df.columns:
        df["manufactureDate"] = pd.to_datetime(df["manufactureDate"], errors="coerce")
        df["age_years"] = ((reference_date - df["manufactureDate"]).dt.days) / 365.25
        df = df.drop(columns=["manufactureDate"])

    # === Processor Classification (same as Colab) ===
    if "processor" in df.columns:
        proc_l = df["processor"].iloc[0].lower()
        proc_class = "low"
        if any(x in proc_l for x in ["i9", "i7", "ryzen 9", "ryzen 7", "m1", "apple"]):
            proc_class = "high"
        elif any(x in proc_l for x in ["i5", "ryzen 5"]):
            proc_class = "mid"
        df["proc_class"] = proc_class
        df = df.drop(columns=["processor"])

    # === Handle Empty repairedParts ===
    if "repairedParts" in df.columns and df["repairedParts"].iloc[0].strip() == "":
        df["repairedParts"] = "None"

    # === One-Hot Encode Categorical Columns ===
    cat_cols = [
        c
        for c in df.columns
        if c not in ["ram", "storage", "repairs", "age_years"]
    ]
    df = pd.get_dummies(df, columns=cat_cols, drop_first=True)

    # === Align with Model Features ===
    def align(df_in, features):
        for f in features:
            if f not in df_in.columns:
                df_in[f] = 0
        extra_cols = [c for c in df_in.columns if c not in features]
        df_in = df_in.drop(columns=extra_cols)
        return df_in[features]

    resale_features = getattr(resale_model, "feature_names_in_", [])
    expiry_features = getattr(expiry_model, "feature_names_in_", [])

    X_resale = align(df.copy(), resale_features)
    X_expiry = align(df.copy(), expiry_features)

    return X_resale, X_expiry


# ===== Predict Route =====
@app.post("/predict")
async def predict(req: PredictRequest):
    try:
        if resale_model is None or expiry_model is None:
            return {"error": "Models not loaded properly."}

        # Build input dict for preprocessing
        input_dict = {
            "brand": req.brand or "",
            "model": req.model or "",
            "processor": req.processor or "",
            "ram": req.ram or 8,
            "storage": req.storage or 256,
            "storageType": req.storageType or "SSD",
            "manufactureDate": req.manufactureDate or "2020-01-01",
            "condition": req.condition or "Good",
            "repairs": req.repairs or 0,
            "repairedParts": req.repairedParts or "None",
        }

        # === Preprocess Input ===
        X_resale, X_expiry = preprocess_input(input_dict, resale_model, expiry_model)

        # === Predictions ===
        pred_resale = resale_model.predict(X_resale)[0]
        pred_expiry_days = expiry_model.predict(X_expiry)[0]
        pred_expiry_date = reference_date + pd.Timedelta(days=int(round(pred_expiry_days)))

        # === Results ===
        return {
            "resale_value": f"₹{int(round(pred_resale)):,}",
            "predicted_expiry_date": str(pred_expiry_date.date()),
            "predicted_expiry_days": int(round(pred_expiry_days)),
        }

    except Exception as e:
        return {"error": str(e)}


@app.get("/")
def home():
    return {"message": "EcoMarket Prediction API running 🚀"}
