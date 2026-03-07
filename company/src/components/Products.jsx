import React from 'react';

const Products = () => {
  return (
    <section id="products" style={{ background: '#f8fafc', borderTop: '1px solid var(--card-border)' }}>
      <div className="section-inner">
        <div style={{ textAlign: 'center', maxWidth: '620px', margin: '0 auto 64px' }}>
          <div className="section-label">Product Suite</div>
          <h2 className="section-title">One Platform. <span>Complete Manufacturing Control.</span></h2>
          <p style={{ color: 'var(--gray)', fontSize: '16px', lineHeight: 1.7 }}>
            Eight integrated modules covering every step from raw material to finished product release — with an AI copilot in every module.
          </p>
        </div>

        {/* opsIQ */}
        <div className="feature-section">
          <div className="feature-text">
            <div className="eyebrow">opsIQ — Quality Management</div>
            <h2>Paperless Quality. <span>Zero Compliance Gaps.</span></h2>
            <p>Unified quality management for document control, CAPA, deviations, change control, audits, and training — with built-in 21 CFR Part 11 compliance and real-time dashboards.</p>
            <ul className="feature-list">
              <li>Document Control with version history & approval workflows</li>
              <li>CAPA Management with root cause analysis tracking</li>
              <li>Deviation & Change Control with automated escalations</li>
              <li>Audit Management with scheduling & findings tracking</li>
              <li>Training Management linked to SOPs & role assignments</li>
            </ul>
            <a href="#cta" className="btn-primary">Request opsIQ Demo →</a>
          </div>
          <div className="feature-visual">
            <div className="fv-header">
              <div className="fv-title">🗂 opsIQ — Quality Management</div>
              <div className="fv-dots">
                <div className="fv-dot" style={{ background: '#ff5f57' }}></div>
                <div className="fv-dot" style={{ background: '#ffc030' }}></div>
                <div className="fv-dot" style={{ background: '#28c840' }}></div>
              </div>
            </div>
            <div className="fv-body">
              <div className="stat-grid">
                <div className="stat-box"><div className="sv">12</div><div className="sl">Open CAPAs</div></div>
                <div className="stat-box"><div className="sv">28</div><div className="sl">Deviations</div></div>
                <div className="stat-box"><div className="sv" style={{ color: 'var(--teal)' }}>96.4%</div><div className="sl">Compliance</div></div>
                <div className="stat-box"><div className="sv">7</div><div className="sl">Pending Reviews</div></div>
              </div>
              <table className="mini-table">
                <thead>
                  <tr><th>CAPA ID</th><th>Root Cause</th><th>Status</th></tr>
                </thead>
                <tbody>
                  <tr><td>CA-1042</td><td>Equipment failure</td><td><span className="status-badge status-green">Closed</span></td></tr>
                  <tr><td>CA-1043</td><td>Process deviation</td><td><span className="status-badge status-blue">In Progress</span></td></tr>
                  <tr><td>CA-1044</td><td>Contamination risk</td><td><span className="status-badge status-red">Overdue</span></td></tr>
                  <tr><td>CA-1045</td><td>SOP non-compliance</td><td><span className="status-badge status-green">Closed</span></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* BatchGenius */}
        <div className="feature-section reverse">
          <div className="feature-text">
            <div className="eyebrow">BatchGenius — Batch Records</div>
            <h2>BatchGenius. <span>40% Faster Release.</span></h2>
            <p>Replace paper BMRs and logbooks with intelligent digital workflows. Capture process parameters in real-time, enforce in-process checks, and accelerate batch review-to-release.</p>
            <ul className="feature-list">
              <li>Master Batch Record templates with version control</li>
              <li>Real-time process parameter capture & limits enforcement</li>
              <li>Material dispensing verification with barcode integration</li>
              <li>Electronic logbooks — equipment, cleaning, area entry/exit</li>
              <li>Batch genealogy, full traceability & electronic signatures</li>
            </ul>
            <a href="#cta" className="btn-primary">Request BatchGenius Demo →</a>
          </div>
          <div className="feature-visual">
            <div className="fv-header">
              <div className="fv-title">🧪 BatchGenius — Batch Records</div>
              <div className="fv-dots">
                <div className="fv-dot" style={{ background: '#ff5f57' }}></div>
                <div className="fv-dot" style={{ background: '#ffc030' }}></div>
                <div className="fv-dot" style={{ background: '#28c840' }}></div>
              </div>
            </div>
            <div className="fv-body">
              <div className="stat-grid">
                <div className="stat-box"><div className="sv" style={{ color: 'var(--teal)' }}>98.2%</div><div className="sl">Yield Avg</div></div>
                <div className="stat-box"><div className="sv">4.8h</div><div className="sl">Cycle Time</div></div>
                <div className="stat-box"><div className="sv" style={{ color: 'var(--blue-light)' }}>94%</div><div className="sl">RFT Rate</div></div>
                <div className="stat-box"><div className="sv">6</div><div className="sl">Active Batches</div></div>
              </div>
              <table className="mini-table">
                <thead>
                  <tr><th>Batch ID</th><th>Product</th><th>Status</th></tr>
                </thead>
                <tbody>
                  <tr><td>BT-4821</td><td>Paracetamol 500mg</td><td><span className="status-badge status-green">Released</span></td></tr>
                  <tr><td>BT-4822</td><td>Amoxicillin 250mg</td><td><span className="status-badge status-blue">In Review</span></td></tr>
                  <tr><td>BT-4823</td><td>Omeprazole 20mg</td><td><span className="status-badge status-green">Released</span></td></tr>
                  <tr><td>BT-4824</td><td>Metformin 500mg</td><td><span className="status-badge status-red">Hold</span></td></tr>
                  <tr><td>BT-4825</td><td>Cetirizine 10mg</td><td><span className="status-badge status-yellow">In Process</span></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* PharmIntel */}
        <div className="feature-section">
          <div className="feature-text">
            <div className="eyebrow">PharmIntel AI — Analytics</div>
            <h2>Predict. Prevent. <span>Optimize.</span></h2>
            <p>AI-powered predictive analytics trained on pharmaceutical manufacturing data. Detect deviations before they occur, identify root causes in seconds, and optimize every batch with ML models.</p>
            <ul className="feature-list">
              <li>Predictive deviation detection using ML models</li>
              <li>Automated root cause analysis</li>
              <li>Real-time manufacturing dashboards</li>
              <li>Process capability analysis (Cpk, Ppk)</li>
              <li>Natural language query interface</li>
            </ul>
            <a href="#cta" className="btn-primary">See PharmIntel AI →</a>
          </div>
          <div className="feature-visual">
            <div className="fv-header">
              <div className="fv-title">🧠 PharmIntel AI — Predictive Analytics</div>
              <div className="fv-dots">
                <div className="fv-dot" style={{ background: '#ff5f57' }}></div>
                <div className="fv-dot" style={{ background: '#ffc030' }}></div>
                <div className="fv-dot" style={{ background: '#28c840' }}></div>
              </div>
            </div>
            <div className="fv-body">
              <div className="stat-grid">
                <div className="stat-box"><div className="sv">47</div><div className="sl">Predictions</div></div>
                <div className="stat-box"><div className="sv" style={{ color: 'var(--teal)' }}>94.2%</div><div className="sl">Accuracy</div></div>
                <div className="stat-box"><div className="sv" style={{ color: 'var(--blue-light)' }}>1.45</div><div className="sl">Cpk</div></div>
                <div className="stat-box"><div className="sv">₹12L</div><div className="sl">Saved MTD</div></div>
              </div>
              <table className="mini-table">
                <thead>
                  <tr><th>Deviation</th><th>Root Cause</th><th>Confidence</th></tr>
                </thead>
                <tbody>
                  <tr><td>DEV-1192</td><td>Calibration drift</td><td><span className="status-badge status-green">96%</span></td></tr>
                  <tr><td>DEV-1188</td><td>Raw material variability</td><td><span className="status-badge status-blue">88%</span></td></tr>
                  <tr><td>DEV-1185</td><td>Operator procedure</td><td><span className="status-badge status-yellow">82%</span></td></tr>
                  <tr><td>DEV-1179</td><td>Environmental shift</td><td><span className="status-badge status-yellow">74%</span></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;
