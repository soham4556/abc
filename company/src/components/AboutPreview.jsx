import React from 'react';

const AboutPreview = () => {
  return (
    <section className="py-16 bg-white" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-50 rounded-full blur-3xl -z-10"></div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-primary text-xs font-bold uppercase tracking-wider mb-6">
              Who We Are
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 leading-tight">
              Empowering Businesses Through <span className="text-primary">Innovation</span>
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Payivva Technologies Pvt Ltd is a premium AI-powered digital transformation agency. We build agile services and future-ready ecosystems for forward-thinking enterprises.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-primary mb-4 shadow-sm border border-blue-100">
                  <span className="material-symbols-outlined">target</span>
                </div>
                <h3 className="text-slate-900 font-bold mb-2">Our Purpose</h3>
                <p className="text-slate-600 text-sm leading-relaxed">Driving the future of digital ecosystems through agile AI solutions and strategic foresight.</p>
              </div>
              <div>
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-primary mb-4 shadow-sm border border-blue-100">
                  <span className="material-symbols-outlined">rocket</span>
                </div>
                <h3 className="text-slate-900 font-bold mb-2">Our Mission</h3>
                <p className="text-slate-600 text-sm leading-relaxed">Transforming businesses with data-driven strategies and innovative engineering models.</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -top-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 hidden md:flex items-center gap-3 z-10 transition-transform hover:scale-105 duration-300 cursor-default">
              <img src="https://flagcdn.com/w160/in.png" alt="India Flag" className="w-10 h-auto rounded shadow-sm" />
              <div className="text-left">
                <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider leading-none mb-1">Proudly</p>
                <p className="text-primary font-black text-base leading-none uppercase tracking-tight">Made In India</p>
              </div>
            </div>
            <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <img src="/Weare.png" alt="Our Indian Tech Team" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 hidden md:block text-center transition-transform hover:scale-105 duration-300 cursor-default">
              <p className="text-primary text-3xl font-black mb-1">7+</p>
              <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Years of Excellence</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;
