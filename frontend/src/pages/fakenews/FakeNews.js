import React, { useState } from 'react';
import Sidebar from '../../components/Sidebar';
import ResultCard from '../../components/ResultCard';
import { detectContent } from '../../services/api';
import toast from 'react-hot-toast';
import './FakeNews.css';

const FakeNews = () => {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleDetect = async () => {
    if (!text.trim()) {
      toast.error('Please enter some text to analyze');
      return;
    }
    if (text.trim().length < 20) {
      toast.error('Please enter at least 20 characters');
      return;
    }
    setLoading(true);
    setResult(null);
    try {
      const { data } = await detectContent({ text, type: 'news' });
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
          <div className="page-icon-wrap" style={{ background: 'rgba(108,99,255,0.15)' }}>
            <span>📰</span>
          </div>
          <div>
            <h1 className="page-title">Fake News Detector</h1>
            <p className="page-subtitle">
              Paste a news article or headline to check if it's real or fake
            </p>
          </div>
        </div>

        <div className="detect-card">
          <label className="input-label">News Article / Headline</label>
          <textarea
            className="detect-textarea"
            placeholder="Paste news content here... (e.g. 'Scientists discover that drinking coffee makes you immortal...')"
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={8}
          />
          <div className="textarea-footer">
            <span className="char-count">{text.length} characters</span>
            <button
              className="detect-btn"
              onClick={handleDetect}
              disabled={loading}
            >
              {loading ? (
                <><span className="spinner" /> Analyzing...</>
              ) : (
                <><span>🔍</span> Detect Now</>
              )}
            </button>
          </div>
        </div>

        <ResultCard result={result} />

        <div className="tips-card">
          <h3>💡 Tips for better results</h3>
          <ul>
            <li>Paste the full article for more accurate detection</li>
            <li>Include the headline along with the body text</li>
            <li>Longer text gives higher confidence scores</li>
            <li>Works best with English language content</li>
          </ul>
        </div>
      </main>
    </div>
  );
};

export default FakeNews;