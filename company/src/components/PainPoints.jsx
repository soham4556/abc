import React from 'react';

const PainPoints = () => {
  return (
    <section className="px-4 py-16 bg-white border-y border-slate-100" id="pain-points">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 mb-16 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center justify-center gap-2 px-3 py-1 rounded-full bg-red-50 border border-red-100 text-red-600 text-xs font-bold uppercase tracking-wider mb-2 w-fit mx-auto">
            Operational Optimization
          </div>
          <h2 className="text-slate-900 text-3xl md:text-5xl font-black leading-tight">
            Is your current tech stack <span className="text-primary">holding you back?</span>
          </h2>
          <p className="text-slate-600 text-lg">
            Legacy systems and bloated code create bottlenecks that kill growth. We identify and eliminate the friction points in your user experience.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="group p-8 rounded-2xl bg-white/80 border border-blue-100 hover:border-red-200 hover:bg-red-50/30 transition-all duration-300 hover:-translate-y-1 backdrop-blur-sm">
            <div className="w-14 h-14 rounded-xl bg-white shadow-sm flex items-center justify-center text-red-500 mb-6 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-3xl">speed</span>
            </div>
            <h3 className="text-slate-900 text-xl font-bold mb-3">Slow Performance</h3>
            <p className="text-slate-600 leading-relaxed text-sm">
              Every second of load time costs you 7% in conversions. Laggy interfaces destroy user trust and SEO rankings.
            </p>
          </div>
          <div className="group p-8 rounded-2xl bg-white/80 border border-blue-100 hover:border-orange-200 hover:bg-orange-50/30 transition-all duration-300 hover:-translate-y-1 backdrop-blur-sm">
            <div className="w-14 h-14 rounded-xl bg-white shadow-sm flex items-center justify-center text-orange-500 mb-6 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-3xl">sentiment_dissatisfied</span>
            </div>
            <h3 className="text-slate-900 text-xl font-bold mb-3">Poor UX &amp; Conversion</h3>
            <p className="text-slate-600 leading-relaxed text-sm">
              Confusing navigation and unresponsive layouts lead to high bounce rates and lost revenue opportunities.
            </p>
          </div>
          <div className="group p-8 rounded-2xl bg-white/80 border border-blue-100 hover:border-amber-200 hover:bg-amber-50/30 transition-all duration-300 hover:-translate-y-1 backdrop-blur-sm">
            <div className="w-14 h-14 rounded-xl bg-white shadow-sm flex items-center justify-center text-amber-500 mb-6 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-3xl">code_off</span>
            </div>
            <h3 className="text-slate-900 text-xl font-bold mb-3">Unmaintainable Code</h3>
            <p className="text-slate-600 leading-relaxed text-sm">
              Spaghetti code makes updates impossible and expensive. Tech debt accumulates until a rewrite is the only option.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PainPoints;
