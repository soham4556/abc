import React from 'react';

const Compliance = () => {
  return (
    <section>
      <div className="section-inner">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center', marginBottom: '48px' }}>
          <div>
            <div className="section-label">Regulatory Compliance</div>
            <h2 className="section-title">Built for the Most <span>Stringent Regulations</span></h2>
            <ul className="feature-list" style={{ marginTop: '24px' }}>
              <li>Complete 21 CFR Part 11 with electronic signatures & audit trails</li>
              <li>EU Annex 11 computerized system validation support</li>
              <li>ALCOA++ data integrity at every data capture point</li>
              <li>IQ/OQ/PQ validation documentation included</li>
              <li>Role-based access with segregation of duties</li>
            </ul>
          </div>
          <div className="compliance-grid">
            <div className="compliance-card"><div className="ci">🏦</div><h4>21 CFR Part 11</h4><p>FDA electronic records & signatures</p></div>
            <div className="compliance-card"><div className="ci">🌍</div><h4>EU Annex 11</h4><p>European computerized systems</p></div>
            <div className="compliance-card"><div className="ci">🛡</div><h4>ALCOA++</h4><p>Complete data integrity principles</p></div>
            <div className="compliance-card"><div className="ci">🗒</div><h4>GxP Validated</h4><p>GMP, GLP, GDP compliant</p></div>
            <div className="compliance-card"><div className="ci">🔒</div><h4>Data Integrity</h4><p>Tamper-proof audit trails</p></div>
            <div className="compliance-card"><div className="ci">📄</div><h4>CSV Ready</h4><p>IQ/OQ/PQ documentation</p></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Compliance;
