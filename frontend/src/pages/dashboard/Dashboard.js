import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Sidebar from '../../components/Sidebar';
import './Dashboard.css';

const cards = [
  {
    path: '/fake-news',
    icon: '📰',
    title: 'Fake News',
    desc: 'Analyze news articles and headlines for misinformation',
    color: '#6c63ff',
  },
  {
    path: '/fake-email',
    icon: '📧',
    title: 'Fake Email',
    desc: 'Detect phishing and spam emails before they harm you',
    color: '#ff6584',
  },
  {
    path: '/fake-message',
    icon: '💬',
    title: 'Fake Message',
    desc: 'Check SMS and chat messages for scams or fraud',
    color: '#43e97b',
  },
  {
    path: '/other',
    icon: '🔍',
    title: 'Other Content',
    desc: 'Detect fake social media posts, reviews, and more',
    color: '#ffbe0b',
  },
];

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="layout">
      <Sidebar />
      <main className="main-content">
        <div className="dashboard-header">
          <div>
            <h1 className="dashboard-title">
              Welcome back, {user?.name?.split(' ')[0]} 👋
            </h1>
            <p className="dashboard-subtitle">
              What would you like to verify today?
            </p>
          </div>
          <div className="header-badge">
            <span>🛡️ AI Powered</span>
          </div>
        </div>

        <div className="stats-row">
          <div className="stat-card">
            <span className="stat-icon">🧠</span>
            <div>
              <p className="stat-value">NLP + ML</p>
              <p className="stat-label">Detection Engine</p>
            </div>
          </div>
          <div className="stat-card">
            <span className="stat-icon">⚡</span>
            <div>
              <p className="stat-value">Real-time</p>
              <p className="stat-label">Analysis Speed</p>
            </div>
          </div>
          <div className="stat-card">
            <span className="stat-icon">🎯</span>
            <div>
              <p className="stat-value">4 Types</p>
              <p className="stat-label">Content Covered</p>
            </div>
          </div>
          <div className="stat-card">
            <span className="stat-icon">🔒</span>
            <div>
              <p className="stat-value">Secure</p>
              <p className="stat-label">Private & Safe</p>
            </div>
          </div>
        </div>

        <h2 className="section-title">Detection Modules</h2>

        <div className="cards-grid">
          {cards.map((card) => (
            <div
              key={card.path}
              className="detection-card"
              onClick={() => navigate(card.path)}
              style={{ '--card-color': card.color }}
            >
              <div className="card-icon">{card.icon}</div>
              <h3 className="card-title">{card.title}</h3>
              <p className="card-desc">{card.desc}</p>
              <div className="card-arrow">→</div>
            </div>
          ))}
        </div>

        <div className="info-banner">
          <span className="info-icon">💡</span>
          <p>
            TruthGuard uses advanced NLP and Machine Learning models trained on
            thousands of verified fake and real content samples to give you
            accurate results.
          </p>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;