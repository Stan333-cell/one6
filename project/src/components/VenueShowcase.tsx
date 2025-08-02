import React from 'react';
import { ArrowRight, Users, Star } from 'lucide-react';

const venues = [
  {
    id: 1,
    name: 'ARENA ONE',
    description:
      'Our grand ballroom represents the pinnacle of luxury event spaces. With soaring ceilings, crystal chandeliers, and a magnificent dance floor, ARENA ONE transforms any celebration into an unforgettable experience.',
    capacity: '300 guests',
    image:
      'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    features: [
      'Crystal Chandeliers',
      'Grand Dance Floor',
      'Premium Sound System',
      'Elegant Staging Area',
    ],
    highlight: 'Perfect for weddings and prestigious galas',
  },
  {
    id: 2,
    name: 'Ludovic ONE',
    description:
      'Sophisticated and contemporary, Ludovic ONE combines modern design with timeless elegance. This versatile space adapts seamlessly to corporate presentations, product launches, and refined celebrations.',
    capacity: '200 guests',
    image:
      'https://images.pexels.com/photos/2306281/pexels-photo-2306281.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    features: [
      'Modern Design',
      'Executive Setup',
      'Premium AV Equipment',
      'Flexible Layout',
    ],
    highlight: 'Ideal for corporate events and elegant celebrations',
  },
  {
    id: 3,
    name: 'Victoria ONE',
    description:
      'Bathed in natural light and featuring refined architectural details, Victoria ONE offers an intimate yet grand setting. The seamless indoor-outdoor flow creates a unique atmosphere for memorable gatherings.',
    capacity: '150 guests',
    image:
      'https://images.pexels.com/photos/2306281/pexels-photo-2306281.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    features: [
      'Natural Light',
      'Garden Access',
      'Modern AV Setup',
      'Intimate Atmosphere',
    ],
    highlight: 'Perfect for refined intimate gatherings',
  },
  {
    id: 4,
    name: 'Vert lounge',
    description:
      'Our contemporary lounge space redefines intimate luxury. With its sophisticated ambiance and personalized service, Vert lounge creates an exclusive environment for your most special occasions.',
    capacity: '100 guests',
    image:
      'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    features: [
      'Lounge Setting',
      'Intimate Atmosphere',
      'Dedicated Service',
      'Exclusive Access',
    ],
    highlight: 'Exclusive space for private events',
  },
];

const VenueShowcase = () => (
  <section id="venues" className="bg-gray-100">
    {/* Header */}
    <div className="text-center py-16 md:py-24 bg-gray-100 z-10 relative px-4">
      <h2 className="font-display text-2xl md:text-4xl font-medium text-gray-800 mb-4 md:mb-6">
        Our Premium <span className="text-yellow-500">Venues</span>
      </h2>
      <div className="w-16 md:w-24 h-px bg-yellow-500 mx-auto mb-6 md:mb-8" />
      <p className="text-base md:text-lg text-gray-600 mx-auto max-w-2xl font-light">
        Each space is meticulously designed to create unforgettable experiences,
        <br />
        combining elegance with modern functionality.
      </p>
    </div>

    {/* Stacked Cards */}
    <div className="relative">
      <div
        className="relative"
        style={{ height: `${venues.length * 100}vh` }}
      >
        {venues.map((venue, i) => (
          <div
            key={venue.id}
            className="sticky top-0 h-screen flex items-center justify-center px-4"
            style={{
              zIndex: i + 1,
              top: `${i * 1.5}rem`, // a bit less top offset on mobile
            }}
          >
            <div className="bg-white shadow-2xl rounded-xl w-full max-w-4xl grid grid-cols-1 lg:grid-cols-2 overflow-hidden">
              {/* Left: Image */}
              <div className="relative group h-64 sm:h-80 md:h-auto">
                <img
                  src={venue.image}
                  alt={venue.name}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                <div className="absolute top-4 left-4 bg-yellow-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide shadow">
                  Up to {venue.capacity}
                </div>
              </div>

              {/* Right: Content */}
              <div className="p-6 sm:p-8 md:p-10 space-y-5">
                <div>
                  <h3 className="text-2xl md:text-3xl font-display text-gray-900 mb-2">
                    {venue.name}
                  </h3>
                  <div className="w-12 h-px bg-yellow-600 mb-2" />
                  <p className="text-yellow-600 uppercase tracking-wider font-semibold text-xs md:text-sm">
                    {venue.highlight}
                  </p>
                </div>

                <p className="text-gray-600 text-sm md:text-base font-light">
                  {venue.description}
                </p>

                <div>
                  <h4 className="text-base font-semibold text-gray-900 mb-2">
                    Key Features
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    {venue.features.map((f, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 text-xs md:text-sm text-gray-700"
                      >
                        <span className="w-2 h-2 bg-yellow-600 rounded-full flex-shrink-0" />
                        {f}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 border-t border-gray-200 pt-4">
                  <div className="flex items-center gap-2 text-gray-800 text-xs md:text-sm font-medium">
                    <Users className="text-yellow-600" size={16} />
                    {venue.capacity}
                  </div>
                  <div className="flex items-center gap-2 text-gray-800 text-xs md:text-sm font-medium">
                    <Star className="text-yellow-600 fill-yellow-600" size={16} />
                    Premium Venue
                  </div>
                </div>

                <button className="mt-4 inline-flex items-center gap-2 px-4 py-2 md:px-5 md:py-3 bg-gradient-to-r from-yellow-600 to-yellow-500 text-white uppercase text-xs font-semibold tracking-wider rounded-full shadow-md hover:shadow-lg transition">
                  Learn More <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default VenueShowcase;
