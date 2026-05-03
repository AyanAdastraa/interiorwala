import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import prisma from '@/lib/prisma';
import { FadeUp, ImageReveal, SlideIn, LineReveal } from '@/components/ui/Animations';

const fallbackProjects = [
  { id: '1', title: 'The Stillwater Residence', description: 'A harmonious blend of Scandinavian minimalism and Japanese wabi-sabi, this lakeside home celebrates natural light and organic materials.', location: 'Lake Como, Italy', afterImages: ['https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1200'] },
  { id: '2', title: 'Maison Lumière', description: 'Transforming a 19th-century Parisian apartment into a contemporary sanctuary while preserving its architectural heritage.', location: 'Paris, France', afterImages: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200'] },
  { id: '3', title: 'The Glass Pavilion', description: 'A bold commercial space where structural glass meets raw concrete, creating an atmosphere of transparency and trust.', location: 'Tokyo, Japan', afterImages: ['https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=1200'] },
  { id: '4', title: 'Atelier Noir', description: 'A private art collector\'s loft reimagined as a living gallery — where every wall tells a story and every corner invites pause.', location: 'Brooklyn, New York', afterImages: ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200'] },
];

const Projects = async () => {
  let projects = [];
  try {
    projects = await prisma.project.findMany({ orderBy: { createdAt: 'desc' }, take: 4 });
  } catch (error) {
    console.log("Using fallback projects data.");
  }

  if (projects.length === 0) projects = fallbackProjects;

  return (
    <section className="py-32 md:py-40 bg-warm-black text-cream">
      <div className="mx-auto px-6 md:px-16 lg:px-24 max-w-[1600px]">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-6">
          <FadeUp>
            <p className="text-[13px] tracking-[0.3em] uppercase text-accent-text mb-4">Selected Work</p>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-serif leading-[1.05] text-cream">Projects we&apos;re<br />proud of.</h2>
          </FadeUp>
          <FadeUp delay={0.2}>
            <Link href="/projects" className="text-[13px] tracking-[0.15em] uppercase text-cream/60 hover:text-accent transition-colors duration-300 flex items-center gap-3">
              View All Projects
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M1 8H15M15 8L8 1M15 8L8 15" stroke="currentColor" strokeWidth="1.5" /></svg>
            </Link>
          </FadeUp>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          <div className="md:col-span-7">
            <FadeUp>
              <div className="group cursor-pointer">
                <ImageReveal>
                  <div className="relative h-[400px] md:h-[600px] w-full overflow-hidden">
                    <Image src={projects[0].afterImages[0]} alt={projects[0].title} fill sizes="(max-width: 768px) 100vw, 58vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
                  </div>
                </ImageReveal>
                <div className="mt-6 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-2xl md:text-3xl font-serif text-cream group-hover:text-accent transition-colors duration-300 mb-2">{projects[0].title}</h3>
                    <p className="text-cream/50 text-sm max-w-md leading-relaxed">{projects[0].description}</p>
                  </div>
                  <span className="text-[11px] tracking-[0.2em] uppercase text-cream/30 whitespace-nowrap mt-2">{projects[0].location}</span>
                </div>
              </div>
            </FadeUp>
          </div>

          <div className="md:col-span-5 flex flex-col gap-8 lg:gap-12">
            {projects.slice(1, 3).map((project, i) => (
              <FadeUp key={project.id} delay={0.1 + i * 0.15}>
                <div className="group cursor-pointer">
                  <ImageReveal delay={0.1}>
                    <div className="relative h-[250px] md:h-[280px] w-full overflow-hidden">
                      <Image src={project.afterImages[0]} alt={project.title} fill sizes="(max-width: 768px) 100vw, 42vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
                    </div>
                  </ImageReveal>
                  <div className="mt-5">
                    <h3 className="text-xl font-serif text-cream group-hover:text-accent transition-colors duration-300 mb-1">{project.title}</h3>
                    <span className="text-[11px] tracking-[0.2em] uppercase text-cream/30">{project.location}</span>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
