import React from 'react';

const AIChatCard = () => {
  return (
    <div className="ai-card">
      <div className="ai-card-header">
        <div className="ai-avatar">🤖</div>
        <div>
          <h4>NexA AI</h4>
          <span>● Monitoring 320 sensors across 3 plants</span>
        </div>
      </div>
      <div className="ai-messages">
        <div className="ai-msg">
          <div className="ai-avatar" style={{width: '28px', height: '28px', fontSize: '12px', flexShrink: 0}}>🤖</div>
          <div className="ai-msg-bubble">
            <div className="alert-tag">⚠ Alert</div><br/>
            <strong>Deviation on Line-2 Reactor</strong> — temperature exceeded ±2°C threshold for batch <strong>BT-4824</strong>. Initiating CAPA workflow.
          </div>
        </div>
        <div className="ai-msg">
          <div className="ai-avatar" style={{width: '28px', height: '28px', fontSize: '12px', flexShrink: 0}}>🤖</div>
          <div className="ai-msg-bubble">
            <strong>Root Cause Identified:</strong> Calibration drift on thermocouple TC-07. Last calibrated 48 days ago — exceeds 30-day PM schedule. Auto-linked to <strong>DEV-1192</strong>.
          </div>
        </div>
        <div className="ai-msg">
          <div className="ai-avatar" style={{width: '28px', height: '28px', fontSize: '12px', flexShrink: 0}}>🤖</div>
          <div className="ai-msg-bubble">
            <div className="success-tag">✓ CAPA Created</div><br/>
            <strong>CAPA #C-4821</strong> assigned to QA Lead. Corrective: recalibration of TC-07. Preventive: PM schedule tightened to 21-day cycle.
          </div>
        </div>
        <div className="ai-msg">
          <div className="ai-avatar" style={{width: '28px', height: '28px', fontSize: '12px', flexShrink: 0}}>🤖</div>
          <div className="ai-msg-bubble">
            <div className="success-tag">✓ Audit Trail Logged</div><br/>
            Full audit trail recorded with e-signatures. <strong>21 CFR Part 11 compliant.</strong> No manual intervention needed.
          </div>
        </div>
      </div>
      <div className="mini-stats">
        <div className="mini-stat"><div className="val">20+</div><div className="lbl">Plants Live</div></div>
        <div className="mini-stat"><div className="val">320</div><div className="lbl">Sensors</div></div>
        <div className="mini-stat"><div className="val">96%</div><div className="lbl">Compliance</div></div>
      </div>
    </div>
  );
};

export default AIChatCard;
