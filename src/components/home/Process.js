"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { LazyMotion, domAnimation, m } from 'framer-motion';
import { FadeUp, SlideIn, LineReveal } from '@/components/ui/Animations';

const stats = [
  { value: "15", label: "Design Awards" },
  { value: "12+", label: "Years of Practice" },
  { value: "262", label: "Projects Delivered" },
  { value: "98%", label: "Client Satisfaction" },
];

const PhilosophySection = () => {
  return (
    <section className="py-20 md:py-40 bg-cream overflow-hidden">
      <div className="mx-auto px-6 md:px-16 lg:px-24 max-w-[1600px]">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-24 items-center mb-20 md:mb-32">

          {/* Image side */}
          <SlideIn direction="left">
            <div className="relative h-[300px] md:h-[600px] w-full">
              <Image
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1200"
                alt="STRACT studio philosophy — natural materials and warm lighting"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              {/* Overlapping accent block */}
              <div className="absolute -bottom-4 -right-4 md:-bottom-8 md:-right-8 w-24 h-24 md:w-48 md:h-48 bg-accent/10 -z-10" aria-hidden="true" />
            </div>
          </SlideIn>

          {/* Text side */}
          <div>
            <FadeUp>
              <p className="text-[13px] tracking-[0.3em] uppercase text-accent-text mb-6">Our Philosophy</p>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif leading-[1.1] mb-6 md:mb-8">
                Less noise.<br />More meaning.
              </h2>
              <p className="text-warm-gray text-[15px] md:text-lg leading-relaxed mb-8 max-w-lg font-light">
                We believe the best interiors are not the ones you notice — they&apos;re the ones you
                <em> feel</em>. Our approach strips away the unnecessary, revealing the beauty
                inherent in honest materials, natural light, and considered proportions.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-3 text-[13px] tracking-[0.15em] uppercase text-warm-black hover:text-accent transition-colors duration-300 group py-2"
              >
                Learn About Our Studio
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="group-hover:translate-x-1 transition-transform" aria-hidden="true">
                  <path d="M1 8H15M15 8L8 1M15 8L8 15" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </Link>
            </FadeUp>
          </div>

        </div>

        {/* Stats bar */}
        <LineReveal className="mb-12 md:mb-16" />

        <LazyMotion features={domAnimation} strict>
          <m.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-16"
          >
            {stats.map((stat) => (
              <m.div
                key={stat.label}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 1, 0.5, 1] } }
                }}
              >
                <p className="text-3xl md:text-5xl font-serif text-warm-black mb-2">{stat.value}</p>
                <p className="text-[11px] md:text-[12px] tracking-[0.2em] uppercase text-warm-gray">{stat.label}</p>
              </m.div>
            ))}
          </m.div>
        </LazyMotion>

      </div>
    </section>
  );
};

export default PhilosophySection;
