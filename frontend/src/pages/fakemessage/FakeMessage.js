import React, { useState } from 'react';
import Sidebar from '../../components/Sidebar';
import ResultCard from '../../components/ResultCard';
import { detectContent } from '../../services/api';
import toast from 'react-hot-toast';
import '../fakenews/FakeNews.css';

const FakeMessage = () => {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleDetect = async () => {
    if (!text.trim() || text.trim().length < 10) {
      toast.error('Please enter at least 10 characters');
      return;
    }
    setLoading(true);
    setResult(null);
    try {
      const { data } = await detectContent({ text, type: 'message' });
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
          <div className="page-icon-wrap" style={{ background: 'rgba(67,233,123,0.15)' }}>
            <span>💬</span>
          </div>
          <div>
            <h1 className="page-title">Fake Message Detector</h1>
            <p className="page-subtitle">Check SMS and chat messages for scams or fraud</p>
          </div>
        </div>
        <div className="detect-card">
          <label className="input-label">Message Content</label>
          <textarea
            className="detect-textarea"
            placeholder="Paste the SMS or chat message here..."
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
          <h3>💡 Common message scam patterns</h3>
          <ul>
            <li>Prize winning or lottery scam messages</li>
            <li>OTP or bank account related fraud</li>
            <li>Fake delivery or courier notifications</li>
            <li>Unknown links asking for personal info</li>
          </ul>
        </div>
      </main>
    </div>
  );
};

export default FakeMessage;