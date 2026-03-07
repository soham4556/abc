import React from 'react';

const AiMachineLearning = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-[120px] pb-[120px] min-h-[60vh]">
      <div className="hero-badge"><div className="dot"></div>INTELLIGENCE</div>
      <h1 className="section-title">AI & <span>Machine Learning</span></h1>
      <p className="hero-sub" style={{ fontSize: '18px', maxWidth: '800px' }}>
        Deploy custom AI models trained specifically on your manufacturing data to optimize yield, predict equipment failures, and automate complex quality decisions.
      </p>
      
      <div className="feature-section" style={{ marginTop: '60px' }}>
        <div className="feature-text">
          <div className="eyebrow">Solutions</div>
          <h2>Custom Models for <span>Manufacturing</span></h2>
          <ul className="feature-list" style={{ marginTop: '24px' }}>
            <li>Predictive maintenance models for critical assets</li>
            <li>Yield optimization and golden batch identification</li>
            <li>Computer vision for automated quality inspection</li>
            <li>LLMs for SOP querying and conversational interfaces</li>
            <li>Root cause analysis simulation engines</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AiMachineLearning;
