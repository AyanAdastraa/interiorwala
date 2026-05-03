import React from 'react';

const AboutCTA = () => {
  return (
    <>
      {/* About Block */}
      <section className="py-32 bg-[#0a0a0a] text-center border-t border-b border-white/5">
        <div className="container mx-auto px-8 max-w-4xl">
          <h2 className="font-secondary text-3xl md:text-5xl font-light leading-snug text-gray-300 italic">
            "We create timeless interior spaces using premium materials and precise craftsmanship."
          </h2>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 bg-[#0f0f0f] relative overflow-hidden">
        {/* Background Accent */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#d4af37]/5 rounded-full blur-[100px] pointer-events-none"></div>
        
        <div className="container mx-auto px-8 text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-semibold font-secondary text-white mb-6">
            Ready to Transform Your Space?
          </h2>
          <p className="text-gray-400 text-lg md:text-xl mb-12 max-w-2xl mx-auto">
            Book a consultation with our design experts and take the first step towards your dream interior.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
            <button className="bg-[#d4af37] hover:bg-white text-black font-semibold px-10 py-5 rounded-full text-lg transition-all duration-300 w-full sm:w-auto shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)]">
              Book Your Consultation
            </button>
            <div className="flex items-center gap-6">
              <a href="#" className="text-gray-300 hover:text-white font-medium underline underline-offset-4 decoration-[#d4af37] hover:decoration-white transition-all duration-300">
                WhatsApp Us
              </a>
              <span className="text-white/20">|</span>
              <a href="#" className="text-gray-300 hover:text-white font-medium underline underline-offset-4 decoration-[#d4af37] hover:decoration-white transition-all duration-300">
                Call +1 (555) 123-4567
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutCTA;
