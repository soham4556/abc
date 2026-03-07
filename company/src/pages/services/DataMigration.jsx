import React from 'react';

const DataMigration = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-[120px] pb-[120px] min-h-[60vh]">
      <div className="hero-badge"><div className="dot"></div>DATA SERVICES</div>
      <h1 className="section-title">Data Platform <span>Migration</span></h1>
      <p className="hero-sub" style={{ fontSize: '18px', maxWidth: '800px' }}>
        Seamlessly transition your legacy data systems to modern, scalable cloud platforms. We ensure data integrity, minimal downtime, and zero data loss during your digital transformation journey.
      </p>
      
      <div className="feature-section" style={{ marginTop: '60px' }}>
        <div className="feature-text">
          <div className="eyebrow">Our Approach</div>
          <h2>Secure & Compliant <span>Migrations</span></h2>
          <ul className="feature-list" style={{ marginTop: '24px' }}>
            <li>Legacy system assessment and mapping</li>
            <li>Automated data extraction and transformation</li>
            <li>Validation and ALCOA++ compliance checks</li>
            <li>Parallel run testing for zero disruption</li>
            <li>Post-migration performance tuning</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default DataMigration;
