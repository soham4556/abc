import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-[#f8faff] border-t border-blue-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-12 mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Link to="/">
                <img src="/logo.png" alt="Payivva Technologies Pvt Ltd Logo" className="h-[180px] max-w-[300px] object-contain" />
              </Link>
            </div>
            <p className="text-slate-600 text-sm mb-6 leading-relaxed">
              Payivva Technologies Pvt Ltd collaborates on a common strategy to alleviate consumer problems. As a digital agency focused on results, our procedures are open and honest.
            </p>
          </div>
          <div>
            <h4 className="text-slate-900 font-bold mb-6">Services</h4>
            <ul className="space-y-3 text-sm text-slate-600">
              <li><Link className="hover:text-primary transition-colors" to="/services">Services</Link></li>
              <li><Link className="hover:text-primary transition-colors" to="/case-studies">Case Studies</Link></li>
              <li><a className="hover:text-primary transition-colors" href="/#process">Process</a></li>
              <li><Link className="hover:text-primary transition-colors" to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-slate-900 font-bold mb-6">Company</h4>
            <ul className="space-y-3 text-sm text-slate-600">
              <li><Link className="hover:text-primary transition-colors" to="/about">About Us</Link></li>
              <li><Link className="hover:text-primary transition-colors" to="/case-studies">Case Studies</Link></li>
              <li><a className="hover:text-primary transition-colors" href="/#testimonials">Testimonials</a></li>
              <li><Link className="hover:text-primary transition-colors" to="/contact">Get Started</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-slate-900 font-bold mb-6">Legal</h4>
            <ul className="space-y-3 text-sm text-slate-600">
              <li><Link className="hover:text-primary transition-colors" to="/privacy-policy">Privacy Policy</Link></li>
              <li><Link className="hover:text-primary transition-colors" to="/terms-of-service">Terms of Service</Link></li>
              <li><Link className="hover:text-primary transition-colors" to="/refund-and-cancellation">Refund and Cancellation</Link></li>
            </ul>
          </div>
          <div className="lg:col-span-2">
            <h4 className="text-slate-900 font-bold mb-6">Contact Us</h4>
            <div className="flex flex-col gap-4 text-sm text-slate-600">
              <div className="flex items-start gap-3 group">
                <div className="mt-0.5 w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-primary shrink-0 transition-colors group-hover:bg-primary group-hover:text-white">
                  <span className="material-symbols-outlined text-[18px]">location_on</span>
                </div>
                <p className="leading-relaxed">Payivva Technologies Pvt Ltd, Bungalow No. 50, Hissa No. 1, Ravi Vihar Society, Undri, Pune, Maharashtra – 411060</p>
              </div>
              <div className="flex items-center gap-3 group">
                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-primary shrink-0 transition-colors group-hover:bg-primary group-hover:text-white">
                  <span className="material-symbols-outlined text-[18px]">call</span>
                </div>
                <a href="tel:+919356917424" className="hover:text-primary transition-colors font-medium">+91 93569 17424</a>
              </div>
              <div className="flex items-center gap-3 group">
                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-primary shrink-0 transition-colors group-hover:bg-primary group-hover:text-white">
                  <span className="material-symbols-outlined text-[18px]">mail</span>
                </div>
                <a href="mailto:sales@payivva.com" className="hover:text-primary transition-colors font-medium">sales@payivva.com</a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-slate-200 pt-8 pb-6 flex flex-col items-center justify-center gap-5">
          <p className="text-slate-600 font-medium text-center max-w-2xl px-4">
            We blend creative design with engineering excellence to build scalable solutions.
          </p>
          <div className="flex gap-6 mt-2">
            <a className="text-slate-400 hover:text-[#0a66c2] transition-all transform hover:scale-110" href="https://www.linkedin.com/company/payivva-technologies/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"></path>
              </svg>
            </a>
            <a className="text-slate-400 hover:text-black transition-all transform hover:scale-110" href="https://x.com/PayivvaTech" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path>
              </svg>
            </a>
            <a className="text-slate-400 hover:text-[#e4405f] transition-all transform hover:scale-110" href="https://www.instagram.com/payivva/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"></path>
              </svg>
            </a>
            <a className="text-slate-400 hover:text-[#1877f2] transition-all transform hover:scale-110" href="https://www.facebook.com/payivvatechnologies/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"></path>
              </svg>
            </a>
            <a className="text-slate-400 hover:text-[#ff0000] transition-all transform hover:scale-110" href="https://www.youtube.com/channel/UCRIykycIvQiiNFMS5dqVYwQ" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"></path>
              </svg>
            </a>
          </div>
          <p className="text-slate-500 text-sm mt-3 text-center">© 2026 Payivva Technologies Pvt Ltd. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
