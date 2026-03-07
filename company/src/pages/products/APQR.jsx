import React from 'react';

const APQR = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-[120px] pb-[120px] min-h-[60vh]">
      <div className="hero-badge"><div className="dot"></div>QUALITY REVIEW</div>
      <h1 className="section-title">APQR — <span>Annual Product Quality Review</span></h1>
      <p className="hero-sub" style={{ fontSize: '18px', maxWidth: '800px' }}>
        Automate your Annual Product Quality Reviews (APQR/PQR). Compile data from batch records, deviations, complaints, and stability studies into compliance-ready reports in minutes, not months.
      </p>
      
      <div className="feature-section reverse" style={{ marginTop: '60px' }}>
        <div className="feature-text">
          <div className="eyebrow">Key Features</div>
          <h2>From Months to <span>Minutes</span></h2>
          <ul className="feature-list" style={{ marginTop: '24px' }}>
            <li>Automated data aggregation across modules (opsIQ, BatchGenius)</li>
            <li>Statistical trend analysis and capability indices (Cpk/Ppk)</li>
            <li>Regulatory-compliant report templates (FDA, EMA)</li>
            <li>Electronic review and approval workflows</li>
            <li>Direct linkage to CAPAs and Change Controls</li>
          </ul>
        </div>
        <div className="feature-visual">
          <div className="fv-header">
            <div className="fv-title">📊 APQR Generation Studio</div>
            <div className="fv-dots">
              <div className="fv-dot" style={{ background: '#ff5f57' }}></div>
              <div className="fv-dot" style={{ background: '#ffc030' }}></div>
              <div className="fv-dot" style={{ background: '#28c840' }}></div>
            </div>
          </div>
          <div className="fv-body">
            <div className="stat-grid">
              <div className="stat-box"><div className="sv" style={{ color: 'var(--teal)' }}>12</div><div className="sl">Reports Ready</div></div>
              <div className="stat-box"><div className="sv">4</div><div className="sl">In Review</div></div>
              <div className="stat-box"><div className="sv">24h</div><div className="sl">Prep Time</div></div>
              <div className="stat-box"><div className="sv">100%</div><div className="sl">Data Traceable</div></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default APQR;
