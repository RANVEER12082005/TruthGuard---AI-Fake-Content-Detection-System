import pandas as pd
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, classification_report
import joblib
import os

print("🧠 Starting TruthGuard Model Training...")
print("=" * 50)

os.makedirs("models", exist_ok=True)

def train_model(dataset_path, model_name, content_type):
    print(f"\n📊 Training {content_type} model...")

    # Load dataset
    df = pd.read_csv(dataset_path)
    print(f"   Dataset size: {len(df)} samples")

    X = df["text"].values
    y = df["label"].values

    # Split data
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42
    )

    # Vectorize text
    vectorizer = TfidfVectorizer(
        max_features=5000,
        ngram_range=(1, 2),
        stop_words='english',
        lowercase=True
    )

    X_train_vec = vectorizer.fit_transform(X_train)
    X_test_vec  = vectorizer.transform(X_test)

    # Train model
    model = LogisticRegression(
        max_iter=1000,
        random_state=42,
        C=1.0
    )
    model.fit(X_train_vec, y_train)

    # Evaluate
    y_pred    = model.predict(X_test_vec)
    accuracy  = accuracy_score(y_test, y_pred)
    print(f"   ✅ Accuracy: {accuracy * 100:.1f}%")

    # Save model and vectorizer
    joblib.dump(model,      f"models/{model_name}_model.pkl")
    joblib.dump(vectorizer, f"models/{model_name}_vectorizer.pkl")
    print(f"   💾 Saved: models/{model_name}_model.pkl")
    print(f"   💾 Saved: models/{model_name}_vectorizer.pkl")

    return accuracy

# Train all 4 models
results = {}

results["news"]    = train_model("datasets/news_dataset.csv",    "news",    "Fake News")
results["email"]   = train_model("datasets/email_dataset.csv",   "email",   "Fake Email")
results["message"] = train_model("datasets/message_dataset.csv", "message", "Fake Message")
results["other"]   = train_model("datasets/other_dataset.csv",   "other",   "Other Content")

print("\n" + "=" * 50)
print("🎉 All Models Trained Successfully!")
print("=" * 50)
for name, acc in results.items():
    print(f"   {name.upper():<12} → {acc * 100:.1f}% accuracy")
print("=" * 50)
print("\n✅ Models saved in ml-api/models/ folder")
print("🚀 Ready to start the Flask API!")