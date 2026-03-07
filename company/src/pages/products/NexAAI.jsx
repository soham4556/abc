import React from 'react';
import AIChatCard from '../../components/AIChatCard';

const NexAAI = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-[120px] pb-[120px] min-h-[60vh]">
      <div className="hero-badge"><div className="dot"></div>AI COPILOT</div>
      <h1 className="section-title">NexA AI — <span>Your Autonomous Copilot</span></h1>
      <p className="hero-sub" style={{ fontSize: '18px', maxWidth: '800px' }}>
        NexA is an embedded AI assistant present across the entire Payivva suite. It monitors data streams, detects anomalies, creates CAPAs, and talks to you in plain English to keep your plant running smoothly.
      </p>
      
      <div className="feature-section reverse" style={{ marginTop: '60px' }}>
        <div className="feature-text">
          <div className="eyebrow">Key Features</div>
          <h2>Conversational <span>Control</span></h2>
          <ul className="feature-list" style={{ marginTop: '24px' }}>
            <li>24/7 autonomous monitoring of connected sensors</li>
            <li>Auto-creates deviations and links related SOPs</li>
            <li>Suggests CAPAs based on historical resolution data</li>
            <li>Voice-to-text logbook entries for operators</li>
            <li>Fully validated and 21 CFR Part 11 compliant</li>
          </ul>
        </div>
        <div className="feature-visual" style={{ boxShadow: 'none', background: 'transparent', border: 'none' }}>
          <AIChatCard />
        </div>
      </div>
    </div>
  );
};

export default NexAAI;
