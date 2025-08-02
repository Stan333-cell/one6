import React from 'react';
import { ArrowRight, Phone } from 'lucide-react';

const CTASection = () => {
  return (
    <section className="py-24 gradient-dark-luxury relative overflow-hidden">
      {/* Golden Orbs Background */}
      <div className="absolute inset-0 opacity-15">
        {/* Large Golden Orbs */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-yellow-400/40 to-yellow-600/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-gradient-to-br from-yellow-500/35 to-yellow-400/18 rounded-full blur-lg" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-32 left-1/4 w-40 h-40 bg-gradient-to-br from-yellow-300/25 to-yellow-500/12 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-20 right-10 w-28 h-28 bg-gradient-to-br from-yellow-400/30 to-yellow-600/15 rounded-full blur-xl animate-pulse" style={{ animationDelay: '3s' }}></div>
        
        {/* Medium Golden Orbs */}
        <div className="absolute top-1/3 left-1/3 w-16 h-16 bg-gradient-to-br from-yellow-400/45 to-yellow-500/25 rounded-full blur-md animate-pulse" style={{ animationDelay: '0.5s' }}></div>
        <div className="absolute top-2/3 right-1/3 w-20 h-20 bg-gradient-to-br from-yellow-300/40 to-yellow-400/22 rounded-full blur-lg animate-pulse" style={{ animationDelay: '1.5s' }}></div>
        <div className="absolute bottom-1/3 left-2/3 w-12 h-12 bg-gradient-to-br from-yellow-500/50 to-yellow-600/28 rounded-full blur-sm animate-pulse" style={{ animationDelay: '2.5s' }}></div>
        
        {/* Small Golden Orbs */}
        <div className="absolute top-16 right-1/4 w-8 h-8 bg-gradient-to-br from-yellow-400/60 to-yellow-500/35 rounded-full blur-sm animate-pulse" style={{ animationDelay: '0.8s' }}></div>
        <div className="absolute bottom-16 left-1/2 w-6 h-6 bg-gradient-to-br from-yellow-300/55 to-yellow-400/32 rounded-full blur-sm animate-pulse" style={{ animationDelay: '1.8s' }}></div>
        <div className="absolute top-1/2 left-16 w-10 h-10 bg-gradient-to-br from-yellow-500/45 to-yellow-600/25 rounded-full blur-md animate-pulse" style={{ animationDelay: '2.8s' }}></div>
        <div className="absolute top-3/4 right-1/2 w-14 h-14 bg-gradient-to-br from-yellow-400/38 to-yellow-500/20 rounded-full blur-lg animate-pulse" style={{ animationDelay: '3.5s' }}></div>
      </div>

      <div className="max-w-4xl mx-auto px-8 lg:px-12 text-center relative z-10">
        <div className="animate-gentle-fade">
          <h2 className="font-display text-3xl md:text-4xl font-medium text-white mb-6 leading-tight">
            Ready to Create Your
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-500 mt-2">
              Perfect Event?
            </span>
          </h2>
          
          <div className="w-24 h-px bg-yellow-400 mx-auto mb-8"></div>
          
          <p className="text-lg text-gray-300 mb-12 font-light max-w-2xl mx-auto leading-relaxed">
            Let our expert team transform your vision into an extraordinary experience. 
            Schedule a private consultation and discover why Imperial ONE is Bucharest's 
            premier event destination.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button className="group gradient-gold-subtle text-black px-10 py-4 font-medium tracking-wide text-sm uppercase transition-all duration-500 btn-luxury shadow-luxury hover:shadow-luxury-hover flex items-center gap-3">
              Schedule Consultation
              <ArrowRight className="group-hover:translate-x-1 transition-transform duration-500" size={16} />
            </button>
            
            <button className="group bg-transparent border border-white/30 text-white px-10 py-4 font-medium tracking-wide text-sm uppercase hover:bg-white/5 hover:border-white/50 transition-all duration-500 btn-luxury flex items-center gap-3">
              <Phone size={16} />
              Call Now
            </button>
          </div>

          {/* Subtle stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 pt-16 border-t border-white/10">
            <div className="text-center">
              <div className="font-display text-3xl font-medium text-yellow-400 mb-2">500+</div>
              <div className="text-gray-400 text-sm font-light tracking-wide uppercase">Events Hosted</div>
            </div>
            <div className="text-center">
              <div className="font-display text-3xl font-medium text-yellow-400 mb-2">98%</div>
              <div className="text-gray-400 text-sm font-light tracking-wide uppercase">Client Satisfaction</div>
            </div>
            <div className="text-center">
              <div className="font-display text-3xl font-medium text-yellow-400 mb-2">4</div>
              <div className="text-gray-400 text-sm font-light tracking-wide uppercase">Premium Venues</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;