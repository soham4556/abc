import React from 'react';

const Partners = () => {
  const partners = [
    { name: 'Google', domain: 'google.com' },
    { name: 'Microsoft', domain: 'microsoft.com' },
    { name: 'Amazon', domain: 'amazon.com' },
    { name: 'Apple', domain: 'apple.com' },
    { name: 'Meta', domain: 'meta.com' },
    { name: 'Netflix', domain: 'netflix.com' },
    { name: 'Uber', domain: 'uber.com' },
    { name: 'Airbnb', domain: 'airbnb.com' },
    { name: 'Spotify', domain: 'spotify.com' },
    { name: 'Slack', domain: 'slack.com' },
    { name: 'Zoom', domain: 'zoom.us' },
    { name: 'Stripe', domain: 'stripe.com' },
  ];

  return (
    <section className="pt-8 pb-4 border-y border-slate-100 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4">
        <p className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em] mb-8">Trusted by 100+ Innovative Businesses</p>
        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10"></div>
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10"></div>
          <div className="flex overflow-hidden group pause-on-hover">
            <div className="flex gap-12 items-center whitespace-nowrap animate-marquee">
              {partners.map((partner, index) => (
                <div key={index} className="flex items-center justify-center w-44 h-24 opacity-60 hover:opacity-100 transition-all duration-500 transform hover:scale-110 grayscale hover:grayscale-0">
                  <img 
                    src={`https://logo.clearbit.com/${partner.domain}`} 
                    alt={`${partner.name} logo`} 
                    className="max-w-[120px] max-h-[60px] object-contain"
                    onError={(e) => {
                      e.target.src = `https://ui-avatars.com/api/?name=${partner.name}&background=f1f5f9&color=64748b&bold=true`;
                    }}
                  />
                </div>
              ))}
              {/* Duplicate for seamless looping */}
              {partners.map((partner, index) => (
                <div key={`dup-${index}`} className="flex items-center justify-center w-44 h-24 opacity-60 hover:opacity-100 transition-all duration-500 transform hover:scale-110 grayscale hover:grayscale-0">
                  <img 
                    src={`https://logo.clearbit.com/${partner.domain}`} 
                    alt={`${partner.name} logo`} 
                    className="max-w-[120px] max-h-[60px] object-contain"
                    onError={(e) => {
                      e.target.src = `https://ui-avatars.com/api/?name=${partner.name}&background=f1f5f9&color=64748b&bold=true`;
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partners;
