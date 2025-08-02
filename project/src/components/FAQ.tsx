import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ = () => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(0);

  const faqs = [
    {
      question: 'What is included in your event packages?',
      answer: 'Our comprehensive packages include venue rental, professional event coordination, premium sound and lighting systems, complimentary parking, and access to our preferred vendor network. We also provide dedicated staff throughout your event to ensure everything runs smoothly.'
    },
    {
      question: 'How far in advance should I book my event?',
      answer: 'We recommend booking 6-12 months in advance for weddings and major celebrations, and 3-6 months for corporate events. However, we understand that some events require shorter notice, and we\'ll do our best to accommodate your needs based on availability.'
    },
    {
      question: 'Do you provide catering services?',
      answer: 'Yes, we have an award-winning in-house culinary team that creates customized menus for every event. From elegant plated dinners to sophisticated cocktail receptions, our chefs use only the finest ingredients to create memorable dining experiences.'
    },
    {
      question: 'What are your capacity limits for each venue?',
      answer: 'Arena ONE accommodates up to 300 guests, Victoria ONE hosts up to 150 guests, and Royal ONE is perfect for intimate gatherings of up to 100 guests. Each space can be configured differently based on your event type and seating preferences.'
    },
    {
      question: 'Is parking available for guests?',
      answer: 'Yes, we provide complimentary valet parking for all events. Our secure parking facility can accommodate all your guests\' vehicles, and our professional valet team ensures a seamless arrival and departure experience.'
    },
    {
      question: 'Can I schedule a venue tour?',
      answer: 'Absolutely! We encourage all potential clients to visit our venues in person. You can schedule a private tour by calling us or using our online booking system. Our event specialists will show you around and discuss how we can bring your vision to life.'
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <section className="section-padding bg-white">
      <div className="max-w-4xl mx-auto px-8 lg:px-12">
        <div className="text-center mb-20">
          <h2 className="font-display text-luxury-lg font-medium text-gray-900 mb-6">
            Frequently Asked <span className="text-yellow-600">Questions</span>
          </h2>
          <div className="w-24 h-px bg-yellow-600 mx-auto mb-8"></div>
          <p className="text-luxury-md text-gray-600 max-w-2xl mx-auto font-light">
            Have questions about hosting your event at Imperial ONE? 
            Here are answers to some of our most common inquiries.
          </p>
        </div>

        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="bg-white overflow-hidden border border-gray-200 hover:border-yellow-600/40 transition-all duration-500 animate-elegant-slide shadow-lg hover:shadow-xl"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-10 py-8 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-500"
              >
                <h3 className="font-display text-lg md:text-xl font-medium text-gray-900 pr-6">
                  {faq.question}
                </h3>
                <div className="flex-shrink-0 text-yellow-600">
                  {openFAQ === index ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </div>
              </button>
              
              {openFAQ === index && (
                <div className="px-10 pb-8">
                  <div className="border-t border-gray-200 pt-6">
                    <p className="text-gray-600 leading-relaxed text-sm">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <p className="text-gray-600 mb-8 font-light">
            Still have questions? We're here to help.
          </p>
          <button className="gradient-dark-luxury text-white px-10 py-4 font-medium tracking-wide text-sm uppercase transition-all duration-500 btn-luxury shadow-luxury hover:shadow-luxury-hover">
            Contact Our Team
          </button>
        </div>
      </div>
    </section>
  );
};

export default FAQ;