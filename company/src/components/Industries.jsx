import React from 'react';
import { Link } from 'react-router-dom';

const Industries = () => {
  return (
    <section className="py-16 bg-white" id="industries">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">Industries We Serve</h2>
            <p className="text-slate-600 max-w-xl text-lg">Deep domain expertise across key sectors powering the digital economy.</p>
          </div>
          <Link className="text-primary hover:text-primary-hover font-bold flex items-center gap-2 transition-colors" to="/industries">
            View All Industries <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer shadow-lg">
            <img alt="Fintech industry concept" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB-jaPrLJ9_8NjmCz9rSgRX9D_HYHQAi4AWu9mAhglUsgpFTwwzdTbZUWeKKGNiVGc6DT1EyVMpSzQVsuPB7L7-lPf5DcmfH0YvV7SKtyOiiMGdbeMFVlyeZms2K10CY-1yZPct-RbS1v0Jig45xffpxS3GKJiFVtV-ADwXQSB99mMZLtZUXMhvsVhaOmZxRdjc1OsaPa6ErNazJNn48M_VJ4R-dPiSStOUnH_VOUoWPtO9iGCg_hEh5bzIOdPMP52rtektOgxEw1g" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/30 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-6 w-full">
              <span className="material-symbols-outlined text-white text-3xl mb-2">payments</span>
              <h3 className="text-xl font-bold text-white">Fintech</h3>
              <p className="text-slate-200 text-sm mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                Secure banking infrastructure &amp; blockchain solutions.
              </p>
            </div>
          </div>
          <div className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer shadow-lg">
            <img alt="Healthcare industry concept" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDPDSQxmTXfuzf-x-bAdu57gY8fStd7jTWz6DpFbREWhFTHtSuBH1Kht9smFSvmoOyHGgXZTa8rECcWKDmzwbB8tCbDVtAvqINg4O73BKPEaQTCmErpvT_jj4cj8nrt8ssxIiRDhqHcK3T9E5BYOjtfxv2ldAvGIY5jt7uGJPtxCUS_oxX0izNH1kaSILRm2Un_xmyeDIeGSaIdgzGr_58AJlWLjkP-iL3nb5JX-OeViJFEhUXxnerpWxXXMCnSmROolG83DTwIbNc" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/30 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-6 w-full">
              <span className="material-symbols-outlined text-white text-3xl mb-2">health_and_safety</span>
              <h3 className="text-xl font-bold text-white">Healthcare</h3>
              <p className="text-slate-200 text-sm mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                HIPAA-compliant telemedicine &amp; patient data systems.
              </p>
            </div>
          </div>
          <div className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer shadow-lg">
            <img alt="Logistics industry concept" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA6unEjF9hpqQEhwHxViACd1cGNkHQOn2_2h232vjHA9fyE60dB6rAxNfibcqUTfr0HUQ39vwbfLyHqyDKdu_YXMJbRWRUWL-XcZ6R9KUHnHby6RXr5_jZjulpNdY_-arLvobbDcm4NoFVHElq1yDcLJQolnN-28fWyCeLOee0YJ3UILhC9P9OQNeIOaPbo3GMXPI19Ctj5ACP_kYbwfiONMdtSjYNLdyyczCmAa_s7U7fSRUZWOS0XB6lMDtsUhKMS_jXbAVB6XiM" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/30 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-6 w-full">
              <span className="material-symbols-outlined text-white text-3xl mb-2">local_shipping</span>
              <h3 className="text-xl font-bold text-white">Logistics</h3>
              <p className="text-slate-200 text-sm mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                AI-driven supply chain optimization &amp; tracking.
              </p>
            </div>
          </div>
          <div className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer shadow-lg">
            <img alt="Retail industry concept" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBl6QEWpAy_ZMfDyod8cpTHPxKdzDaSm37oBt94DTDpO44km3XmcSqw10oK7BrnLvzSNlgYWvcLee4dKwIVYt0C0K-9TjN4bWV8eEUvsRahNE_CSrRlIZin5oET1WT3ql6h_S_RrKO2hj7EFZcAqzKsqGwsABiPQRsiYXWBj2thx3KZ6BqoHPpfPym1g6ZbYKTpXxhGqqdjvGroelJ2nc7paOhpdCbEncfYBbOHB1leOQ3B4wxIC4QJAYDQuKSvxEWvShkc8FsF4Ng" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/30 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-6 w-full">
              <span className="material-symbols-outlined text-white text-3xl mb-2">storefront</span>
              <h3 className="text-xl font-bold text-white">Retail</h3>
              <p className="text-slate-200 text-sm mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                Omnichannel e-commerce &amp; personalized shopping.
              </p>
            </div>
          </div>
          <div className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer shadow-lg">
            <img alt="Data Center infrastructure concept" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&amp;w=2070&amp;auto=format&amp;fit=crop" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/30 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-6 w-full">
              <span className="material-symbols-outlined text-white text-3xl mb-2">dns</span>
              <h3 className="text-xl font-bold text-white">Data Center</h3>
              <p className="text-slate-200 text-sm mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                Dedicated infrastructure management &amp; enterprise cloud solutions.
              </p>
            </div>
          </div>
          <div className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer shadow-lg">
            <img alt="Manufacturing industry concept" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&amp;w=2070&amp;auto=format&amp;fit=crop" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/30 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-6 w-full">
              <span className="material-symbols-outlined text-white text-3xl mb-2">precision_manufacturing</span>
              <h3 className="text-xl font-bold text-white">Manufacturing</h3>
              <p className="text-slate-200 text-sm mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                Industry 4.0 smart factory solutions &amp; automation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Industries;
