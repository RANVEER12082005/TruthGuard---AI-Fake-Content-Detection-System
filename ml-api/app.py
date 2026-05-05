from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import os
import re

app = Flask(__name__)
CORS(app)

print("🔄 Loading TruthGuard ML Models...")

MODELS = {}
VECTORIZERS = {}

model_types = ["news", "email", "message", "other"]

for m in model_types:
    model_path      = f"models/{m}_model.pkl"
    vectorizer_path = f"models/{m}_vectorizer.pkl"
    if os.path.exists(model_path) and os.path.exists(vectorizer_path):
        MODELS[m]      = joblib.load(model_path)
        VECTORIZERS[m] = joblib.load(vectorizer_path)
        print(f"   ✅ Loaded {m} model")
    else:
        print(f"   ❌ Missing {m} model - run train_models.py first")

print("🚀 All models loaded!\n")

# ── Strong fake keyword sets ───────────────────────────
FAKE_KEYWORDS = [
    "click here", "claim now", "claim your prize", "you have won",
    "congratulations you", "free iphone", "free gift", "free recharge",
    "act now", "urgent", "account suspended", "account will be",
    "verify immediately", "verify now", "suspended immediately",
    "nigerian prince", "transfer funds", "million dollars",
    "miracle cure", "doctors dont want", "big pharma", "hidden cure",
    "one weird trick", "lose weight fast", "guaranteed returns",
    "500 percent", "government is hiding", "they dont want you",
    "share this or", "forward this", "your mother will die",
    "send your password", "send your pin", "send your otp",
    "your sim will", "your kyc", "your electricity will be cut",
    "earn 50000", "work from home earn", "no experience needed",
    "limited time offer", "exclusive offer", "selected for prize",
    "banned", "leaked", "shocking truth", "exposed",
    "flat earth", "moon landing fake", "microchip vaccine",
    "5g coronavirus", "bill gates created",
]

REAL_INDICATORS = [
    "according to", "published in", "study shows", "researchers found",
    "officially announced", "confirmed by", "government announced",
    "percent increase", "billion dollar", "clinical trial",
    "peer reviewed", "journal of", "university of",
    "press release", "spokesperson said", "data shows",
]


def preprocess_text(text):
    text = text.lower()
    text = re.sub(r'http\S+', '', text)
    text = re.sub(r'[^a-zA-Z\s]', '', text)
    text = re.sub(r'\s+', ' ', text).strip()
    return text


def rule_based_check(text):
    text_lower = text.lower()
    fake_hits  = [kw for kw in FAKE_KEYWORDS   if kw in text_lower]
    real_hits  = [kw for kw in REAL_INDICATORS if kw in text_lower]

    if len(fake_hits) >= 2:
        return "FAKE", min(0.95, 0.75 + len(fake_hits) * 0.05), fake_hits
    if len(fake_hits) == 1 and len(real_hits) == 0:
        return "FAKE", 0.78, fake_hits
    if len(real_hits) >= 2 and len(fake_hits) == 0:
        return "REAL", min(0.95, 0.75 + len(real_hits) * 0.05), real_hits
    return None, None, fake_hits


def get_reasons(text, label, fake_hits):
    reasons = []
    text_lower = text.lower()

    if label == "FAKE":
        if fake_hits:
            reasons.append(f"Suspicious phrases detected: {', '.join(fake_hits[:3])}")
        if any(w in text_lower for w in ["click", "link", "verify", "confirm"]):
            reasons.append("Contains suspicious call-to-action phrases")
        if any(w in text_lower for w in ["free", "prize", "winner", "won"]):
            reasons.append("Uses prize or free offer language common in scams")
        if any(w in text_lower for w in ["urgent", "immediately", "now", "suspended"]):
            reasons.append("Uses urgency tactics to pressure the reader")
        if not reasons:
            reasons.append("ML model detected fake content pattern")
    else:
        if any(w in text_lower for w in ["study", "research", "published", "confirmed"]):
            reasons.append("Contains credible research-based language")
        if any(w in text_lower for w in ["percent", "million", "billion", "official"]):
            reasons.append("Uses factual and verifiable statistics")
        reasons.append("No suspicious manipulation patterns detected")

    return reasons


@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "✅ TruthGuard ML API Running",
        "models":  list(MODELS.keys()),
        "version": "2.0.0"
    })


@app.route("/detect", methods=["POST"])
def detect():
    try:
        data = request.get_json()
        if not data:
            return jsonify({"error": "No data provided"}), 400

        text         = data.get("text", "").strip()
        content_type = data.get("type", "news").lower()

        if not text:
            return jsonify({"error": "Text is required"}), 400
        if len(text) < 5:
            return jsonify({"error": "Text too short"}), 400

        type_map = {
            "news":    "news",
            "email":   "email",
            "message": "message",
            "social":  "other",
            "review":  "other",
            "ad":      "other",
            "other":   "other",
        }
        model_key = type_map.get(content_type, "news")

        # ── Rule-based check first ─────────────────────
        rule_label, rule_conf, fake_hits = rule_based_check(text)

        if rule_label is not None:
            label      = rule_label
            confidence = rule_conf
        else:
            # ── ML model fallback ──────────────────────
            if model_key not in MODELS:
                return jsonify({"error": f"Model not found: {content_type}"}), 400

            cleaned    = preprocess_text(text)
            vectorized = VECTORIZERS[model_key].transform([cleaned])
            label      = MODELS[model_key].predict(vectorized)[0]
            proba      = MODELS[model_key].predict_proba(vectorized)[0]
            confidence = float(max(proba))
            fake_hits  = []

        reasons = get_reasons(text, label, fake_hits)

        return jsonify({
            "label":       label,
            "confidence":  round(confidence, 4),
            "type":        content_type,
            "reasons":     reasons,
            "text_length": len(text.split()),
        })

    except Exception as e:
        print(f"Detection error: {e}")
        return jsonify({"error": str(e)}), 500


@app.route("/health", methods=["GET"])
def health():
    return jsonify({
        "status":        "healthy",
        "models_loaded": list(MODELS.keys()),
    })


if __name__ == "__main__":
    print("🌐 Starting Flask server on http://localhost:8000")
    app.run(host="0.0.0.0", port=8000, debug=True)