import { TextAlignCenter } from "lucide-react";
import React from "react";

const Capabilities = () => {
  return (
    <section className="py-16 relative bg-[#f8faff]" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-16 w-full">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4 w-full text-center">
            Core Capabilities
          </h2>
          <p className="text-slate-600 max-w-2xl text-lg text-center w-full">
            We blend creative design with engineering excellence to build
            scalable solutions.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="group relative p-8 rounded-2xl bg-white/80 border border-blue-100 hover:border-blue-300 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10 overflow-hidden hover:-translate-y-1 backdrop-blur-sm">
            <div className="relative z-10">
              <div className="h-14 w-14 rounded-xl bg-blue-50 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <span className="material-symbols-outlined text-3xl">
                  language
                </span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Web Development
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                High-performance, SEO-optimized web applications built with
                React, Next.js, and modern frameworks.
              </p>
            </div>
          </div>
          <div className="group relative p-8 rounded-2xl bg-white/80 border border-blue-100 hover:border-blue-300 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10 overflow-hidden hover:-translate-y-1 backdrop-blur-sm">
            <div className="relative z-10">
              <div className="h-14 w-14 rounded-xl bg-blue-50 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <span className="material-symbols-outlined text-3xl">
                  smartphone
                </span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                App Development
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Native and cross-platform mobile apps for iOS &amp; Android that
                deliver seamless user experiences.
              </p>
            </div>
          </div>
          <div className="group relative p-8 rounded-2xl bg-white/80 border border-blue-100 hover:border-blue-300 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10 overflow-hidden hover:-translate-y-1 backdrop-blur-sm">
            <div className="relative z-10">
              <div className="h-14 w-14 rounded-xl bg-blue-50 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <span className="material-symbols-outlined text-3xl">hub</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                CRM Solutions
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Custom CRM architectures that streamline sales pipelines and
                enhance customer retention.
              </p>
            </div>
          </div>
          <div className="group relative p-8 rounded-2xl bg-white/80 border border-blue-100 hover:border-blue-300 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10 overflow-hidden hover:-translate-y-1 backdrop-blur-sm">
            <div className="relative z-10">
              <div className="h-14 w-14 rounded-xl bg-blue-50 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <span className="material-symbols-outlined text-3xl">
                  rocket_launch
                </span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Digital Marketing
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Data-driven growth strategies, SEO, and PPC campaigns to
                maximize your digital ROI.
              </p>
            </div>
          </div>
          <div className="group relative p-8 rounded-2xl bg-white/80 border border-blue-100 hover:border-blue-300 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10 overflow-hidden hover:-translate-y-1 backdrop-blur-sm">
            <div className="relative z-10">
              <div className="h-14 w-14 rounded-xl bg-blue-50 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <span className="material-symbols-outlined text-3xl">
                  cloud
                </span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Cloud Infrastructure
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Scalable cloud architecture and automated deployment pipelines
                using AWS, GCP, and Azure.
              </p>
            </div>
          </div>
          <div className="group relative p-8 rounded-2xl bg-white/80 border border-blue-100 hover:border-blue-300 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10 overflow-hidden hover:-translate-y-1 backdrop-blur-sm">
            <div className="relative z-10">
              <div className="h-14 w-14 rounded-xl bg-blue-50 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <span className="material-symbols-outlined text-3xl">
                  psychology
                </span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                AI Integration
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Custom machine learning models and LLM integration to automate
                complex workflows.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Capabilities;
