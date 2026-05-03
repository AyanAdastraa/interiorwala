export const dynamic = 'force-dynamic';
import React from 'react';
import Image from 'next/image';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import prisma from '@/lib/prisma';
import { FadeUp, ImageReveal, LineReveal } from '@/components/ui/Animations';

export default async function ProjectsPage() {
  let projects = [];
  try {
    projects = await prisma.project.findMany({ orderBy: { createdAt: 'desc' } });
  } catch (error) {
    console.log("Using fallback projects data.");
  }

  if (projects.length === 0) {
    projects = [
      { id: '1', title: 'The Stillwater Residence', location: 'Lake Como, Italy', description: 'A harmonious blend of Scandinavian minimalism and Japanese wabi-sabi, celebrating natural light.', afterImages: ['https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1200'] },
      { id: '2', title: 'Maison Lumière', location: 'Paris, France', description: 'Transforming a 19th-century apartment into a contemporary sanctuary while preserving heritage.', afterImages: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200'] },
      { id: '3', title: 'The Glass Pavilion', location: 'Tokyo, Japan', description: 'Structural glass meets raw concrete, creating an atmosphere of transparency and trust.', afterImages: ['https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=1200'] },
      { id: '4', title: 'Atelier Noir', location: 'Brooklyn, New York', description: 'A private art collector\'s loft reimagined as a living gallery where every wall tells a story.', afterImages: ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200'] },
    ];
  }

  return (
    <div className="bg-cream min-h-screen">
      <Navbar />
      <main>
        <section className="pt-32 pb-24 md:pt-40 md:pb-32">
          <div className="mx-auto px-6 md:px-16 lg:px-24 max-w-[1600px]">
            <FadeUp className="mb-20 max-w-3xl">
              <p className="text-[13px] tracking-[0.3em] uppercase text-accent-text mb-6">Selected Work</p>
              <h1 className="text-5xl md:text-7xl font-serif leading-[1.05]">Every project is a story.</h1>
            </FadeUp>
            <LineReveal className="mb-16" />
            <div className="space-y-24 md:space-y-32">
              {projects.map((project, index) => (
                <FadeUp key={project.id} delay={0.1}>
                  <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center`}>
                    <ImageReveal className={`lg:col-span-7 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                      <div className="relative h-[350px] md:h-[550px] w-full overflow-hidden group cursor-pointer">
                        <Image src={project.afterImages[0]} alt={project.title} fill sizes="(max-width: 1024px) 100vw, 58vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
                      </div>
                    </ImageReveal>
                    <div className={`lg:col-span-5 ${index % 2 === 1 ? 'lg:order-1 lg:text-right' : ''}`}>
                      <span className="text-[11px] tracking-[0.2em] uppercase text-accent-text">{project.location}</span>
                      <h2 className="text-3xl md:text-4xl font-serif mt-3 mb-4">{project.title}</h2>
                      <p className="text-warm-gray text-sm leading-relaxed max-w-md font-light">{project.description}</p>
                    </div>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
