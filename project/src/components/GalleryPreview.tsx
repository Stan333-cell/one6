import React, { useState } from 'react';
import { ExternalLink, ZoomIn } from 'lucide-react';

const GalleryPreview = () => {
  const [hoveredImage, setHoveredImage] = useState<number | null>(null);

  const galleryImages = [
    {
      id: 1,
      src: 'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      alt: 'Wedding Reception',
      category: 'Weddings'
    },
    {
      id: 2,
      src: 'https://images.pexels.com/photos/2306281/pexels-photo-2306281.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      alt: 'Corporate Event',
      category: 'Corporate'
    },
    {
      id: 3,
      src: 'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop',
      alt: 'Gala Dinner',
      category: 'Galas'
    },
    {
      id: 4,
      src: 'https://images.pexels.com/photos/2306281/pexels-photo-2306281.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      alt: 'Baptism Celebration',
      category: 'Baptisms'
    },
    {
      id: 5,
      src: 'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
      alt: 'Private Party',
      category: 'Private Events'
    },
    {
      id: 6,
      src: 'https://images.pexels.com/photos/2306281/pexels-photo-2306281.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop',
      alt: 'Concert Setup',
      category: 'Concerts'
    }
  ];

  return (
    <section id="gallery" className="section-padding gradient-luxury">
      <div className="max-w-6xl mx-auto px-8 lg:px-12">
        <div className="text-center mb-20">
          <h2 className="font-display text-luxury-lg font-medium text-gray-900 mb-6">
            Moments of <span className="text-yellow-600">Excellence</span>
          </h2>
          <div className="w-24 h-px bg-yellow-600 mx-auto mb-8"></div>
          <p className="text-luxury-md text-gray-600 max-w-2xl mx-auto mb-10 font-light">
            Every event tells a story. Browse through our gallery to see how we've helped 
            create unforgettable memories for our clients.
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {galleryImages.map((image, index) => (
            <div 
              key={image.id}
              className={`relative overflow-hidden shadow-luxury hover:shadow-luxury-hover transition-all duration-700 transform hover:-translate-y-1 cursor-pointer animate-soft-scale ${
                index === 2 || index === 5 ? 'md:row-span-2' : ''
              }`}
              onMouseEnter={() => setHoveredImage(image.id)}
              onMouseLeave={() => setHoveredImage(null)}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <img 
                src={image.src}
                alt={image.alt}
                className={`w-full object-cover transition-transform duration-1000 ${
                  index === 2 || index === 5 ? 'h-96 lg:h-full' : 'h-72'
                } ${hoveredImage === image.id ? 'scale-105' : 'scale-100'}`}
              />
              
              {/* Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent transition-opacity duration-500 ${
                hoveredImage === image.id ? 'opacity-100' : 'opacity-0'
              }`}>
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="gradient-gold-subtle text-black px-4 py-2 text-xs font-medium tracking-wide uppercase inline-block mb-3">
                    {image.category}
                  </div>
                  <h3 className="text-white font-display font-medium text-lg">{image.alt}</h3>
                </div>
                
                <div className="absolute top-6 right-6">
                  <div className="w-10 h-10 bg-white/10 backdrop-blur-sm flex items-center justify-center">
                    <ZoomIn className="text-white" size={18} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <button className="gradient-gold-subtle text-black px-8 py-3 font-medium tracking-wide text-sm uppercase transition-all duration-500 shadow-luxury hover:shadow-luxury-hover flex items-center gap-3 mx-auto btn-luxury">
            View Full Gallery
            <ExternalLink size={16} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default GalleryPreview;