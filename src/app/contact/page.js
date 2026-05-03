import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { FadeUp, SlideIn, LineReveal, StaggerContainer, StaggerItem } from '@/components/ui/Animations';

export default function ContactPage() {
  return (
    <div className="bg-cream min-h-screen">
      <Navbar />
      <main>
        <section className="pt-32 pb-24 md:pt-40 md:pb-32">
          <div className="mx-auto px-6 md:px-16 lg:px-24 max-w-[1600px]">

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32">

              {/* Left: Info */}
              <div>
                <FadeUp>
                  <p className="text-[13px] tracking-[0.3em] uppercase text-accent-text mb-6">Contact</p>
                  <h1 className="text-5xl md:text-7xl font-serif leading-[1.05] mb-8">
                    Let&apos;s build<br />something<br />beautiful.
                  </h1>
                  <p className="text-warm-gray text-lg leading-relaxed max-w-md font-light mb-16">
                    Every great project starts with a conversation. Tell us about your vision
                    and we&apos;ll take it from there.
                  </p>
                </FadeUp>

                <LineReveal className="mb-12" />

                <StaggerContainer className="space-y-10">
                  <StaggerItem>
                    <p className="text-[11px] tracking-[0.2em] uppercase text-warm-gray mb-2">Visit Us</p>
                    <p className="text-warm-black text-base">123 Design Avenue<br />New York, NY 10001</p>
                  </StaggerItem>
                  <StaggerItem>
                    <p className="text-[11px] tracking-[0.2em] uppercase text-warm-gray mb-2">Email</p>
                    <p className="text-warm-black text-base">hello@stract.studio</p>
                  </StaggerItem>
                  <StaggerItem>
                    <p className="text-[11px] tracking-[0.2em] uppercase text-warm-gray mb-2">Phone</p>
                    <p className="text-warm-black text-base">+1 (555) 123-4567</p>
                    <p className="text-warm-gray text-sm mt-1">Mon — Fri, 9am — 6pm EST</p>
                  </StaggerItem>
                </StaggerContainer>
              </div>

              {/* Right: Form */}
              <SlideIn direction="right" delay={0.3}>
                <form className="pt-8 lg:pt-16">
                  <div className="space-y-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                      <div>
                        <label className="block text-[11px] tracking-[0.2em] uppercase text-warm-gray mb-3">First Name</label>
                        <input
                          type="text"
                          className="w-full bg-transparent border-b border-warm-light py-3 text-warm-black focus:outline-none focus:border-accent transition-colors duration-300 placeholder:text-warm-gray/40"
                          placeholder="John"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] tracking-[0.2em] uppercase text-warm-gray mb-3">Last Name</label>
                        <input
                          type="text"
                          className="w-full bg-transparent border-b border-warm-light py-3 text-warm-black focus:outline-none focus:border-accent transition-colors duration-300 placeholder:text-warm-gray/40"
                          placeholder="Doe"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] tracking-[0.2em] uppercase text-warm-gray mb-3">Email</label>
                      <input
                        type="email"
                        className="w-full bg-transparent border-b border-warm-light py-3 text-warm-black focus:outline-none focus:border-accent transition-colors duration-300 placeholder:text-warm-gray/40"
                        placeholder="john@example.com"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] tracking-[0.2em] uppercase text-warm-gray mb-3">Project Type</label>
                      <select className="w-full bg-transparent border-b border-warm-light py-3 text-warm-black focus:outline-none focus:border-accent transition-colors duration-300 appearance-none cursor-pointer">
                        <option value="">Select a service</option>
                        <option value="residential">Residential Design</option>
                        <option value="commercial">Commercial Interiors</option>
                        <option value="furniture">Bespoke Furniture</option>
                        <option value="consultation">Consultation</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] tracking-[0.2em] uppercase text-warm-gray mb-3">Message</label>
                      <textarea
                        rows="4"
                        className="w-full bg-transparent border-b border-warm-light py-3 text-warm-black focus:outline-none focus:border-accent transition-colors duration-300 resize-none placeholder:text-warm-gray/40"
                        placeholder="Tell us about your project..."
                      />
                    </div>

                    <button
                      type="button"
                      className="bg-warm-black text-cream px-10 py-4 text-[13px] tracking-[0.15em] uppercase hover:bg-accent transition-colors duration-500 mt-4"
                    >
                      Send Message
                    </button>
                  </div>
                </form>
              </SlideIn>

            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
