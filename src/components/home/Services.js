import React from 'react';
import { Paintbrush, Droplets, Armchair } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Paintbrush size={32} className="text-[#d4af37]" />,
      title: "Interior Design",
      description: "Comprehensive 3D space planning and aesthetic curation for modern homes."
    },
    {
      icon: <Droplets size={32} className="text-[#d4af37]" />,
      title: "Bathroom Solutions",
      description: "Luxury fittings, premium tiles, and bespoke vanity designs."
    },
    {
      icon: <Armchair size={32} className="text-[#d4af37]" />,
      title: "Custom Furniture",
      description: "Tailor-made woodwork and furniture pieces to match your exact vision."
    }
  ];

  return (
    <section className="py-24 bg-[#0f0f0f] text-white border-t border-white/5">
      <div className="container mx-auto px-8 md:px-16 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold font-secondary mb-4">Our Services</h2>
          <div className="w-16 h-1 bg-[#d4af37] mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {services.map((service, index) => (
            <div key={index} className="flex flex-col items-center text-center p-8 rounded-2xl bg-white/5 border border-white/5 hover:border-[#d4af37]/30 transition-colors duration-300">
              <div className="mb-6 p-4 bg-black/50 rounded-full">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
