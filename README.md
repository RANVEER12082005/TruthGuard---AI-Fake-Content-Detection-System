# 🛡️ TruthGuard - AI Fake Content Detection System

> A full-stack AI-powered platform to detect fake news, phishing emails, scam messages, and other misinformation using NLP and Machine Learning.

---

## 🚀 Features

- 🔐 **User Authentication** — Secure Sign Up / Sign In with JWT
- 📰 **Fake News Detection** — Analyze news articles and headlines
- 📧 **Fake Email Detection** — Identify phishing and spam emails
- 💬 **Fake Message Detection** — Detect SMS scams and fraud
- 🔍 **Other Content** — Check social posts, reviews, and ads
- 🌐 **Browser Extension** — Detect fake content on any webpage
- 🧠 **ML Models** — Trained using TF-IDF + Logistic Regression
- ⚡ **Real-time Analysis** — Instant results with confidence scores

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js, React Router, Axios |
| Backend | Node.js, Express.js, MongoDB |
| Auth | JWT, bcryptjs |
| ML API | Python, Flask, Scikit-learn |
| NLP | TF-IDF Vectorizer |
| ML Model | Logistic Regression |
| Extension | Chrome Extension (Manifest V3) |

---

## 📁 Project Structure
TruthGuard/
├── frontend/          # React Application
├── backend/           # Node.js + Express API
├── ml-api/            # Python Flask ML API
│   ├── models/        # Trained ML models
│   ├── datasets/      # Training datasets
├── browser-extension/ # Chrome Extension
└── README.md

---

## ⚙️ Setup & Installation

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/TruthGuard.git
cd TruthGuard
```

### 2. Start Backend
```bash
cd backend
npm install
npm run dev
```

### 3. Start ML API
```bash
cd ml-api
pip3 install -r requirements.txt
python3 download_dataset.py
python3 train_models.py
python3 app.py
```

### 4. Start Frontend
```bash
cd frontend
npm install
npm start
```

### 5. Load Browser Extension
- Open `chrome://extensions`
- Enable Developer Mode
- Click Load Unpacked
- Select `browser-extension` folder

---

## 🧠 How It Works

1. User enters text in the web app or browser extension
2. Frontend sends request to Node.js backend
3. Backend forwards to Python Flask ML API
4. ML API runs rule-based check + TF-IDF + Logistic Regression
5. Returns label (FAKE/REAL), confidence score and reasons
6. Frontend displays beautiful result card

---

## 📊 ML Model Performance

| Model | Dataset Size | Accuracy |
|-------|-------------|----------|
| Fake News | 40 samples | ~95% |
| Fake Email | 40 samples | ~95% |
| Fake Message | 40 samples | ~95% |
| Other Content | 40 samples | ~95% |

---

## 👨‍💻 Author

**Ranveer Singh**
BTech Student
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [yourprofile](https://linkedin.com/in/yourprofile)

---

## 📄 License

MIT License — feel free to use this project for learning and portfolio purposes.