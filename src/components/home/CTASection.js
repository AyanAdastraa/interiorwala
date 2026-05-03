"use client";

import React from 'react';
import Link from 'next/link';
import { FadeUp } from '@/components/ui/Animations';

const CTASection = () => {
  return (
    <section className="py-20 md:py-48 bg-accent/5 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-warm-light" aria-hidden="true" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-warm-light" aria-hidden="true" />

      <div className="mx-auto px-6 md:px-16 lg:px-24 max-w-[1600px] text-center">
        <FadeUp>
          <p className="text-[13px] tracking-[0.3em] uppercase text-accent-text mb-8">
            Start Your Journey
          </p>
        </FadeUp>
        <FadeUp delay={0.1}>
          <h2 className="text-4xl md:text-6xl lg:text-[5.5rem] font-serif leading-[1] mb-10 max-w-4xl mx-auto">
            Ready to create something extraordinary?
          </h2>
        </FadeUp>
        <FadeUp delay={0.2}>
          <p className="text-warm-gray text-lg max-w-lg mx-auto mb-12 font-light leading-relaxed">
            Every great space begins with a conversation. Tell us about your vision
            and let&apos;s bring it to life together.
          </p>
        </FadeUp>
        <FadeUp delay={0.3}>
          <Link
            href="/contact"
            className="inline-flex items-center gap-4 bg-warm-black text-cream px-10 py-5 text-[13px] tracking-[0.2em] uppercase hover:bg-accent transition-colors duration-500"
          >
            Book a Consultation
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M1 8H15M15 8L8 1M15 8L8 15" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </Link>
        </FadeUp>
      </div>
    </section>
  );
};

export default CTASection;
