import React from 'react';

const SpecialtyChemicals = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-[120px] pb-[120px] min-h-[60vh]">
      <div className="hero-badge"><div className="dot"></div>CHEMICALS</div>
      <h1 className="section-title">Specialty <span>Chemicals</span></h1>
      <p className="hero-sub" style={{ fontSize: '18px', maxWidth: '800px' }}>
        Batch process optimization, safety data sheets, and EHS compliance for chemical plants with automated SOPs and real-time process controls.
      </p>
      
      <div className="feature-section reverse" style={{ marginTop: '60px' }}>
        <div className="feature-text">
          <div className="eyebrow">Industry Solutions</div>
          <h2>Control Complex <span>Reactions</span></h2>
          <ul className="feature-list" style={{ marginTop: '24px' }}>
            <li>Real-time reactor data monitoring and anomaly detection</li>
            <li>ISO 9001 quality management workflows</li>
            <li>Safety Data Sheet (SDS) management</li>
            <li>Environment, Health, and Safety (EHS) incident tracking</li>
            <li>Equipment calibration and breakdown tracking</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default SpecialtyChemicals;
