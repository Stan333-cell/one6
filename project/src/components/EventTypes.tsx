import React from 'react';
import { Heart, Briefcase, Baby, Crown, Music, Users } from 'lucide-react';

const EventTypes = () => {
  const eventTypes = [
    {
      icon: Heart,
      title: 'Nuntă & Cununie',
      description: 'Creați nunta perfectă cu spațiile noastre elegante și serviciile premium.',
      color: 'text-rose-400'
    },
    {
      icon: Briefcase,
      title: 'Petreceri Corporate',
      description: 'Spații profesionale echipate cu tehnologie modernă pentru evenimente de afaceri de succes.',
      color: 'text-blue-400'
    },
    {
      icon: Baby,
      title: 'Botez',
      description: 'Sărbătoriți momentele prețioase ale vieții în spațiile noastre intime și frumos amenajate.',
      color: 'text-pink-400'
    },
    {
      icon: Crown,
      title: 'Baluri & Banchete',
      description: 'Găzduiți baluri prestigioase și banchetele în sălile noastre grandioase.',
      color: 'text-yellow-400'
    },
    {
      icon: Users,
      title: 'Aniversări & Majorate',
      description: 'Celebrări exclusive adaptate viziunii dumneavoastră și experienței oaspeților.',
      color: 'text-emerald-400'
    },
    {
      icon: Music,
      title: 'Petreceri tematice & Evenimente publice',
      description: 'Organizăm evenimente tematice creative și spectacole publice care captivează și inspiră audiența.',
      color: 'text-purple-400'
    }
  ];

  return (
    <section id="events" className="section-padding gradient-dark-luxury">
      <div className="max-w-6xl mx-auto px-8 lg:px-12">
        <div className="text-center mb-20">
          <h2 className="font-display text-luxury-lg font-medium text-white mb-6">
            Every <span className="text-yellow-400">Occasion</span> Deserves Excellence
          </h2>
          <div className="w-24 h-px bg-yellow-400 mx-auto mb-8"></div>
          <p className="text-luxury-md text-gray-300 max-w-2xl mx-auto font-light">
            From intimate gatherings to grand celebrations, we transform your vision into reality 
            with unmatched attention to detail.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {eventTypes.map((event, index) => {
            const IconComponent = event.icon;
            return (
              <div 
                key={index}
                className="group bg-white/5 backdrop-blur-sm p-10 hover:bg-white/10 transition-all duration-700 transform hover:-translate-y-1 border border-white/10 hover:border-yellow-400/30 animate-elegant-slide"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`${event.color} mb-8 transform group-hover:scale-105 transition-transform duration-500`}>
                  <IconComponent size={40} />
                </div>
                
                <h3 className="font-display text-xl font-medium text-white mb-4 group-hover:text-yellow-400 transition-colors duration-500">
                  {event.title}
                </h3>
                
                <p className="text-gray-300 leading-relaxed mb-8 text-sm">
                  {event.description}
                </p>

                <button className="text-yellow-400 font-medium hover:text-yellow-300 transition-colors duration-500 flex items-center gap-2 group text-sm tracking-wide uppercase">
                  Learn More
                  <span className="group-hover:translate-x-1 transition-transform duration-500">→</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default EventTypes;