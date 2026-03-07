import React from 'react';

const Manufacturing = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-[120px] pb-[120px] min-h-[60vh]">
      <div className="hero-badge"><div className="dot"></div>MANUFACTURING</div>
      <h1 className="section-title">Discrete & Process <span>Manufacturing</span></h1>
      <p className="hero-sub" style={{ fontSize: '18px', maxWidth: '800px' }}>
        Discrete and process manufacturing with IoT-enabled monitoring, real-time dashboards, asset tracking, and OEE metrics for operational excellence.
      </p>
      
      <div className="feature-section reverse" style={{ marginTop: '60px' }}>
        <div className="feature-text">
          <div className="eyebrow">Industry Solutions</div>
          <h2>Factory of the <span>Future</span></h2>
          <ul className="feature-list" style={{ marginTop: '24px' }}>
            <li>Real-time Overall Equipment Effectiveness (OEE) tracking</li>
            <li>Digital work instructions and standard operating procedures</li>
            <li>Supplier quality management and incoming inspections</li>
            <li>Non-conformance material (NCM) workflows</li>
            <li>Energy consumption monitoring and analytics</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Manufacturing;
