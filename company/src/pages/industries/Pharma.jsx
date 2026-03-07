import React from 'react';

const Pharma = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-[120px] pb-[120px] min-h-[60vh]">
      <div className="hero-badge"><div className="dot"></div>PHARMACEUTICAL</div>
      <h1 className="section-title">Pharmaceutical <span>Manufacturing</span></h1>
      <p className="hero-sub" style={{ fontSize: '18px', maxWidth: '800px' }}>
        Complete GMP compliance for API, formulation, and packaging units — covering batch records, deviations, CAPA, and full audit readiness.
      </p>
      
      <div className="feature-section" style={{ marginTop: '60px' }}>
        <div className="feature-text">
          <div className="eyebrow">Industry Solutions</div>
          <h2>Audit-Ready <span>Always</span></h2>
          <ul className="feature-list" style={{ marginTop: '24px' }}>
            <li>21 CFR Part 11 electronic signatures and records</li>
            <li>ALCOA++ data integrity at every step</li>
            <li>Automated Annual Product Quality Reviews (APQR)</li>
            <li>Fully paperless Master Batch Records (MBR)</li>
            <li>OoS and OoT investigation workflows</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Pharma;
