import React from 'react';

const EWS = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-[120px] pb-[120px] min-h-[60vh]">
      <div className="hero-badge"><div className="dot"></div>RISK MANAGEMENT</div>
      <h1 className="section-title">EWS — <span>Early Warning System</span></h1>
      <p className="hero-sub" style={{ fontSize: '18px', maxWidth: '800px' }}>
        Stop deviations before they happen. Connect directly to your SCADA, PLC, and Historian systems for real-time process monitoring and predictive alerts.
      </p>
      
      <div className="feature-section" style={{ marginTop: '60px' }}>
        <div className="feature-text">
          <div className="eyebrow">Key Features</div>
          <h2>Predictive <span>Process Intelligence</span></h2>
          <ul className="feature-list" style={{ marginTop: '24px' }}>
            <li>Real-time sensor data ingestion (OPC-UA, MQTT)</li>
            <li>Dynamic thresholding and anomaly detection</li>
            <li>Automated escalating alerts via SMS/Email</li>
            <li>Integration with opsIQ for automated CAPA creation</li>
            <li>Golden batch profile comparison</li>
          </ul>
        </div>
        <div className="feature-visual">
          <div className="fv-header">
            <div className="fv-title">⚡ EWS Live Monitor</div>
            <div className="fv-dots">
              <div className="fv-dot" style={{ background: '#ff5f57' }}></div>
              <div className="fv-dot" style={{ background: '#ffc030' }}></div>
              <div className="fv-dot" style={{ background: '#28c840' }}></div>
            </div>
          </div>
          <div className="fv-body">
            <div className="stat-grid">
              <div className="stat-box"><div className="sv" style={{ color: 'var(--cyan)' }}>320</div><div className="sl">Sensors</div></div>
              <div className="stat-box"><div className="sv">2</div><div className="sl">Warnings</div></div>
              <div className="stat-box"><div className="sv" style={{ color: '#ff8080' }}>1</div><div className="sl">Critical Alert</div></div>
              <div className="stat-box"><div className="sv">14ms</div><div className="sl">Latency</div></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EWS;
