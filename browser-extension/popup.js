const API_URL = 'http://localhost:8000/detect';

let selectedType = 'news';

// Tab switching
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    selectedType = tab.dataset.type;
  });
});

// Grab page text
document.getElementById('grabBtn').addEventListener('click', () => {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    chrome.tabs.sendMessage(tabs[0].id, { action: 'getPageText' }, (response) => {
      if (response && response.text) {
        const shortened = response.text.substring(0, 500);
        document.getElementById('inputText').value = shortened;
      }
    });
  });
});

// Detect button
document.getElementById('detectBtn').addEventListener('click', async () => {
  const text = document.getElementById('inputText').value.trim();

  if (!text) {
    showError('Please enter some text to analyze');
    return;
  }

  if (text.length < 10) {
    showError('Please enter at least 10 characters');
    return;
  }

  showLoading();

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, type: selectedType }),
    });

    const data = await response.json();
    showResult(data);
  } catch (error) {
    showError('Cannot connect to TruthGuard API. Make sure the server is running.');
  }
});

function showLoading() {
  document.getElementById('resultArea').innerHTML = `
    <div class="loading">
      <span class="spinner"></span> Analyzing content...
    </div>
  `;
}

function showResult(data) {
  const isFake     = data.label === 'FAKE';
  const confidence = Math.round(data.confidence * 100);
  const reasons    = data.reasons || [];

  document.getElementById('resultArea').innerHTML = `
    <div class="result ${isFake ? 'fake' : 'real'}">
      <div class="result-top">
        <span class="result-emoji">${isFake ? '⚠️' : '✅'}</span>
        <div>
          <div class="result-label">
            ${isFake ? 'Fake Content Detected' : 'Content Appears Real'}
          </div>
          <div class="result-sub">Confidence: ${confidence}%</div>
        </div>
      </div>

      <div class="conf-row">
        <span>Confidence Score</span>
        <span class="conf-val">${confidence}%</span>
      </div>
      <div class="conf-bar">
        <div class="conf-fill" style="width: ${confidence}%"></div>
      </div>

      ${reasons.length > 0 ? `
        <ul class="reasons">
          ${reasons.map(r => `<li>${r}</li>`).join('')}
        </ul>
      ` : ''}
    </div>
  `;
}

function showError(message) {
  document.getElementById('resultArea').innerHTML = `
    <div class="result fake">
      <div class="result-top">
        <span class="result-emoji">❌</span>
        <div>
          <div class="result-label">Error</div>
          <div class="result-sub">${message}</div>
        </div>
      </div>
    </div>
  `;
}