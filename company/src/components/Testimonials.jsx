import React from 'react';

const Testimonials = () => {
  return (
    <section className="py-16 bg-[#f8faff] border-t border-blue-100" id="testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-16 text-center">What Leaders Say</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="p-8 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex gap-1 mb-4 text-yellow-400">
              <span className="material-symbols-outlined text-sm fill-current">star</span>
              <span className="material-symbols-outlined text-sm fill-current">star</span>
              <span className="material-symbols-outlined text-sm fill-current">star</span>
              <span className="material-symbols-outlined text-sm fill-current">star</span>
              <span className="material-symbols-outlined text-sm fill-current">star</span>
            </div>
            <p className="text-slate-600 italic mb-6">"Payivva Technologies transformed our legacy systems into a state-of-the-art cloud infrastructure. Their team is truly world-class."</p>
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-slate-200 bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBUhAFOMnfagC4-cYnUuPbJKxxbX7EvaMgxtQIIGUNJJdUlGYu4fuKRFrM9xd1Z3UKjlkSB8VuAOTtYOTW73qz5ZGtfKqGXFt3uoLVo8p77rNAT66pVMYyxAQqWb6p7ZSMF91QfZgD-qRojdjTsk0B4DeydsOEBfSYHvAS1WTlXoYUnIPupUUZGl0Q__kkQcJ0EXMt5hnP5Wfk-ZMnzdEH3rgRh4J7FHc-qDPJrL6IlQwn8LwMKVTrCcpxNpFNUDZC-SqTrNL0JFTE')" }}></div>
              <div>
                <p className="text-slate-900 font-bold">Sarah Jenkins</p>
                <p className="text-xs text-slate-500">CTO, FinTech Global</p>
              </div>
            </div>
          </div>
          
          <div className="p-8 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex gap-1 mb-4 text-yellow-400">
              <span className="material-symbols-outlined text-sm fill-current">star</span>
              <span className="material-symbols-outlined text-sm fill-current">star</span>
              <span className="material-symbols-outlined text-sm fill-current">star</span>
              <span className="material-symbols-outlined text-sm fill-current">star</span>
              <span className="material-symbols-outlined text-sm fill-current">star</span>
            </div>
            <p className="text-slate-600 italic mb-6">"The AI integration they delivered has automated 60% of our customer service inquiries. Highly recommended partner."</p>
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-slate-200 bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA0KZmo4ilqiYF83pU-Z2W9ApYLesULW2B24VJ4xJc-dA4eA7rN-tuNSXawntw976SL8aynnBZvhOu05zGDpZnf9PNEhAYzZValQVSdsd73g2i5mqzwXHM_Fl_XzJjUrY_YQl52nsQSzUamFTwL2_tk8FF_HbUmC0h8bjlUpv2bPPRgdDQgidXSEzbrA3VSknVeXZclgNffCjxBufxDYRxDWwrMjzyz6Cm0W9kumH5FcDixyDKb6kIOhmWtTtRBlIDE7rTA7AMoD2I')" }}></div>
              <div>
                <p className="text-slate-900 font-bold">David Chen</p>
                <p className="text-xs text-slate-500">CEO, Nexus Health</p>
              </div>
            </div>
          </div>
          
          <div className="p-8 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex gap-1 mb-4 text-yellow-400">
              <span className="material-symbols-outlined text-sm fill-current">star</span>
              <span className="material-symbols-outlined text-sm fill-current">star</span>
              <span className="material-symbols-outlined text-sm fill-current">star</span>
              <span className="material-symbols-outlined text-sm fill-current">star</span>
              <span className="material-symbols-outlined text-sm fill-current">star</span>
            </div>
            <p className="text-slate-600 italic mb-6">"Professional, agile, and incredibly talented. They understood our vision from day one and executed flawlessly."</p>
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-slate-200 bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAR0iwotQuYkh4AqG2fylUMHP5wjyOpGPDIWbfDKm863t9Ly9Lr-zPtPjqwCQpqRqViIOdJq60xZg291X-B94pAphNlN6Bec6Sf2c7BQiOBb_w-Xyy_E6UvbWkNG87i--QMolTBB2BT9h0t-lPgF6nrqzoFLFQBvAGhbZFFtYKGKIos7oA8oSz4UOvaIyksLmfqap43WD9wDvxpM8HXsXYhEe5DUZ_6QbPYcwGM_fp-jihUGOUSb3M2vvfPFZ2beK0iucpzCp6aa7k')" }}></div>
              <div>
                <p className="text-slate-900 font-bold">Elena Rodriguez</p>
                <p className="text-xs text-slate-500">VP Marketing, RetailCo</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
