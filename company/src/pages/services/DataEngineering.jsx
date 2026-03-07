import React from 'react';

const DataEngineering = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-[120px] pb-[120px] min-h-[60vh]">
      <div className="hero-badge"><div className="dot"></div>DATA SERVICES</div>
      <h1 className="section-title">Data <span>Engineering</span></h1>
      <p className="hero-sub" style={{ fontSize: '18px', maxWidth: '800px' }}>
        Build robust data pipelines that unify your manufacturing floor, quality labs, and ERP systems into a single source of truth. Enable real-time analytics and predictive capabilities.
      </p>
      
      <div className="feature-section reverse" style={{ marginTop: '60px' }}>
        <div className="feature-text">
          <div className="eyebrow">Capabilities</div>
          <h2>Building the <span>Foundation</span></h2>
          <ul className="feature-list" style={{ marginTop: '24px' }}>
            <li>SCADA, PLC, and Historian data ingestion (OPC-UA, MQTT)</li>
            <li>Real-time streaming pipelines (Kafka, Kinesis)</li>
            <li>Data warehouse and data lake architecture (Snowflake, Databricks)</li>
            <li>Data governance and master data management</li>
            <li>Integration with SAP, Oracle, and other ERPs</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default DataEngineering;
