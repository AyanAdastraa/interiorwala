"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { LazyMotion, domAnimation, m } from 'framer-motion';

const Hero = () => {
  return (
    <LazyMotion features={domAnimation} strict>
      <section className="relative min-h-[100svh] bg-cream flex items-end overflow-hidden">

        {/* Background accent line */}
        <m.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.25, 1, 0.5, 1] }}
          className="absolute right-[15%] top-0 w-px h-full bg-warm-light origin-top hidden lg:block"
          aria-hidden="true"
        />

        <div className="w-full mx-auto px-6 md:px-16 lg:px-24 max-w-[1600px] pb-12 md:pb-24 pt-24 md:pt-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 items-end">

            {/* Left: Typography */}
            <div className="lg:col-span-7 flex flex-col justify-end">

              <m.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-[12px] md:text-[13px] tracking-[0.3em] uppercase text-accent-text-text mb-6 md:mb-8"
              >
                Interior Architecture & Design
              </m.p>

              <div className="overflow-hidden mb-4 md:mb-8">
                <m.h1
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 1, 0.5, 1] }}
                  className="text-[clamp(2.5rem,7vw,7.5rem)] font-serif leading-[0.9] tracking-[-0.02em] text-warm-black"
                >
                  Spaces that
                </m.h1>
              </div>
              <div className="overflow-hidden mb-6 md:mb-8">
                <m.h1
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, delay: 0.45, ease: [0.25, 1, 0.5, 1] }}
                  className="text-[clamp(2.5rem,7vw,7.5rem)] font-serif leading-[0.9] tracking-[-0.02em] text-warm-black italic"
                  aria-label="breathe"
                >
                  breathe.
                </m.h1>
              </div>

              <m.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.7, delay: 0.8 }}
                className="w-16 md:w-24 h-px bg-accent origin-left mb-6 md:mb-8"
                aria-hidden="true"
              />

              <m.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 1 }}
                className="text-warm-gray text-[15px] md:text-lg max-w-md leading-relaxed mb-8 md:mb-10 font-light"
              >
                We craft interiors that embody quiet luxury — where every material, every angle, every shadow has intention.
              </m.p>

              <m.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.2 }}
                className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-stretch sm:items-center"
              >
                <Link
                  href="/projects"
                  className="inline-flex items-center justify-center gap-3 bg-warm-black text-cream px-6 sm:px-8 py-4 text-[13px] tracking-[0.15em] uppercase hover:bg-accent transition-colors duration-500"
                >
                  View Our Work
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="mt-px" aria-hidden="true">
                    <path d="M1 8H15M15 8L8 1M15 8L8 15" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-3 text-warm-black px-6 sm:px-8 py-4 text-[13px] tracking-[0.15em] uppercase border border-warm-light hover:border-warm-black transition-colors duration-500"
                >
                  Start a Project
                </Link>
              </m.div>
            </div>

            {/* Right: Image */}
            <m.div
              initial={{ clipPath: "inset(100% 0 0 0)" }}
              animate={{ clipPath: "inset(0% 0 0 0)" }}
              transition={{ duration: 1, delay: 0.2, ease: [0.25, 1, 0.5, 1] }}
              className="lg:col-span-5 relative h-[45vh] sm:h-[50vh] md:h-[65vh] lg:h-[75vh] w-full"
            >
              <Image
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1200"
                alt="Modern luxury interior featuring warm lighting and natural materials"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />

              {/* Floating stat */}
              <m.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 1.5 }}
                className="absolute -left-4 md:-left-12 bottom-8 md:bottom-12 bg-cream p-4 md:p-6 shadow-[0_4px_30px_rgba(0,0,0,0.06)]"
              >
                <p className="text-3xl md:text-4xl font-serif text-warm-black mb-1">262</p>
                <p className="text-[10px] md:text-[11px] tracking-[0.2em] uppercase text-warm-gray">Projects delivered</p>
              </m.div>
            </m.div>

          </div>
        </div>
      </section>
    </LazyMotion>
  );
};

export default Hero;
