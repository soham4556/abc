import React from 'react';

const PharmIntelAI = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-[120px] pb-[120px] min-h-[60vh]">
      <div className="hero-badge"><div className="dot"></div>PREDICTIVE ANALYTICS</div>
      <h1 className="section-title">PharmIntel AI — <span>Manufacturing Analytics</span></h1>
      <p className="hero-sub" style={{ fontSize: '18px', maxWidth: '800px' }}>
        Stop looking in the rearview mirror. PharmIntel AI connects your manufacturing data silos to predict deviations, identify root causes instantly, and optimize batch yields dynamically.
      </p>
      
      <div className="feature-section" style={{ marginTop: '60px' }}>
        <div className="feature-text">
          <div className="eyebrow">Key Features</div>
          <h2>Intelligence <span>At Scale</span></h2>
          <ul className="feature-list" style={{ marginTop: '24px' }}>
            <li>Predictive deviation modeling</li>
            <li>Automated Root Cause Analysis (RCA)</li>
            <li>Yield optimization algorithms</li>
            <li>Natural language querying "Why did batch 42 fail?"</li>
            <li>Customizable dashboards for Plant Managers to Operators</li>
          </ul>
        </div>
        <div className="feature-visual">
          <div className="fv-header">
            <div className="fv-title">🧠 PharmIntel Central</div>
            <div className="fv-dots">
              <div className="fv-dot" style={{ background: '#ff5f57' }}></div>
              <div className="fv-dot" style={{ background: '#ffc030' }}></div>
              <div className="fv-dot" style={{ background: '#28c840' }}></div>
            </div>
          </div>
          <div className="fv-body">
            <div className="stat-grid">
              <div className="stat-box"><div className="sv">47</div><div className="sl">Predictions</div></div>
              <div className="stat-box"><div className="sv" style={{ color: 'var(--teal)' }}>94.2%</div><div className="sl">Accuracy</div></div>
              <div className="stat-box"><div className="sv" style={{ color: 'var(--blue-light)' }}>1.45</div><div className="sl">Cpk</div></div>
              <div className="stat-box"><div className="sv">₹12L</div><div className="sl">Saved MTD</div></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PharmIntelAI;
