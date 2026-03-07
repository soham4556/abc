import React from 'react';

const FinancialServices = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-[120px] pb-[120px] min-h-[60vh]">
      <div className="hero-badge"><div className="dot"></div>FINANCE</div>
      <h1 className="section-title">Financial <span>Services</span></h1>
      <p className="hero-sub" style={{ fontSize: '18px', maxWidth: '800px' }}>
        Highly secure, immutable audit trails and compliance tracking workflows adapted for banking, insurance, and fintech regulatory environments.
      </p>
      
      <div className="feature-section reverse" style={{ marginTop: '60px' }}>
        <div className="feature-text">
          <div className="eyebrow">Industry Solutions</div>
          <h2>Immutable <span>Compliance</span></h2>
          <ul className="feature-list" style={{ marginTop: '24px' }}>
            <li>Policy and procedure document control</li>
            <li>Regulatory audit tracking and reporting</li>
            <li>KYC/AML compliance checklist automation</li>
            <li>Non-repudiable electronic signatures</li>
            <li>Risk and compliance dashboarding</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default FinancialServices;
