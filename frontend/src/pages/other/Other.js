import React, { useState } from 'react';
import Sidebar from '../../components/Sidebar';
import ResultCard from '../../components/ResultCard';
import { detectContent } from '../../services/api';
import toast from 'react-hot-toast';
import '../fakenews/FakeNews.css';

const Other = () => {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [selectedType, setSelectedType] = useState('social');

  const types = [
    { value: 'social', label: '📱 Social Media Post' },
    { value: 'review', label: '⭐ Fake Review' },
    { value: 'ad', label: '📢 Fake Advertisement' },
  ];

  const handleDetect = async () => {
    if (!text.trim() || text.trim().length < 10) {
      toast.error('Please enter at least 10 characters');
      return;
    }
    setLoading(true);
    setResult(null);
    try {
      const { data } = await detectContent({ text, type: selectedType });
      setResult(data);
      toast.success('Analysis complete!');
    } catch (err) {
      toast.error('Detection failed. Make sure ML API is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="layout">
      <Sidebar />
      <main className="main-content">
        <div className="page-header">
          <div className="page-icon-wrap" style={{ background: 'rgba(255,190,11,0.15)' }}>
            <span>🔍</span>
          </div>
          <div>
            <h1 className="page-title">Other Content Detector</h1>
            <p className="page-subtitle">Detect fake social posts, reviews, and advertisements</p>
          </div>
        </div>

        <div className="detect-card">
          <label className="input-label">Select Content Type</label>
          <div className="type-selector">
            {types.map((t) => (
              <button
                key={t.value}
                className={`type-btn ${selectedType === t.value ? 'active' : ''}`}
                onClick={() => setSelectedType(t.value)}
              >
                {t.label}
              </button>
            ))}
          </div>

          <label className="input-label" style={{ marginTop: '1.2rem' }}>Content</label>
          <textarea
            className="detect-textarea"
            placeholder="Paste the content you want to analyze..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={8}
          />
          <div className="textarea-footer">
            <span className="char-count">{text.length} characters</span>
            <button className="detect-btn" onClick={handleDetect} disabled={loading}>
              {loading ? <><span className="spinner" /> Analyzing...</> : <><span>🔍</span> Detect Now</>}
            </button>
          </div>
        </div>

        <ResultCard result={result} />

        <div className="tips-card">
          <h3>💡 What we detect</h3>
          <ul>
            <li>Fake social media posts and viral misinformation</li>
            <li>Paid or bot-generated fake product reviews</li>
            <li>Misleading or fraudulent advertisements</li>
            <li>AI-generated synthetic content</li>
          </ul>
        </div>
      </main>
    </div>
  );
};

export default Other;