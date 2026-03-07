import React from 'react';

const WhyUs = () => {
  return (
    <section style={{ background: 'var(--navy2)', borderTop: '1px solid var(--card-border)' }}>
      <div className="section-inner">
        <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 48px' }}>
          <div className="section-label">Why Payivva</div>
          <h2 className="section-title">Purpose-Built for <span>Pharma & Manufacturing</span></h2>
        </div>
        <div className="why-grid">
          <div className="why-card">
            <div className="why-icon">🏭</div>
            <h4>Pharma-Native Architecture</h4>
            <p>Audit trails, eSignatures, and ALCOA++ built in from day one — not an afterthought.</p>
          </div>
          <div className="why-card">
            <div className="why-icon">🤖</div>
            <h4>AI That Understands Manufacturing</h4>
            <p>PharmIntel AI trained on manufacturing data — predicting deviations and optimizing batch cycles.</p>
          </div>
          <div className="why-card">
            <div className="why-icon">⚡</div>
            <h4>90-Day Go-Live</h4>
            <p>Pre-configured workflows for pharma, chemical, and FMCG. Deploy in weeks, not quarters.</p>
          </div>
          <div className="why-card">
            <div className="why-icon">💰</div>
            <h4>60% Lower TCO</h4>
            <p>Compared to TrackWise and MasterControl. Cloud-native SaaS with no hidden costs.</p>
          </div>
          <div className="why-card">
            <div className="why-icon">🔗</div>
            <h4>Unified Platform</h4>
            <p>opsIQ, BatchGenius, IntelliLabs, IntelliAsset, APQR — one source of truth with NexA AI in every module.</p>
          </div>
          <div className="why-card">
            <div className="why-icon">🛡</div>
            <h4>Data Integrity by Design</h4>
            <p>ALCOA++ principles enforced at every data capture point with tamper-proof audit trails.</p>
          </div>
        </div>

        {/* Platform Architecture */}
        <div className="arch-center" style={{ marginTop: '64px' }}>
          <div className="arch-center-label">
            <div className="section-label">Unified Platform Architecture</div>
            <h3>One Platform. <span style={{ background: 'linear-gradient(135deg,var(--blue-light),var(--cyan))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Zero Silos.</span></h3>
          </div>
          <div className="arch-grid">
            <div className="arch-item"><div className="ai">🤖</div><div className="an">NexA AI</div><div className="as">AI Copilot</div></div>
            <div className="arch-item"><div className="ai">⚡</div><div className="an">EWS</div><div className="as">Early Warning</div></div>
            <div className="arch-item"><div className="ai">🧠</div><div className="an">PharmIntel AI</div><div className="as">Analytics</div></div>
            <div className="arch-item"><div className="ai">🗂</div><div className="an">opsIQ</div><div className="as">Quality Mgmt</div></div>
            <div className="arch-item"><div className="ai">📊</div><div className="an">APQR</div><div className="as">Quality Review</div></div>
            <div className="arch-item"><div className="ai">🏭</div><div className="an">IntelliAsset</div><div className="as">Asset Mgmt</div></div>
            <div className="arch-item"><div className="ai">🧪</div><div className="an">BatchGenius</div><div className="as">Batch Records</div></div>
            <div className="arch-item"><div className="ai">🔬</div><div className="an">IntelliLabs</div><div className="as">Lab Mgmt</div></div>
          </div>
          <div className="arch-metrics">
            <div className="arch-metric"><div className="am">8</div><div className="al">Modules</div></div>
            <div className="arch-metric"><div className="am">1</div><div className="al">Platform</div></div>
            <div className="arch-metric"><div className="am">0</div><div className="al">Silos</div></div>
            <div className="arch-metric"><div className="am">20+</div><div className="al">Plants Live</div></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
