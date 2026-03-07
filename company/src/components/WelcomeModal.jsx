import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const WelcomeModal = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const hasSeenModal = sessionStorage.getItem('hasSeenWelcomeModal');
    if (!hasSeenModal) {
      const timer = setTimeout(() => {
        setIsOpen(true);
        sessionStorage.setItem('hasSeenWelcomeModal', 'true');
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, []);

  const closeModal = () => setIsOpen(false);

  return (
    <div className={`modal-overlay ${isOpen ? 'open' : ''}`} onClick={closeModal}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={closeModal} aria-label="Close modal">×</button>
        <div className="modal-header">
          <h2>Welcome to Payivva Technologies</h2>
          <p>Looking to transform your business with AI? Let's talk about how Payivva Technologies can help.</p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '20px' }}>
          <Link
            to="/contact"
            onClick={closeModal}
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
              padding: '14px 24px', borderRadius: '12px', fontWeight: '700', fontSize: '15px',
              background: 'linear-gradient(135deg, #2563eb, #4f46e5)', color: 'white',
              textDecoration: 'none', transition: 'all 0.2s',
            }}
          >
            Get a Free Proposal →
          </Link>
          <button
            onClick={closeModal}
            style={{
              padding: '12px 24px', borderRadius: '12px', fontWeight: '600', fontSize: '14px',
              background: 'transparent', color: 'var(--gray, #94a3b8)',
              border: '1px solid rgba(255,255,255,0.1)', cursor: 'pointer',
            }}
          >
            Maybe Later
          </button>
        </div>
      </div>
    </div>
  );
};

export default WelcomeModal;
