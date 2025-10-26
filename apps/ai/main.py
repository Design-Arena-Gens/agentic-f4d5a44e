from fastapi import FastAPI
from pydantic import BaseModel, Field
from typing import Dict, List
import numpy as np
from sklearn.linear_model import LogisticRegression

app = FastAPI(title="EduBloom AI Service", version="1.0.0")

FEATURES = [
    "attendance",
    "gpa",
    "assignments_on_time",
    "quiz_avg",
    "lms_activity"
]


class PredictPayload(BaseModel):
    attendance: float = Field(..., ge=0, le=100)
    gpa: float = Field(..., ge=0, le=4)
    assignments_on_time: float = Field(..., ge=0, le=1)
    quiz_avg: float = Field(..., ge=0, le=100)
    lms_activity: float = Field(..., ge=0, le=1)


class RetrainPayload(BaseModel):
    records: List[Dict[str, float]]


class ModelState:
    def __init__(self) -> None:
        self.model = LogisticRegression()
        self._init_model()

    def _init_model(self) -> None:
        # Seed the model with synthetic data for predictable responses
        X = np.array([
            [95, 3.8, 0.95, 88, 0.9],
            [72, 2.5, 0.6, 65, 0.45],
            [88, 3.4, 0.9, 74, 0.7],
            [65, 2.1, 0.5, 58, 0.3]
        ])
        y = np.array([0, 1, 0, 1])
        self.model.fit(X, y)

    def predict(self, payload: PredictPayload) -> Dict[str, float]:
        vector = np.array([[payload.attendance, payload.gpa, payload.assignments_on_time, payload.quiz_avg, payload.lms_activity]])
        probability = self.model.predict_proba(vector)[0][1]
        coefs = self.model.coef_[0]
        factors = {feature: round(float(weight), 3) for feature, weight in zip(FEATURES, coefs)}
        return {
            "riskScore": round(float(probability), 2),
            "factors": factors
        }

    def explain(self) -> Dict[str, float]:
        coefs = self.model.coef_[0]
        return {feature: round(float(weight), 3) for feature, weight in zip(FEATURES, coefs)}

    def retrain(self, records: List[Dict[str, float]]) -> None:
        if not records:
            raise ValueError("No records supplied")
        X = []
        y = []
        for record in records:
            X.append([record.get(feature, 0) for feature in FEATURES])
            y.append(record.get("label", 0))
        X_array = np.array(X)
        y_array = np.array(y)
        if len(np.unique(y_array)) < 2:
            raise ValueError("Retrain data must contain both classes")
        self.model.fit(X_array, y_array)


state = ModelState()


@app.post("/predict")
def predict(payload: PredictPayload):
    return state.predict(payload)


@app.post("/explain")
def explain():
    return {"featureImportance": state.explain()}


@app.post("/retrain")
def retrain(payload: RetrainPayload):
    try:
        state.retrain(payload.records)
        return {"status": "success", "message": "Model retrained"}
    except ValueError as exc:
        return {"status": "error", "message": str(exc)}
