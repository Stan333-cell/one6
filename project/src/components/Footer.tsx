import React from 'react';
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Our Venues', href: '#venues' },
    { name: 'Events', href: '#events' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' }
  ];

  const services = [
    'Wedding Planning',
    'Corporate Events',
    'Catering Services',
    'Event Coordination',
    'AV Equipment',
    'Valet Parking'
  ];

  return (
    <footer className="gradient-dark-luxury text-white">
      <div className="max-w-6xl mx-auto px-8 lg:px-12 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <img 
              src="/white.png"
              alt="Imperial ONE" 
              className="h-12 w-auto mb-8"
            />
            <p className="text-gray-300 leading-relaxed mb-8 text-sm font-light">
              Bucharest's premier event venue, where elegance meets excellence. 
              Creating unforgettable experiences since 2021.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors duration-500">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors duration-500">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors duration-500">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-lg font-medium mb-8 text-yellow-400">Quick Links</h3>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors duration-500 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display text-lg font-medium mb-8 text-yellow-400">Contact Us</h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="text-yellow-400 flex-shrink-0 mt-1" size={16} />
                <div className="text-gray-300 text-sm">
                  <p>Strada Exemplu 123</p>
                  <p>Bucharest, Romania</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <Phone className="text-yellow-400 flex-shrink-0" size={16} />
                <a href="tel:+40123456789" className="text-gray-300 hover:text-white transition-colors duration-500 text-sm">
                  +40 123 456 789
                </a>
              </div>
              
              <div className="flex items-center gap-4">
                <Mail className="text-yellow-400 flex-shrink-0" size={16} />
                <a href="mailto:info@imperialone.ro" className="text-gray-300 hover:text-white transition-colors duration-500 text-sm">
                  info@imperialone.ro
                </a>
              </div>
            </div>

            <div className="mt-10">
              <button className="gradient-gold-subtle text-black px-8 py-3 font-medium tracking-wide text-sm uppercase transition-all duration-500 btn-luxury shadow-luxury hover:shadow-luxury-hover">
                Book a Tour
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="divider-luxury mt-16 mb-8"></div>
        <div className="pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-gray-400 text-xs font-light">
              © 2024 Imperial ONE. All rights reserved.
            </p>
            <div className="flex gap-8 text-xs">
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-500">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-500">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-500">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;