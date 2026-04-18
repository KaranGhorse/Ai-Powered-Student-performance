import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor, RandomForestClassifier
from sklearn.preprocessing import StandardScaler
import joblib
import os

# Create models directory if it doesn't exist
os.makedirs('models', exist_ok=True)

# Generate synthetic student data
np.random.seed(42)
n_samples = 200

data = {
    'avg_marks': np.random.uniform(30, 95, n_samples),
    'attendance_pct': np.random.uniform(60, 100, n_samples),
    'assignment_score': np.random.uniform(20, 100, n_samples),
}

df = pd.DataFrame(data)

# Create target variables
# Predicted score is influenced by all features
df['predicted_score'] = (
    df['avg_marks'] * 0.5 +
    df['attendance_pct'] * 0.3 +
    df['assignment_score'] * 0.2 +
    np.random.normal(0, 5, n_samples)
)
df['predicted_score'] = df['predicted_score'].clip(0, 100)

# Risk level classification
df['risk_level'] = pd.cut(df['predicted_score'], 
                           bins=[0, 40, 70, 100],
                           labels=['High', 'Medium', 'Low'])

# Convert risk level to numeric
risk_mapping = {'Low': 0, 'Medium': 1, 'High': 2}
df['risk_numeric'] = df['risk_level'].map(risk_mapping)

# Prepare features and targets
X = df[['avg_marks', 'attendance_pct', 'assignment_score']]
y_score = df['predicted_score']
y_risk = df['risk_numeric']

# Split data
X_train, X_test, y_score_train, y_score_test = train_test_split(
    X, y_score, test_size=0.2, random_state=42
)
_, _, y_risk_train, y_risk_test = train_test_split(
    X, y_risk, test_size=0.2, random_state=42
)

# Scale features
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)

# Train score prediction model
score_model = RandomForestRegressor(n_estimators=100, random_state=42, max_depth=10)
score_model.fit(X_train_scaled, y_score_train)
score_accuracy = score_model.score(X_test_scaled, y_score_test)

# Train risk classification model
risk_model = RandomForestClassifier(n_estimators=100, random_state=42, max_depth=10)
risk_model.fit(X_train_scaled, y_risk_train)
risk_accuracy = risk_model.score(X_test_scaled, y_risk_test)

# Save models
joblib.dump(score_model, 'models/score_model.joblib')
joblib.dump(risk_model, 'models/risk_model.joblib')
joblib.dump(scaler, 'models/scaler.joblib')

print(f"✅ Models trained and saved!")
print(f"Score Model R² Score: {score_accuracy:.4f}")
print(f"Risk Model Accuracy: {risk_accuracy:.4f}")
print(f"Models saved in ./models/ directory")
