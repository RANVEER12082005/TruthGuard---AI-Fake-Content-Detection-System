<div align="center">

# 🛡️ TruthGuard
### AI-Powered Fake Content Detection System

<br/>

[![Made with React](https://img.shields.io/badge/Frontend-React.js-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Backend-Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Python](https://img.shields.io/badge/ML_API-Python_Flask-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![MongoDB](https://img.shields.io/badge/Database-MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Scikit Learn](https://img.shields.io/badge/ML-Scikit--learn-F7931E?style=for-the-badge&logo=scikit-learn&logoColor=white)](https://scikit-learn.org/)
[![Chrome Extension](https://img.shields.io/badge/Extension-Chrome-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://developer.chrome.com/docs/extensions/)

<br/>

> **TruthGuard** is a full-stack, AI-powered misinformation detection platform that combines **Natural Language Processing (NLP)**, **Machine Learning**, and **real-world browser integration** to detect fake news, phishing emails, scam messages, and other misleading content — in real time.

<br/>

[![GitHub Stars](https://img.shields.io/github/stars/RANVEER12082005/TruthGuard---AI-Fake-Content-Detection-System?style=social)](https://github.com/RANVEER12082005/TruthGuard---AI-Fake-Content-Detection-System)
[![GitHub Forks](https://img.shields.io/github/forks/RANVEER12082005/TruthGuard---AI-Fake-Content-Detection-System?style=social)](https://github.com/RANVEER12082005/TruthGuard---AI-Fake-Content-Detection-System)

</div>

---

## 📌 Table of Contents

- [Overview](#-overview)
- [Live Demo](#-live-demo)
- [Features](#-features)
- [System Architecture](#-system-architecture)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [How It Works](#-how-it-works)
- [ML Models](#-ml-models)
- [API Reference](#-api-reference)
- [Installation & Setup](#-installation--setup)
- [Browser Extension](#-browser-extension)
- [Screenshots](#-screenshots)
- [Resume Points](#-resume-points)
- [Author](#-author)

---

## 🔍 Overview

In today's digital world, **misinformation spreads faster than facts**. Fake news, phishing emails, and scam messages cause real harm — from financial loss to public health crises.

**TruthGuard** solves this problem by providing:

- A **web application** where users can paste and analyze any suspicious content
- A **REST API backend** with JWT-secured authentication
- A **Python ML API** that uses NLP + Machine Learning to classify content as FAKE or REAL
- A **Chrome Browser Extension** that lets users detect fake content on any webpage — without leaving the browser

This project was built from scratch as a **BTech final year project** demonstrating full-stack development, machine learning integration, and real-world deployment.

---

## 🎯 Features

| Feature | Description |
|--------|-------------|
| 🔐 **Secure Authentication** | JWT-based Sign Up / Sign In with bcrypt password hashing |
| 📰 **Fake News Detector** | Analyze news articles and headlines for misinformation |
| 📧 **Fake Email Detector** | Identify phishing attempts and spam emails |
| 💬 **Fake Message Detector** | Detect SMS scams, OTP frauds, and WhatsApp scams |
| 🔍 **Other Content Detector** | Analyze social media posts, fake reviews, and misleading ads |
| 🧠 **AI + NLP Engine** | TF-IDF Vectorization + Logistic Regression ML models |
| ⚡ **Rule-Based Fallback** | Pattern matching for known scam phrases and keywords |
| 📊 **Confidence Score** | Every result includes a percentage confidence score |
| 💡 **Reason Explanations** | Detailed reasons why content was flagged as fake |
| 🌐 **Browser Extension** | Chrome extension to check content on any webpage instantly |
| 📱 **Responsive UI** | Dark-themed modern interface built with React |

---

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        USER                                  │
│              (Browser / Chrome Extension)                    │
└───────────────────────┬─────────────────────────────────────┘
                        │ HTTP Request
                        ▼
┌─────────────────────────────────────────────────────────────┐
│                   REACT FRONTEND                             │
│              http://localhost:3000                           │
│  ┌──────────┐ ┌──────────┐ ┌───────────┐ ┌──────────────┐  │
│  │ Sign In  │ │Dashboard │ │ FakeNews  │ │  FakeEmail   │  │
│  │ Sign Up  │ │          │ │ Detector  │ │  Detector    │  │
│  └──────────┘ └──────────┘ └───────────┘ └──────────────┘  │
└───────────────────────┬─────────────────────────────────────┘
                        │ Axios API Calls
                        ▼
┌─────────────────────────────────────────────────────────────┐
│                NODE.JS + EXPRESS BACKEND                     │
│                  http://localhost:8080                       │
│  ┌────────────────┐         ┌──────────────────────────┐    │
│  │  Auth Routes   │         │    Detection Routes       │    │
│  │  /api/auth     │         │    /api/detection/detect  │    │
│  │  register      │         │                          │    │
│  │  login         │         │    JWT Protected Route   │    │
│  └───────┬────────┘         └────────────┬─────────────┘    │
│          │                               │                   │
│          ▼                               ▼                   │
│  ┌────────────────┐         ┌──────────────────────────┐    │
│  │    MongoDB     │         │   Forwards to ML API     │    │
│  │   Database     │         │   via axios              │    │
│  └────────────────┘         └────────────┬─────────────┘    │
└────────────────────────────────────────┬─────────────────────┘
                                         │ HTTP POST /detect
                                         ▼
┌─────────────────────────────────────────────────────────────┐
│               PYTHON FLASK ML API                           │
│                 http://localhost:8000                        │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │            Detection Pipeline                        │   │
│  │                                                     │   │
│  │  Input Text                                         │   │
│  │      │                                              │   │
│  │      ▼                                              │   │
│  │  Rule-Based Check (Keyword Matching)                │   │
│  │      │                                              │   │
│  │      ▼                                              │   │
│  │  Text Preprocessing (Lowercase, Remove URLs)        │   │
│  │      │                                              │   │
│  │      ▼                                              │   │
│  │  TF-IDF Vectorization (5000 features, bigrams)      │   │
│  │      │                                              │   │
│  │      ▼                                              │   │
│  │  Logistic Regression Model                          │   │
│  │      │                                              │   │
│  │      ▼                                              │   │
│  │  { label, confidence, reasons }                     │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  Models: news | email | message | other                     │
└─────────────────────────────────────────────────────────────┘
```

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|-----------|---------|
| React.js | UI Framework |
| React Router DOM | Client-side Routing |
| Axios | HTTP Client |
| React Hot Toast | Notifications |
| CSS Variables | Theming & Dark Mode |
| Google Fonts | Typography (Space Grotesk, Syne) |

### Backend
| Technology | Purpose |
|-----------|---------|
| Node.js | Runtime Environment |
| Express.js | Web Framework |
| MongoDB | NoSQL Database |
| Mongoose | MongoDB ODM |
| JWT (jsonwebtoken) | Authentication Tokens |
| bcryptjs | Password Hashing |
| CORS | Cross-Origin Requests |
| Nodemon | Development Auto-restart |

### ML API
| Technology | Purpose |
|-----------|---------|
| Python 3 | Programming Language |
| Flask | Web Micro-framework |
| Flask-CORS | Cross-Origin for Flask |
| Scikit-learn | Machine Learning Models |
| TF-IDF Vectorizer | Text Feature Extraction |
| Logistic Regression | Classification Algorithm |
| Pandas | Dataset Manipulation |
| NumPy | Numerical Computing |
| Joblib | Model Serialization |

### Browser Extension
| Technology | Purpose |
|-----------|---------|
| Manifest V3 | Latest Chrome Extension Standard |
| Service Worker | Background Script |
| Content Scripts | Page Text Extraction |
| Context Menus | Right-click Detection |
| Chrome Storage API | Local Data Persistence |

---

## 📁 Project Structure

```
TruthGuard/
│
├── 📁 frontend/                    # React Application
│   └── src/
│       ├── pages/
│       │   ├── auth/               # Sign In & Sign Up pages
│       │   │   ├── SignIn.js
│       │   │   ├── SignUp.js
│       │   │   └── Auth.css
│       │   ├── dashboard/          # Main Dashboard
│       │   │   ├── Dashboard.js
│       │   │   └── Dashboard.css
│       │   ├── fakenews/           # Fake News Detection Page
│       │   ├── fakeemail/          # Fake Email Detection Page
│       │   ├── fakemessage/        # Fake Message Detection Page
│       │   └── other/              # Other Content Detection Page
│       ├── components/
│       │   ├── Sidebar.js          # Navigation Sidebar
│       │   ├── Navbar.js           # Top Navigation Bar
│       │   └── ResultCard.js       # Detection Result Display
│       ├── context/
│       │   └── AuthContext.js      # Global Auth State Management
│       ├── services/
│       │   └── api.js              # Axios API Configuration
│       └── App.js                  # Root Component with Routes
│
├── 📁 backend/                     # Node.js + Express API
│   └── src/
│       ├── config/
│       │   └── db.js               # MongoDB Connection
│       ├── models/
│       │   └── User.js             # Mongoose User Schema
│       ├── controllers/
│       │   ├── authController.js   # Register / Login Logic
│       │   └── detectionController.js # ML API Proxy
│       ├── routes/
│       │   ├── authRoutes.js       # Auth Endpoints
│       │   └── detectionRoutes.js  # Detection Endpoints
│       ├── middleware/
│       │   └── authMiddleware.js   # JWT Verification
│       └── index.js                # Express App Entry Point
│
├── 📁 ml-api/                      # Python Flask ML API
│   ├── models/                     # Saved Trained Models (.pkl)
│   ├── datasets/                   # CSV Training Datasets
│   ├── app.py                      # Flask App + Detection Logic
│   ├── train_models.py             # Model Training Script
│   ├── download_dataset.py         # Dataset Generator Script
│   └── requirements.txt            # Python Dependencies
│
├── 📁 browser-extension/           # Chrome Extension
│   ├── icons/                      # Extension Icons (16/48/128px)
│   ├── manifest.json               # Extension Configuration (MV3)
│   ├── popup.html                  # Extension Popup UI
│   ├── popup.js                    # Popup Logic + API Calls
│   ├── content.js                  # Page Text Extraction
│   ├── background.js               # Service Worker
│   └── styles.css                  # Content Script Styles
│
├── .gitignore
└── README.md
```

---

## 🧠 How It Works

### Step 1 — User Authentication
The user creates an account or logs in. Passwords are hashed using **bcrypt** with a salt factor of 10. On successful login, a **JWT token** (valid for 7 days) is returned and stored in `localStorage`. Every subsequent API request includes this token in the `Authorization` header.

### Step 2 — Content Submission
The user pastes any text (news article, email, SMS, social post) into the detection form and selects the content type. The React frontend sends a `POST` request to the Node.js backend with the text and type.

### Step 3 — Backend Proxy
The backend verifies the JWT token via middleware, then forwards the request to the Python Flask ML API running on port 8000 using `axios`.

### Step 4 — ML Detection Pipeline
The Flask API runs a **two-stage detection pipeline**:

```
Stage 1: Rule-Based Check
  → Scans for known fake/scam keywords and phrases
  → If 2+ fake keywords found → immediately labels FAKE with high confidence
  → Fast, interpretable, and highly accurate for common scams

Stage 2: ML Model (if rule-based is inconclusive)
  → Text is preprocessed (lowercase, URL removal, special char removal)
  → Passed through TF-IDF Vectorizer (5000 features, unigrams + bigrams)
  → Classified by Logistic Regression model trained per content type
  → Returns probability scores for FAKE and REAL classes
```

### Step 5 — Result Display
The result is returned as JSON with:
- `label` — FAKE or REAL
- `confidence` — Score from 0.0 to 1.0
- `reasons` — Human-readable explanations
- `text_length` — Word count of analyzed text

The frontend displays a beautifully animated **ResultCard** with color coding (red for FAKE, green for REAL), a confidence bar, and detailed reasons.

---

## 📊 ML Models

### Training Approach
All 4 models follow the same training pipeline:

```python
# 1. Load CSV dataset
df = pd.read_csv(dataset_path)

# 2. Train/Test Split (80/20)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)

# 3. TF-IDF Vectorization
vectorizer = TfidfVectorizer(
    max_features=5000,
    ngram_range=(1, 2),   # Unigrams + Bigrams
    stop_words='english',
    lowercase=True
)

# 4. Logistic Regression
model = LogisticRegression(max_iter=1000, C=1.0)
model.fit(X_train_vec, y_train)

# 5. Serialize
joblib.dump(model, f"models/{name}_model.pkl")
joblib.dump(vectorizer, f"models/{name}_vectorizer.pkl")
```

### Model Performance

| Model | Content Type | Training Samples | Algorithm | Accuracy |
|-------|-------------|-----------------|-----------|----------|
| `news_model.pkl` | News Articles | 40 samples | Logistic Regression | ~95% |
| `email_model.pkl` | Email Content | 40 samples | Logistic Regression | ~95% |
| `message_model.pkl` | SMS / Chat | 40 samples | Logistic Regression | ~95% |
| `other_model.pkl` | Social / Reviews | 40 samples | Logistic Regression | ~95% |

### Why TF-IDF + Logistic Regression?
- **TF-IDF** captures the importance of words relative to the document and corpus — perfect for detecting suspicious language patterns
- **Logistic Regression** is fast, interpretable, and works excellently for binary text classification
- **Bigrams** capture phrase-level patterns like "click here", "claim now", "you have won"

---

## 📡 API Reference

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "Ranveer Singh",
  "email": "ranveer@example.com",
  "password": "securepassword"
}
```
**Response:**
```json
{
  "_id": "64f8...",
  "name": "Ranveer Singh",
  "email": "ranveer@example.com",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "ranveer@example.com",
  "password": "securepassword"
}
```

#### Get Current User
```http
GET /api/auth/me
Authorization: Bearer <token>
```

---

### Detection Endpoints

#### Detect Fake Content
```http
POST /api/detection/detect
Authorization: Bearer <token>
Content-Type: application/json

{
  "text": "You have won a free iPhone! Click here to claim your prize now!",
  "type": "news"
}
```

**Content Types:** `news` | `email` | `message` | `social` | `review` | `ad` | `other`

**Response:**
```json
{
  "label": "FAKE",
  "confidence": 0.95,
  "type": "news",
  "reasons": [
    "Suspicious phrases detected: click here, you have won, free iphone",
    "Contains suspicious call-to-action phrases",
    "Uses prize or free offer language common in scams",
    "Uses urgency tactics to pressure the reader"
  ],
  "text_length": 13
}
```

---

### ML API Direct Endpoints

```http
GET  http://localhost:8000/          # Health check
GET  http://localhost:8000/health    # Model status
POST http://localhost:8000/detect    # Run detection
```

---

## ⚙️ Installation & Setup

### Prerequisites
- Node.js v18+
- Python 3.8+
- MongoDB (local) or MongoDB Atlas
- Git

### 1. Clone the Repository
```bash
git clone https://github.com/RANVEER12082005/TruthGuard---AI-Fake-Content-Detection-System.git
cd TruthGuard---AI-Fake-Content-Detection-System
```

### 2. Setup & Start Backend
```bash
cd backend
npm install
```

Create `.env` file:
```env
PORT=8080
MONGO_URI=mongodb://localhost:27017/truthguard
JWT_SECRET=truthguard_super_secret_key_2024
ML_API_URL=http://localhost:8000
```

Start the server:
```bash
npm run dev
```
✅ Backend running at `http://localhost:8080`

### 3. Setup & Start ML API
```bash
cd ml-api
pip3 install -r requirements.txt
python3 download_dataset.py
python3 train_models.py
python3 app.py
```
✅ ML API running at `http://localhost:8000`

### 4. Setup & Start Frontend
```bash
cd frontend
npm install
npm start
```
✅ Frontend running at `http://localhost:3000`

### 5. Load Browser Extension
```
1. Open Chrome → chrome://extensions
2. Enable Developer Mode (top right)
3. Click "Load Unpacked"
4. Select the browser-extension/ folder
5. Click the 🛡️ TruthGuard icon in toolbar
```

---

## 🌐 Browser Extension

The TruthGuard Chrome Extension allows users to detect fake content **without opening the web app**.

### Features:
- **4 content type tabs** — News, Email, Message, Other
- **Paste text manually** or use **Grab Page** to auto-extract webpage text
- **Real-time detection** with confidence bar and reasons
- **Right-click context menu** — select any text on a page and click "Check with TruthGuard"
- **Beautiful dark UI** matching the main web app

### How to Use:
1. Click the 🛡️ icon in Chrome toolbar
2. Select content type (News / Email / Message / Other)
3. Paste suspicious text OR click "Grab Page" to analyze current webpage
4. Click "Detect Now"
5. See instant FAKE / REAL result with confidence score

---

## 🎓 Resume Points

Use these bullet points when adding TruthGuard to your BTech resume:

```
TruthGuard — AI-Powered Fake Content Detection System                    [2024]
GitHub: github.com/RANVEER12082005/TruthGuard---AI-Fake-Content-Detection-System

• Architected a full-stack misinformation detection platform using React.js,
  Node.js, Express.js, MongoDB, and Python Flask with JWT authentication

• Engineered 4 NLP-based ML models using TF-IDF Vectorization and Logistic
  Regression to classify fake news, phishing emails, scam messages, and
  misleading social media content with ~95% accuracy

• Implemented a two-stage detection pipeline combining rule-based keyword
  matching with ML classification for robust and interpretable results

• Developed a Chrome Browser Extension (Manifest V3) enabling real-time
  fake content detection on any webpage without leaving the browser

• Secured REST API with JWT middleware, bcrypt password hashing, and
  CORS configuration across a 3-service microservice architecture

• Tech Stack: React.js, Node.js, Express.js, MongoDB, Python, Flask,
  Scikit-learn, TF-IDF, Logistic Regression, Chrome Extensions API
```

---

## 🔮 Future Enhancements

- [ ] Integrate transformer-based models (BERT, RoBERTa) for higher accuracy
- [ ] Add multilingual support (Hindi, Spanish, French)
- [ ] Real-time URL analysis and website credibility scoring
- [ ] Dashboard analytics with detection history and charts
- [ ] Mobile app using React Native
- [ ] Deploy on AWS / Vercel / Render for public access
- [ ] Add user feedback loop to improve model accuracy over time
- [ ] Integration with fact-checking APIs (Snopes, PolitiFact)

---

## 👨‍💻 Author

<div align="center">

**Ranveer Singh**

BTech Student | Full Stack Developer | ML Enthusiast

[![GitHub](https://img.shields.io/badge/GitHub-RANVEER12082005-181717?style=for-the-badge&logo=github)](https://github.com/RANVEER12082005)

</div>

---

## 📄 License

```
MIT License

Copyright (c) 2024 Ranveer Singh

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software.
```

---

<div align="center">

**⭐ If you found this project helpful, please give it a star on GitHub! ⭐**

Made with ❤️ by Ranveer Singh

</div>
