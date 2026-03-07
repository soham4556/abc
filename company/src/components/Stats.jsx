import React from 'react';

const Stats = () => {
  return (
    <section className="py-12 bg-gradient-to-r from-blue-50/50 via-white to-blue-50/50 border-y border-blue-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-blue-200/50">
          <div className="p-4 relative group cursor-pointer">
            <span className="absolute inset-0 flex items-center justify-center text-8xl font-black text-slate-900/[0.05] select-none pointer-events-none group-hover:text-primary/[0.1] group-hover:-translate-y-6 transition-all duration-700 ease-out">
              01
            </span>
            <p className="text-5xl font-black text-slate-900 mb-2 relative z-10">
              500<span className="text-primary">+</span>
            </p>
            <p className="text-slate-600 text-sm uppercase tracking-wider font-semibold relative z-10">
              Projects Delivered
            </p>
          </div>
          <div className="p-4 relative group cursor-pointer">
            <span className="absolute inset-0 flex items-center justify-center text-8xl font-black text-slate-900/[0.05] select-none pointer-events-none group-hover:text-primary/[0.1] group-hover:-translate-y-6 transition-all duration-700 ease-out">
              02
            </span>
            <p className="text-5xl font-black text-slate-900 mb-2 relative z-10">
              98<span className="text-primary">%</span>
            </p>
            <p className="text-slate-600 text-sm uppercase tracking-wider font-semibold relative z-10">
              Client Retention
            </p>
          </div>
          <div className="p-4 relative group cursor-pointer">
            <span className="absolute inset-0 flex items-center justify-center text-8xl font-black text-slate-900/[0.05] select-none pointer-events-none group-hover:text-primary/[0.1] group-hover:-translate-y-6 transition-all duration-700 ease-out">
              03
            </span>
            <p className="text-5xl font-black text-slate-900 mb-2 relative z-10">
              7<span className="text-primary">+</span>
            </p>
            <p className="text-slate-600 text-sm uppercase tracking-wider font-semibold relative z-10">
              Years Experience
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;
