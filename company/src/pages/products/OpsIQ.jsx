import React from 'react';

const OpsIQ = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-[120px] pb-[120px] min-h-[60vh]">
      <div className="hero-badge"><div className="dot"></div>QUALITY MANAGEMENT</div>
      <h1 className="section-title">opsIQ — <span>Quality Management System</span></h1>
      <p className="hero-sub" style={{ fontSize: '18px', maxWidth: '800px' }}>
        Paperless Quality. Zero Compliance Gaps. Unified quality management for document control, CAPA, deviations, change control, audits, and training — with built-in 21 CFR Part 11 compliance and real-time dashboards.
      </p>
      
      <div className="feature-section" style={{ marginTop: '60px' }}>
        <div className="feature-text">
          <div className="eyebrow">Key Features</div>
          <h2>A Complete View of <span>Quality Metrics</span></h2>
          <ul className="feature-list" style={{ marginTop: '24px' }}>
            <li>Document Control with version history & approval workflows</li>
            <li>CAPA Management with root cause analysis tracking</li>
            <li>Deviation & Change Control with automated escalations</li>
            <li>Audit Management with scheduling & findings tracking</li>
            <li>Training Management linked to SOPs & role assignments</li>
          </ul>
        </div>
        <div className="feature-visual">
          <div className="fv-header">
            <div className="fv-title">🗂 opsIQ Interface Preview</div>
            <div className="fv-dots">
              <div className="fv-dot" style={{ background: '#ff5f57' }}></div>
              <div className="fv-dot" style={{ background: '#ffc030' }}></div>
              <div className="fv-dot" style={{ background: '#28c840' }}></div>
            </div>
          </div>
          <div className="fv-body">
            <div className="stat-grid">
              <div className="stat-box"><div className="sv">12</div><div className="sl">Open CAPAs</div></div>
              <div className="stat-box"><div className="sv">28</div><div className="sl">Deviations</div></div>
              <div className="stat-box"><div className="sv" style={{ color: 'var(--teal)' }}>96.4%</div><div className="sl">Compliance</div></div>
              <div className="stat-box"><div className="sv">7</div><div className="sl">Pending Reviews</div></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OpsIQ;
