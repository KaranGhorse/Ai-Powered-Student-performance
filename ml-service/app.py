from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import joblib
import numpy as np
import os

app = FastAPI(title="Student Performance ML Service", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load models
models_dir = 'models'

try:
    score_model = joblib.load(os.path.join(models_dir, 'score_model.joblib'))
    risk_model = joblib.load(os.path.join(models_dir, 'risk_model.joblib'))
    scaler = joblib.load(os.path.join(models_dir, 'scaler.joblib'))
    print("✅ Models loaded successfully!")
except Exception as e:
    print(f"❌ Error loading models: {e}")
    print("Please run train_model.py first")

# Request/Response models
class PredictionInput(BaseModel):
    avg_marks: float
    attendance_pct: float
    assignment_score: float

class PredictionOutput(BaseModel):
    predicted_score: float
    risk_level: str
    confidence: float

# Risk level mapping
risk_labels = {0: "Low", 1: "Medium", 2: "High"}

@app.get("/")
async def root():
    return {
        "message": "Student Performance ML Service",
        "version": "1.0.0",
        "endpoints": {
            "POST /predict": "Get prediction for student scores",
            "GET /health": "Health check"
        }
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy", "service": "ML Service"}

@app.post("/predict", response_model=PredictionOutput)
async def predict(input_data: PredictionInput):
    try:
        # Validate inputs
        if not (0 <= input_data.avg_marks <= 100):
            raise HTTPException(status_code=400, detail="avg_marks must be between 0 and 100")
        if not (0 <= input_data.attendance_pct <= 100):
            raise HTTPException(status_code=400, detail="attendance_pct must be between 0 and 100")
        if not (0 <= input_data.assignment_score <= 100):
            raise HTTPException(status_code=400, detail="assignment_score must be between 0 and 100")

        # Prepare features
        features = np.array([[
            input_data.avg_marks,
            input_data.attendance_pct,
            input_data.assignment_score
        ]])

        # Scale features
        features_scaled = scaler.transform(features)

        # Make predictions
        predicted_score = float(score_model.predict(features_scaled)[0])
        predicted_score = max(0, min(100, predicted_score))  # Clip to 0-100

        risk_numeric = int(risk_model.predict(features_scaled)[0])
        risk_level = risk_labels[risk_numeric]

        # Calculate confidence
        risk_proba = risk_model.predict_proba(features_scaled)[0]
        confidence = float(np.max(risk_proba))

        return PredictionOutput(
            predicted_score=round(predicted_score, 2),
            risk_level=risk_level,
            confidence=round(confidence, 4)
        )

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction error: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)
