import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { FadeUp, ImageReveal, SlideIn, LineReveal, StaggerContainer, StaggerItem } from '@/components/ui/Animations';

const services = [
  {
    num: "01",
    title: "Residential Design",
    desc: "Bespoke living spaces tailored to how you live. From spatial planning and custom millwork to furniture selection and art curation — we handle every detail.",
    features: ["Spatial Planning", "Custom Millwork", "Material Selection", "Art Curation", "Full Renovations"],
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200",
  },
  {
    num: "02",
    title: "Commercial Interiors",
    desc: "Workspaces, hotels, and retail environments designed to elevate brand identity and foster productivity while creating memorable experiences.",
    features: ["Brand Integration", "Ergonomic Design", "Retail Layout", "Hospitality Design"],
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200",
  },
  {
    num: "03",
    title: "Bespoke Furniture",
    desc: "Custom-crafted furniture and objects using the finest materials. Each piece is designed to fit your space and reflect your personal aesthetic.",
    features: ["Custom Design", "Material Sourcing", "Master Craftsmen", "Global Delivery"],
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=1200",
  },
];

const process = [
  { num: "01", title: "Discovery", desc: "We listen. Understanding your lifestyle, aesthetic, and functional needs forms the foundation of every project." },
  { num: "02", title: "Concept", desc: "Ideas take shape through mood boards, spatial studies, and material explorations that bring your vision into focus." },
  { num: "03", title: "Design", desc: "Detailed drawings, 3D visualizations, and material specifications create a complete picture before any work begins." },
  { num: "04", title: "Delivery", desc: "Our network of master craftsmen and trusted suppliers bring the design to life with precision and care." },
];

export default function ServicesPage() {
  return (
    <div className="bg-cream min-h-screen">
      <Navbar />
      <main>

        {/* Hero */}
        <section className="pt-32 pb-24 md:pt-40 md:pb-32">
          <div className="mx-auto px-6 md:px-16 lg:px-24 max-w-[1600px]">
            <FadeUp className="max-w-4xl">
              <p className="text-[13px] tracking-[0.3em] uppercase text-accent-text mb-6">Services</p>
              <h1 className="text-5xl md:text-7xl font-serif leading-[1.05] mb-8">
                From vision<br />to experience.
              </h1>
              <p className="text-warm-gray text-lg leading-relaxed max-w-xl font-light">
                We offer comprehensive interior architecture and design services.
                From conceptualization to final execution, we handle every detail of the transformation.
              </p>
            </FadeUp>
          </div>
        </section>

        {/* Services */}
        <section className="pb-32">
          <div className="mx-auto px-6 md:px-16 lg:px-24 max-w-[1600px]">
            <LineReveal className="mb-20" />

            <div className="space-y-32">
              {services.map((service, index) => (
                <FadeUp key={service.num}>
                  <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center`}>
                    <ImageReveal className={index % 2 === 1 ? 'lg:order-2' : ''}>
                      <div className="relative h-[400px] md:h-[600px] w-full overflow-hidden">
                        <Image
                          src={service.image}
                          alt={service.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 58vw"
                          className="object-cover"
                        />
                      </div>
                    </ImageReveal>
                    <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                      <span className="text-accent text-[13px] tracking-[0.2em] mb-4 block">{service.num}</span>
                      <h2 className="text-3xl md:text-5xl font-serif mb-6">{service.title}</h2>
                      <p className="text-warm-gray leading-relaxed mb-8 font-light">{service.desc}</p>
                      <ul className="space-y-3 border-l border-accent/30 pl-6">
                        {service.features.map((f) => (
                          <li key={f} className="text-sm text-warm-gray">{f}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="py-24 md:py-32 bg-warm-black text-cream">
          <div className="mx-auto px-6 md:px-16 lg:px-24 max-w-[1600px]">
            <FadeUp className="mb-16">
              <p className="text-[13px] tracking-[0.3em] uppercase text-accent-text mb-4">Our Process</p>
              <h2 className="text-4xl md:text-6xl font-serif text-cream">How we work.</h2>
            </FadeUp>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
              {process.map((step) => (
                <StaggerItem key={step.num}>
                  <span className="text-accent text-[13px] tracking-[0.2em] mb-4 block">{step.num}</span>
                  <h3 className="text-2xl font-serif text-cream mb-4">{step.title}</h3>
                  <p className="text-cream/50 text-sm leading-relaxed">{step.desc}</p>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 md:py-32 text-center">
          <div className="mx-auto px-6 md:px-16 lg:px-24 max-w-[1600px]">
            <FadeUp>
              <h2 className="text-4xl md:text-6xl font-serif mb-8">Ready to begin?</h2>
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

      </main>
      <Footer />
    </div>
  );
}
