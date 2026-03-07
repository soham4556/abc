import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative min-h-screen pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-white">
      {/* Dynamic Background Gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-600/10 blur-[120px] pointer-events-none mix-blend-multiply"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-600/10 blur-[120px] pointer-events-none mix-blend-multiply"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <div className="text-center lg:text-left relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm mb-8 transition-all hover:shadow-md cursor-pointer hover:border-blue-200">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-600"></span>
              </span>
              <span className="text-xs font-bold uppercase tracking-widest text-slate-700">Next-Gen AI Agency</span>
            </div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-[4.5rem] xl:text-[5.5rem] font-black tracking-tight leading-[1.1] mb-8 text-slate-900">
              Build the <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-800 bg-[length:200%_auto] animate-[gradient_8s_ease_infinite]">Future</span> of <br className="hidden md:block" />
              your Business
            </h1>
            
            <p className="text-lg sm:text-xl text-slate-600 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
              Accelerate your business growth with enterprise-grade software solutions driven by neural networks and predictive analytics.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start items-center">
              <Link className="group relative w-full sm:w-auto flex justify-center" to="/contact">
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-300"></div>
                <div className="relative flex items-center justify-center gap-3 bg-slate-900 hover:bg-slate-800 text-white px-8 py-4 rounded-xl text-[16px] font-bold transition-all w-full sm:w-auto">
                  <span>Get Proposal</span>
                  <span className="material-symbols-outlined text-[20px] group-hover:translate-x-1 transition-transform">east</span>
                </div>
              </Link>
              <button className="group flex items-center justify-center gap-3 bg-white border-2 border-slate-200 text-slate-700 px-8 py-4 rounded-xl text-[16px] font-bold transition-all hover:border-blue-200 hover:bg-blue-50/50 hover:text-blue-700 w-full sm:w-auto shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
                <div className="w-8 h-8 rounded-full bg-slate-100 group-hover:bg-blue-100 flex items-center justify-center transition-colors">
                  <span className="material-symbols-outlined text-[18px]">play_arrow</span>
                </div>
                <span>View Portfolio</span>
              </button>
            </div>
          </div>
          
          {/* Aesthetic Dashboard Mockup */}
          <div className="relative w-full h-[500px] lg:h-[600px] mt-10 lg:mt-0 perspective-1000 hidden lg:block">
            {/* Base Glass Card */}
            <div className="absolute inset-0 bg-white/40 backdrop-blur-3xl rounded-3xl border border-white/60 shadow-[0_20px_60px_-15px_rgba(30,58,138,0.15)] overflow-hidden transform rotate-y-[-10deg] rotate-x-[5deg] translate-z-10 hover:rotate-y-[0deg] hover:rotate-x-[0deg] transition-transform duration-700 ease-out">
              
              {/* Header */}
              <div className="h-14 border-b border-slate-200/50 flex items-center px-6 gap-2 bg-white/50">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
              </div>

              {/* Mockup Content */}
              <div className="p-8 grid gap-6">
                {/* Stats Row */}
                <div className="grid grid-cols-3 gap-6">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="bg-white/80 rounded-2xl p-5 border border-slate-200/50 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md" style={{ animationDelay: `${i * 0.2}s` }}>
                      <div className="w-10 h-10 rounded-xl bg-blue-100/80 mb-4 flex items-center justify-center text-blue-600">
                        <span className="material-symbols-outlined text-[20px]">{i === 1 ? 'analytics' : i === 2 ? 'groups' : 'bolt'}</span>
                      </div>
                      <div className="w-16 h-2.5 bg-slate-200 rounded-full mb-3"></div>
                      <div className="w-24 h-5 bg-slate-800 rounded-full"></div>
                    </div>
                  ))}
                </div>

                {/* Main Graph Area */}
                <div className="bg-white/90 rounded-2xl p-6 border border-slate-200/50 shadow-sm h-56 relative overflow-hidden group">
                  <div className="flex justify-between items-center mb-6">
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm">Revenue Growth</h4>
                      <p className="text-xs text-slate-500 font-medium">Monthly performance</p>
                    </div>
                    <div className="px-3 py-1 bg-green-100 text-green-700 font-bold text-xs rounded-full">+24.8%</div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-blue-50/80 to-transparent"></div>
                  {/* Decorative curved SVG line simulating a graph */}
                  <svg className="absolute inset-x-0 bottom-0 w-full h-[120px] transform group-hover:scale-y-110 transition-transform origin-bottom duration-500" preserveAspectRatio="none" viewBox="0 0 100 100">
                    <path d="M0 100 Q 20 60, 40 80 T 80 30 T 100 0" fill="none" stroke="url(#blue-gradient)" strokeWidth="3" className="drop-shadow-lg" />
                    <defs>
                      <linearGradient id="blue-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#3b82f6" />
                        <stop offset="100%" stopColor="#4f46e5" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
              </div>
            </div>

            {/* Floating Element 1 - Real-time Analysis */}
            <div className="absolute top-10 -right-8 bg-white p-5 rounded-2xl shadow-[0_20px_40px_-10px_rgba(0,0,0,0.1)] border border-slate-100 animate-[float_5s_ease-in-out_infinite] z-20">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <svg className="w-12 h-12 transform -rotate-90">
                    <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="4" fill="transparent" className="text-slate-100" />
                    <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="4" fill="transparent" strokeDasharray="125" strokeDashoffset="30" strokeLinecap="round" className="text-blue-600" />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-xs font-black text-slate-800">92%</span>
                  </div>
                </div>
                <div>
                  <p className="text-[13px] font-bold text-slate-800">AI Accuracy</p>
                  <p className="text-[11px] text-slate-500 font-medium">+4.2% from last wk</p>
                </div>
              </div>
            </div>

            {/* Floating Element 2 - Growth Indicator */}
            <div className="absolute bottom-16 -left-12 bg-white p-5 rounded-2xl shadow-[0_20px_40px_-10px_rgba(0,0,0,0.1)] border border-slate-100 animate-[float_7s_ease-in-out_infinite_reverse] z-20">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 shadow-inner">
                  <span className="material-symbols-outlined">rocket_launch</span>
                </div>
                <div>
                  <p className="text-[11px] text-slate-500 font-bold uppercase tracking-wider mb-1">Total ROI</p>
                  <p className="text-2xl font-black text-slate-900">+142%</p>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Hero;
