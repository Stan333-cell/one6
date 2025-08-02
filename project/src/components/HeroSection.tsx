import React from 'react';
import { ArrowRight } from 'lucide-react';

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src="https://images.pexels.com/photos/2306281/pexels-photo-2306281.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop"
          alt="Luxury Event Space"
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-5xl mx-auto px-8 animate-gentle-fade">
        <h1 className="font-display text-luxury-xl md:text-6xl lg:text-7xl font-medium text-white mb-8 leading-tight">
          Where Memories
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-500 mt-2">
            Become Majestic
          </span>
        </h1>
        
        <div className="w-24 h-px bg-yellow-500 mx-auto mb-8"></div>
        
        <p className="text-luxury-md text-gray-100 mb-12 font-light tracking-wide max-w-2xl mx-auto">
          Elegant Events <span className="text-yellow-400">•</span> Premium Spaces <span className="text-yellow-400">•</span> Flawless Execution
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <button className="group bg-transparent border border-white text-white px-10 py-4 font-medium tracking-wide text-sm uppercase hover:bg-white hover:text-black transition-all duration-500 flex items-center gap-3 btn-luxury">
            View Our Spaces
            <ArrowRight className="group-hover:translate-x-1 transition-transform duration-500" size={16} />
          </button>
          
          <button className="gradient-gold-subtle text-black px-10 py-4 font-medium tracking-wide text-sm uppercase hover:shadow-luxury-hover transition-all duration-500 btn-luxury">
            Book a Tour
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-5 h-8 border border-white/60 rounded-full flex justify-center">
          <div className="w-0.5 h-2 bg-white/80 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;