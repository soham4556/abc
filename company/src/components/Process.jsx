import React from 'react';

const Process = () => {
  return (
    <section className="py-16 relative overflow-hidden bg-white" id="process">
      <div className="absolute right-0 bottom-0 w-1/3 h-full bg-gradient-to-l from-blue-50 to-transparent pointer-events-none"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-16 text-center md:text-left">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">How We Work</h2>
          <p className="text-slate-600 text-lg">Our agile methodology ensures transparency and rapid delivery.</p>
        </div>
        <div className="relative">
          <div className="absolute left-[19px] md:left-1/2 top-0 bottom-0 w-0.5 bg-slate-200 -translate-x-1/2 md:translate-x-0 hidden md:block"></div>
          <div className="absolute left-[19px] top-0 bottom-0 w-0.5 bg-slate-200 md:hidden"></div>
          <div className="flex flex-col gap-12">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 group">
              <div className="md:w-1/2 md:text-right order-2 md:order-1 pr-0 md:pr-12">
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors">01. Discovery</h3>
                <p className="text-slate-600 text-sm">We analyze your business goals, target audience, and technical requirements to build a solid foundation.</p>
              </div>
              <div className="relative z-10 flex-shrink-0 order-1 md:order-2">
                <div className="h-10 w-10 rounded-full bg-white border-2 border-primary flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-sm text-primary">search</span>
                </div>
              </div>
              <div className="md:w-1/2 pl-0 md:pl-12 order-3 hidden md:block"></div>
            </div>
            
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 group">
              <div className="md:w-1/2 md:text-right order-2 md:order-1 pr-0 md:pr-12 hidden md:block"></div>
              <div className="relative z-10 flex-shrink-0 order-1 md:order-2">
                <div className="h-10 w-10 rounded-full bg-white border-2 border-slate-200 group-hover:border-primary flex items-center justify-center group-hover:shadow-lg transition-all">
                  <span className="material-symbols-outlined text-sm text-slate-500 group-hover:text-primary">strategy</span>
                </div>
              </div>
              <div className="md:w-1/2 pl-0 md:pl-12 order-2 md:order-3">
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors">02. Strategy</h3>
                <p className="text-slate-600 text-sm">Our architects design a scalable roadmap and select the best tech stack for your needs.</p>
              </div>
            </div>
            
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 group">
              <div className="md:w-1/2 md:text-right order-2 md:order-1 pr-0 md:pr-12">
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors">03. Development</h3>
                <p className="text-slate-600 text-sm">Agile sprints with regular check-ins ensure you're always part of the building process.</p>
              </div>
              <div className="relative z-10 flex-shrink-0 order-1 md:order-2">
                <div className="h-10 w-10 rounded-full bg-white border-2 border-slate-200 group-hover:border-primary flex items-center justify-center group-hover:shadow-lg transition-all">
                  <span className="material-symbols-outlined text-sm text-slate-500 group-hover:text-primary">code</span>
                </div>
              </div>
              <div className="md:w-1/2 pl-0 md:pl-12 order-3 hidden md:block"></div>
            </div>
            
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 group">
              <div className="md:w-1/2 md:text-right order-2 md:order-1 pr-0 md:pr-12 hidden md:block"></div>
              <div className="relative z-10 flex-shrink-0 order-1 md:order-2">
                <div className="h-10 w-10 rounded-full bg-white border-2 border-slate-200 group-hover:border-primary flex items-center justify-center group-hover:shadow-lg transition-all">
                  <span className="material-symbols-outlined text-sm text-slate-500 group-hover:text-primary">rocket_launch</span>
                </div>
              </div>
              <div className="md:w-1/2 pl-0 md:pl-12 order-2 md:order-3">
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors">04. Launch</h3>
                <p className="text-slate-600 text-sm">Rigorous QA testing followed by a smooth deployment to production environments.</p>
              </div>
            </div>
            
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 group">
              <div className="md:w-1/2 md:text-right order-2 md:order-1 pr-0 md:pr-12">
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors">05. Scale</h3>
                <p className="text-slate-600 text-sm">Ongoing maintenance, optimization, and feature updates to grow with your user base.</p>
              </div>
              <div className="relative z-10 flex-shrink-0 order-1 md:order-2">
                <div className="h-10 w-10 rounded-full bg-white border-2 border-slate-200 group-hover:border-primary flex items-center justify-center group-hover:shadow-lg transition-all">
                  <span className="material-symbols-outlined text-sm text-slate-500 group-hover:text-primary">trending_up</span>
                </div>
              </div>
              <div className="md:w-1/2 pl-0 md:pl-12 order-3 hidden md:block"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
