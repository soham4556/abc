import React from 'react';

const HealthcareLifeSciences = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-[120px] pb-[120px] min-h-[60vh]">
      <div className="hero-badge"><div className="dot"></div>HEALTHCARE</div>
      <h1 className="section-title">Healthcare & <span>Life Sciences</span></h1>
      <p className="hero-sub" style={{ fontSize: '18px', maxWidth: '800px' }}>
        Medical device manufacturing, clinical trials data management, and diagnostics laboratory capabilities strictly governed by ISO 13485.
      </p>
      
      <div className="feature-section" style={{ marginTop: '60px' }}>
        <div className="feature-text">
          <div className="eyebrow">Industry Solutions</div>
          <h2>Patient Safety <span>First</span></h2>
          <ul className="feature-list" style={{ marginTop: '24px' }}>
            <li>ISO 13485 compliant Quality Management System</li>
            <li>Medical device history records (DHR)</li>
            <li>Clinical trial data integrity and ALCOA++</li>
            <li>Supplier corrective action requests (SCAR)</li>
            <li>Complaints handling and MDR reporting</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default HealthcareLifeSciences;
