import React from 'react';

const BatchGenius = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-[120px] pb-[120px] min-h-[60vh]">
      <div className="hero-badge"><div className="dot"></div>BATCH RECORDS</div>
      <h1 className="section-title">BatchGenius — <span>Batch Records</span></h1>
      <p className="hero-sub" style={{ fontSize: '18px', maxWidth: '800px' }}>
        Replace paper BMRs and logbooks with intelligent digital workflows. Capture process parameters in real-time, enforce in-process checks, and accelerate batch review-to-release.
      </p>
      
      <div className="feature-section reverse" style={{ marginTop: '60px' }}>
        <div className="feature-text">
          <div className="eyebrow">Key Features</div>
          <h2>40% Faster <span>Batch Release</span></h2>
          <ul className="feature-list" style={{ marginTop: '24px' }}>
            <li>Master Batch Record templates with version control</li>
            <li>Real-time process parameter capture & limits enforcement</li>
            <li>Material dispensing verification with barcode integration</li>
            <li>Electronic logbooks — equipment, cleaning, area entry/exit</li>
            <li>Batch genealogy, full traceability & electronic signatures</li>
          </ul>
        </div>
        <div className="feature-visual">
          <div className="fv-header">
            <div className="fv-title">🧪 BatchGenius Production View</div>
            <div className="fv-dots">
              <div className="fv-dot" style={{ background: '#ff5f57' }}></div>
              <div className="fv-dot" style={{ background: '#ffc030' }}></div>
              <div className="fv-dot" style={{ background: '#28c840' }}></div>
            </div>
          </div>
          <div className="fv-body">
            <div className="stat-grid">
              <div className="stat-box"><div className="sv" style={{ color: 'var(--teal)' }}>98.2%</div><div className="sl">Yield Avg</div></div>
              <div className="stat-box"><div className="sv">4.8h</div><div className="sl">Cycle Time</div></div>
              <div className="stat-box"><div className="sv" style={{ color: 'var(--blue-light)' }}>94%</div><div className="sl">RFT Rate</div></div>
              <div className="stat-box"><div className="sv">6</div><div className="sl">Active Batches</div></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BatchGenius;
