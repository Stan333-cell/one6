import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'Maria & Alexandru',
      event: 'Wedding Reception',
      rating: 5,
      text: 'Imperial ONE transformed our wedding dreams into reality. Every detail was perfect, from the stunning décor to the impeccable service. Our guests are still talking about it!',
      image: 'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
    },
    {
      id: 2,
      name: 'Corporate Solutions Ltd.',
      event: 'Annual Gala',
      rating: 5,
      text: 'Professional, elegant, and flawlessly executed. Imperial ONE exceeded our expectations for our company\'s 25th anniversary celebration. The venue\'s sophistication matched our brand perfectly.',
      image: 'https://images.pexels.com/photos/2306281/pexels-photo-2306281.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
    },
    {
      id: 3,
      name: 'Elena Popescu',
      event: 'Baptism Celebration',
      rating: 5,
      text: 'The intimate atmosphere and attention to detail made our daughter\'s baptism truly special. The staff anticipated every need, allowing us to focus on celebrating with family.',
      image: 'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [testimonials.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="section-padding gradient-dark-luxury relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-3">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Ccircle cx='40' cy='40' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="max-w-5xl mx-auto px-8 lg:px-12 relative z-10">
        <div className="text-center mb-20">
          <h2 className="font-display text-luxury-lg font-medium text-white mb-6">
            What Our <span className="text-yellow-400">Clients Say</span>
          </h2>
          <div className="w-24 h-px bg-yellow-400 mx-auto mb-8"></div>
          <p className="text-luxury-md text-gray-300 max-w-2xl mx-auto font-light">
            Don't just take our word for it. Here's what our clients have to say about their 
            experiences at Imperial ONE.
          </p>
        </div>

        <div className="relative">
          {/* Main Testimonial */}
          <div className="bg-white/5 backdrop-blur-sm p-12 md:p-16 border border-white/10">
            <div className="flex flex-col items-center text-center">
              {/* Quote Icon */}
              <div className="text-yellow-400 mb-8">
                <Quote size={40} />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-8">
                {[...Array(testimonials[currentSlide].rating)].map((_, i) => (
                  <Star key={i} className="text-yellow-400 fill-current" size={20} />
                ))}
              </div>

              {/* Testimonial Text */}
              <blockquote className="font-display text-xl md:text-2xl text-white leading-relaxed mb-12 max-w-3xl font-light">
                "{testimonials[currentSlide].text}"
              </blockquote>

              {/* Client Info */}
              <div className="flex items-center gap-6">
                <img 
                  src={testimonials[currentSlide].image}
                  alt={testimonials[currentSlide].name}
                  className="w-16 h-16 object-cover border border-yellow-400"
                />
                <div className="text-left">
                  <div className="text-white font-display font-medium text-lg">
                    {testimonials[currentSlide].name}
                  </div>
                  <div className="text-yellow-400 font-medium text-sm tracking-wide">
                    {testimonials[currentSlide].event}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <button 
            onClick={prevSlide}
            className="absolute left-6 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/5 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/10 transition-all duration-500"
          >
            <ChevronLeft size={20} />
          </button>
          
          <button 
            onClick={nextSlide}
            className="absolute right-6 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/5 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/10 transition-all duration-500"
          >
            <ChevronRight size={20} />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-4 mt-12">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2 h-2 transition-all duration-500 ${
                  index === currentSlide ? 'bg-yellow-400' : 'bg-white/30'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;