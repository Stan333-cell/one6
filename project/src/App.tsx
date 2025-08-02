import React from 'react';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import VenueShowcase from './components/VenueShowcase';
import EventTypes from './components/EventTypes';
import WhyChooseUs from './components/WhyChooseUs';
import CTASection from './components/CTASection';
import GalleryPreview from './components/GalleryPreview';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <VenueShowcase />
      <EventTypes />
      <WhyChooseUs />
      <CTASection />
      <GalleryPreview />
      <Testimonials />
      <FAQ />
      <Footer />
    </div>
  );
}

export default App;