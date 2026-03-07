import React from 'react';
import '../components/contact.css'; // Reusing some CSS variables from contact if needed, but primarily relying on index.css

const AboutUs = () => {
  return (
    <div style={{ paddingBottom: '80px' }}>
      {/* Hero Section */}
      <div className="hero" style={{ minHeight: '50vh', padding: '120px 20px 60px', textAlign: 'center' }}>
        <div className="hero-badge"><div className="dot"></div>OUR STORY</div>
        <h1 className="hero-title">Empowering the <span>future</span> of manufacturing.</h1>
        <p className="hero-sub" style={{ maxWidth: '800px', margin: '0 auto' }}>
          We are Payivva IT Services Pvt Ltd. Our goal is to digitize and govern the complete manufacturing lifecycle,
          delivering compliance, traceability, and operational intelligence.
        </p>
      </div>

      {/* Vision & Mission Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col gap-10">
        
        {/* Our Vision */}
        <div className="feature-section" style={{ display: 'flex', gap: '40px', alignItems: 'center', background: 'var(--card-bg)', padding: '50px', borderRadius: '24px', border: '1px solid var(--border)' }}>
          <div style={{ flex: '1' }}>
            <h2 className="section-title" style={{ fontSize: '32px', textAlign: 'left', marginBottom: '20px' }}>Our Vision</h2>
            <p style={{ color: 'var(--gray)', fontSize: '18px', lineHeight: '1.6' }}>
              To be the global leader in providing AI-driven, end-to-end digital transformation platforms that make manufacturing
              processes entirely paperless, incredibly efficient, and seamlessly compliant. We look towards a future where data works
              for you, detecting anomalies before they happen.
            </p>
          </div>
          <div style={{ flex: '1', display: 'flex', justifyContent: 'center' }}>
            <div style={{ width: '120px', height: '120px', background: 'rgba(0, 240, 255, 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '64px', boxShadow: '0 0 40px rgba(0, 240, 255, 0.2)' }}>
              🔭
            </div>
          </div>
        </div>

        {/* Our Mission */}
        <div className="feature-section" style={{ display: 'flex', gap: '40px', alignItems: 'center', background: 'var(--card-bg)', padding: '50px', borderRadius: '24px', border: '1px solid var(--border)', flexDirection: 'row-reverse' }}>
          <div style={{ flex: '1' }}>
            <h2 className="section-title" style={{ fontSize: '32px', textAlign: 'left', marginBottom: '20px' }}>Our Mission</h2>
            <p style={{ color: 'var(--gray)', fontSize: '18px', lineHeight: '1.6' }}>
              We dedicate ourselves to developing secure, robust, and intuitive software solutions that solve complex industrial challenges.
              By bridging the gap between legacy systems and modern AI architectures, we ensure our clients stay inspection-ready
              and operationally excellent 24/7.
            </p>
          </div>
          <div style={{ flex: '1', display: 'flex', justifyContent: 'center' }}>
            <div style={{ width: '120px', height: '120px', background: 'rgba(255, 64, 129, 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '64px', boxShadow: '0 0 40px rgba(255, 64, 129, 0.2)' }}>
              🚀
            </div>
          </div>
        </div>

      </div>

      {/* Core Values */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center" style={{ marginTop: '60px' }}>
        <h2 className="section-title">Our Core Values</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginTop: '40px' }}>
          
          <div style={{ background: 'var(--white)', border: '1px solid var(--card-border)', padding: '30px', borderRadius: '16px', boxShadow: '0 4px 14px rgba(0,0,0,0.03)' }}>
            <div style={{ fontSize: '40px', marginBottom: '16px' }}>🛡️</div>
            <h3 style={{ color: 'white', marginBottom: '10px' }}>Integrity</h3>
            <p style={{ color: 'var(--gray)', fontSize: '15px' }}>We hold ourselves to the highest standards of data security and regulatory compliance.</p>
          </div>

          <div style={{ background: 'var(--white)', border: '1px solid var(--card-border)', padding: '30px', borderRadius: '16px', boxShadow: '0 4px 14px rgba(0,0,0,0.03)' }}>
            <div style={{ fontSize: '40px', marginBottom: '16px' }}>⚡</div>
            <h3 style={{ color: 'white', marginBottom: '10px' }}>Innovation</h3>
            <p style={{ color: 'var(--gray)', fontSize: '15px' }}>Constantly pushing the boundaries of what is possible with AI and automation.</p>
          </div>

          <div style={{ background: 'var(--white)', border: '1px solid var(--card-border)', padding: '30px', borderRadius: '16px', boxShadow: '0 4px 14px rgba(0,0,0,0.03)' }}>
            <div style={{ fontSize: '40px', marginBottom: '16px' }}>🤝</div>
            <h3 style={{ color: 'white', marginBottom: '10px' }}>Partnership</h3>
            <p style={{ color: 'var(--gray)', fontSize: '15px' }}>Our clients' success is our success. We build for the long-term.</p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AboutUs;
