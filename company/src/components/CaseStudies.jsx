import React from 'react';

const CaseStudies = () => {
  return (
    <section className="py-16 bg-[#f8faff] border-t border-blue-100" id="case-studies">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">Featured Work</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="group cursor-pointer">
            <div className="overflow-hidden rounded-2xl mb-5 relative shadow-md group-hover:shadow-xl transition-all">
              <img alt="Neural Architecture Mastery" className="w-full aspect-video object-cover transition-transform duration-500 group-hover:scale-105" src="https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&amp;fit=crop&amp;q=80&amp;w=800" />
              <div className="absolute top-3 left-3 bg-white/90 backdrop-blur text-primary text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm">
                DEEP LEARNING
              </div>
            </div>
            <h3 className="text-xl font-bold text-slate-900 group-hover:text-primary transition-colors">Neural Architecture Mastery</h3>
            <p className="text-slate-600 mt-2 line-clamp-2">Engineered a custom transformer-based model for enterprise logistics, achieving 99.4% accuracy in predictive maintenance with zero-latency inference.</p>
            <div className="mt-4 flex items-center text-primary font-bold">
              Read Technical Paper <span className="material-symbols-outlined text-sm ml-2 group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </div>
          </div>
          <div className="group cursor-pointer">
            <div className="overflow-hidden rounded-2xl mb-5 relative shadow-md group-hover:shadow-xl transition-all">
              <img alt="Cognitive Data Intelligence" className="w-full aspect-video object-cover transition-transform duration-500 group-hover:scale-105" src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&amp;fit=crop&amp;q=80&amp;w=800" />
              <div className="absolute top-3 left-3 bg-white/90 backdrop-blur text-primary text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm">
                PREDICTIVE AI
              </div>
            </div>
            <h3 className="text-xl font-bold text-slate-900 group-hover:text-primary transition-colors">Cognitive Data Intelligence</h3>
            <p className="text-slate-600 mt-2 line-clamp-2">Architected a real-time behavioral analysis platform processing 2.4 petabytes of data daily to preemptively identify market shifts before they occur.</p>
            <div className="mt-4 flex items-center text-primary font-bold">
              Analyze Results <span className="material-symbols-outlined text-sm ml-2 group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
