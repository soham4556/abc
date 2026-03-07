import React from 'react';

const IntelliLabs = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-[120px] pb-[120px] min-h-[60vh]">
      <div className="hero-badge"><div className="dot"></div>LAB MANAGEMENT</div>
      <h1 className="section-title">IntelliLabs — <span>LIMS</span></h1>
      <p className="hero-sub" style={{ fontSize: '18px', maxWidth: '800px' }}>
        Next-generation Laboratory Information Management System. Automate sample tracking, instrument integration, and specification management with complete data integrity.
      </p>
      
      <div className="feature-section" style={{ marginTop: '60px' }}>
        <div className="feature-text">
          <div className="eyebrow">Key Features</div>
          <h2>Transform Your <span>QC Workflows</span></h2>
          <ul className="feature-list" style={{ marginTop: '24px' }}>
            <li>End-to-end sample lifecycle management</li>
            <li>Direct instrument integration (HPLC, GC, balances)</li>
            <li>Automated CoA (Certificate of Analysis) generation</li>
            <li>Stability study management and reporting</li>
            <li>OOS/OOT (Out of Specification/Trend) investigations</li>
          </ul>
        </div>
        <div className="feature-visual">
          <div className="fv-header">
            <div className="fv-title">🔬 IntelliLabs Dashboard</div>
            <div className="fv-dots">
              <div className="fv-dot" style={{ background: '#ff5f57' }}></div>
              <div className="fv-dot" style={{ background: '#ffc030' }}></div>
              <div className="fv-dot" style={{ background: '#28c840' }}></div>
            </div>
          </div>
          <div className="fv-body">
            <div className="stat-grid">
              <div className="stat-box"><div className="sv">142</div><div className="sl">Samples logged</div></div>
              <div className="stat-box"><div className="sv">8.5h</div><div className="sl">Turnaround</div></div>
              <div className="stat-box"><div className="sv" style={{ color: 'var(--teal)' }}>0</div><div className="sl">OOS Events</div></div>
              <div className="stat-box"><div className="sv">24</div><div className="sl">Tests Pending</div></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IntelliLabs;
