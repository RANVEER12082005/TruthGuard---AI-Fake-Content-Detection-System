import React from 'react';
import './ResultCard.css';

const ResultCard = ({ result }) => {
  if (!result) return null;

  const isFake = result.label === 'FAKE';
  const confidence = Math.round(result.confidence * 100);

  return (
    <div className={`result-card ${isFake ? 'fake' : 'real'}`}>
      <div className="result-header">
        <span className="result-icon">{isFake ? '⚠️' : '✅'}</span>
        <div>
          <h3 className="result-label">
            {isFake ? 'Fake Content Detected' : 'Content Appears Real'}
          </h3>
          <p className="result-type">Detection Type: {result.type}</p>
        </div>
      </div>

      <div className="result-confidence">
        <div className="confidence-header">
          <span>Confidence Score</span>
          <span className="confidence-value">{confidence}%</span>
        </div>
        <div className="confidence-bar">
          <div
            className="confidence-fill"
            style={{ width: `${confidence}%` }}
          />
        </div>
      </div>

      {result.reasons && result.reasons.length > 0 && (
        <div className="result-reasons">
          <h4>Key Indicators:</h4>
          <ul>
            {result.reasons.map((reason, i) => (
              <li key={i}>{reason}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default ResultCard;