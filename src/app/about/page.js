import React from 'react';
import Image from 'next/image';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { FadeUp, SlideIn, ImageReveal, LineReveal, StaggerContainer, StaggerItem } from '@/components/ui/Animations';

export default function AboutPage() {
  return (
    <div className="bg-cream min-h-screen">
      <Navbar />
      <main>

        {/* Hero */}
        <section className="pt-32 pb-24 md:pt-40 md:pb-32">
          <div className="mx-auto px-6 md:px-16 lg:px-24 max-w-[1600px]">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
              <FadeUp>
                <p className="text-[13px] tracking-[0.3em] uppercase text-accent-text mb-6">About Stract</p>
                <h1 className="text-5xl md:text-7xl font-serif leading-[1.05] mb-8">
                  Designing with<br />soul since 2012.
                </h1>
                <p className="text-warm-gray text-lg leading-relaxed max-w-lg font-light">
                  STRACT is an acclaimed multidisciplinary studio specializing in interior architecture
                  and bespoke design. We believe the most profound spaces are the ones that feel inevitable —
                  as though they could not have been any other way.
                </p>
              </FadeUp>
              <ImageReveal delay={0.3}>
                <div className="relative h-[400px] md:h-[600px] w-full">
                  <Image
                    src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200"
                    alt="STRACT design studio workspace"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </ImageReveal>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-24 md:py-32 bg-warm-black text-cream">
          <div className="mx-auto px-6 md:px-16 lg:px-24 max-w-[1600px]">
            <FadeUp className="mb-16">
              <p className="text-[13px] tracking-[0.3em] uppercase text-accent-text mb-4">Our Values</p>
              <h2 className="text-4xl md:text-6xl font-serif text-cream">What guides us.</h2>
            </FadeUp>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
              {[
                { title: "Intentionality", desc: "Every decision — from the grain of the timber to the angle of the light — is deliberate. We don't decorate; we curate experiences." },
                { title: "Material Truth", desc: "We honour materials in their most authentic form. Stone that feels like stone. Wood that ages with grace. Metals that patina beautifully." },
                { title: "Quiet Luxury", desc: "True luxury whispers. It's felt in the weight of a door handle, the silence of well-laid floors, the warmth of considered lighting." },
              ].map((value, i) => (
                <StaggerItem key={value.title}>
                  <span className="text-accent text-[13px] tracking-[0.2em] mb-4 block">0{i + 1}</span>
                  <h3 className="text-2xl font-serif text-cream mb-4">{value.title}</h3>
                  <p className="text-cream/50 text-sm leading-relaxed">{value.desc}</p>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* Stats */}
        <section className="py-24 md:py-32">
          <div className="mx-auto px-6 md:px-16 lg:px-24 max-w-[1600px]">
            <LineReveal className="mb-16" />
            <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-16">
              {[
                { value: "12+", label: "Years of Practice" },
                { value: "262", label: "Projects Delivered" },
                { value: "15", label: "Design Awards" },
                { value: "24", label: "Studio Experts" },
              ].map((stat) => (
                <StaggerItem key={stat.label}>
                  <p className="text-5xl md:text-6xl font-serif text-warm-black mb-2">{stat.value}</p>
                  <p className="text-[12px] tracking-[0.2em] uppercase text-warm-gray">{stat.label}</p>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
