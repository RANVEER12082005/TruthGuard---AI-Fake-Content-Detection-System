import React, { useState } from 'react';
import Sidebar from '../../components/Sidebar';
import ResultCard from '../../components/ResultCard';
import { detectContent } from '../../services/api';
import toast from 'react-hot-toast';
import '../fakenews/FakeNews.css';

const FakeEmail = () => {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleDetect = async () => {
    if (!text.trim() || text.trim().length < 20) {
      toast.error('Please enter at least 20 characters');
      return;
    }
    setLoading(true);
    setResult(null);
    try {
      const { data } = await detectContent({ text, type: 'email' });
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
          <div className="page-icon-wrap" style={{ background: 'rgba(255,101,132,0.15)' }}>
            <span>📧</span>
          </div>
          <div>
            <h1 className="page-title">Fake Email Detector</h1>
            <p className="page-subtitle">Detect phishing and spam emails instantly</p>
          </div>
        </div>
        <div className="detect-card">
          <label className="input-label">Email Content</label>
          <textarea
            className="detect-textarea"
            placeholder="Paste the full email content here including subject and body..."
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
          <h3>💡 Signs of phishing emails</h3>
          <ul>
            <li>Urgent language asking you to act immediately</li>
            <li>Requests for passwords or personal information</li>
            <li>Suspicious sender addresses or domains</li>
            <li>Grammar mistakes and unusual formatting</li>
          </ul>
        </div>
      </main>
    </div>
  );
};

export default FakeEmail;