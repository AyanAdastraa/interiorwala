"use client";

import React from 'react';
import Image from 'next/image';
import { FadeUp, LineReveal } from '@/components/ui/Animations';

const services = [
  {
    num: "01",
    title: "Residential Design",
    desc: "Bespoke living spaces that reflect your personality, from penthouse apartments to countryside estates.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800",
  },
  {
    num: "02",
    title: "Commercial Interiors",
    desc: "Workspaces, hotels, and retail environments designed to elevate brand identity and human experience.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800",
  },
  {
    num: "03",
    title: "Bespoke Furniture",
    desc: "Custom-crafted furniture pieces using the finest materials, designed to fit your space perfectly.",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=800",
  },
];

const ServicesSection = () => {
  return (
    <section className="py-20 md:py-40 bg-cream">
      <div className="mx-auto px-6 md:px-16 lg:px-24 max-w-[1600px]">

        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-6">
          <FadeUp>
            <p className="text-[13px] tracking-[0.3em] uppercase text-accent-text mb-4">What We Do</p>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-serif leading-[1.05]">
              Crafted with<br />intention.
            </h2>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="text-warm-gray max-w-sm text-base leading-relaxed font-light">
              Every project begins with listening. We translate your vision into spaces that are
              both timeless and deeply personal.
            </p>
          </FadeUp>
        </div>

        <LineReveal className="mb-16" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {services.map((service, i) => (
            <FadeUp key={service.num} delay={i * 0.15}>
              <div className="group cursor-pointer">
                <div className="relative h-[400px] md:h-[500px] w-full overflow-hidden mb-8">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-warm-black/0 group-hover:bg-warm-black/10 transition-colors duration-500" />
                </div>
                <div className="flex items-start gap-4">
                  <span className="text-[13px] text-accent-text font-medium mt-1">{service.num}</span>
                  <div>
                    <h3 className="text-2xl font-serif mb-3 group-hover:text-accent transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-warm-gray text-sm leading-relaxed">{service.desc}</p>
                  </div>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
