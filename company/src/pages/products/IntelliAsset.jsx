import React from 'react';

const IntelliAsset = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-[120px] pb-[120px] min-h-[60vh]">
      <div className="hero-badge"><div className="dot"></div>ASSET MANAGEMENT</div>
      <h1 className="section-title">IntelliAsset — <span>Asset Management</span></h1>
      <p className="hero-sub" style={{ fontSize: '18px', maxWidth: '800px' }}>
        Complete lifecycle visibility across all your manufacturing equipment. Digitize maintenance schedules, calibration workflows, and breakdown management.
      </p>
      
      <div className="feature-section reverse" style={{ marginTop: '60px' }}>
        <div className="feature-text">
          <div className="eyebrow">Key Features</div>
          <h2>Maximize <span>Equipment Uptime</span></h2>
          <ul className="feature-list" style={{ marginTop: '24px' }}>
            <li>Preventive Maintenance (PM) scheduling and tracking</li>
            <li>Calibration management with auto-alerts</li>
            <li>Breakdown tracking and MTTR/MTBF analytics</li>
            <li>Spare parts inventory integration</li>
            <li>Digital logbooks and usage tracking</li>
          </ul>
        </div>
        <div className="feature-visual">
          <div className="fv-header">
            <div className="fv-title">🏭 IntelliAsset Command Center</div>
            <div className="fv-dots">
              <div className="fv-dot" style={{ background: '#ff5f57' }}></div>
              <div className="fv-dot" style={{ background: '#ffc030' }}></div>
              <div className="fv-dot" style={{ background: '#28c840' }}></div>
            </div>
          </div>
          <div className="fv-body">
            <div className="stat-grid">
              <div className="stat-box"><div className="sv" style={{ color: 'var(--teal)' }}>99.2%</div><div className="sl">Asset Uptime</div></div>
              <div className="stat-box"><div className="sv">3</div><div className="sl">Due PMs</div></div>
              <div className="stat-box"><div className="sv">1</div><div className="sl">Open Breakdown</div></div>
              <div className="stat-box"><div className="sv">542</div><div className="sl">Active Assets</div></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IntelliAsset;
