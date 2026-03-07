import React from 'react';

const FmcgFood = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-[120px] pb-[120px] min-h-[60vh]">
      <div className="hero-badge"><div className="dot"></div>FOOD PROCESSING</div>
      <h1 className="section-title">FMCG & <span>Food Processing</span></h1>
      <p className="hero-sub" style={{ fontSize: '18px', maxWidth: '800px' }}>
        FSSAI, HACCP, and ISO 22000 workflows for food safety — with end-to-end traceability, hygiene audits, and regulatory compliance built in.
      </p>
      
      <div className="feature-section" style={{ marginTop: '60px' }}>
        <div className="feature-text">
          <div className="eyebrow">Industry Solutions</div>
          <h2>Farm to Fork <span>Traceability</span></h2>
          <ul className="feature-list" style={{ marginTop: '24px' }}>
            <li>HACCP critical control point monitoring</li>
            <li>Automated hygiene and sanitation checklists</li>
            <li>Ingredient genealogy and recall management</li>
            <li>FSSAI/FDA compliance documentation</li>
            <li>High-volume batch release automation</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default FmcgFood;
