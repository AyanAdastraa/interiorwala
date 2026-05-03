export const dynamic = 'force-dynamic';
import React from 'react';
import Image from 'next/image';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import prisma from '@/lib/prisma';
import { FadeUp, LineReveal, StaggerContainer, StaggerItem } from '@/components/ui/Animations';

export default async function GalleryPage() {
  let galleryItems = [];
  try {
    galleryItems = await prisma.gallery.findMany({ orderBy: { createdAt: 'desc' } });
  } catch (error) {
    console.log("Using fallback gallery data.");
  }

  if (galleryItems.length === 0) {
    galleryItems = [
      { id: '1', title: 'Morning Light', mediaUrl: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800', type: 'image' },
      { id: '2', title: 'Raw Concrete', mediaUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800', type: 'image' },
      { id: '3', title: 'Wabi-Sabi', mediaUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800', type: 'image' },
      { id: '4', title: 'Negative Space', mediaUrl: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=800', type: 'image' },
      { id: '5', title: 'Patina', mediaUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800', type: 'image' },
      { id: '6', title: 'Soft Volume', mediaUrl: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&q=80&w=800', type: 'image' },
      { id: '7', title: 'Material Study', mediaUrl: 'https://images.unsplash.com/photo-1556912173-3bb406ef7e77?auto=format&fit=crop&q=80&w=800', type: 'image' },
      { id: '8', title: 'Silence', mediaUrl: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&q=80&w=800', type: 'image' },
    ];
  }

  return (
    <div className="bg-cream min-h-screen">
      <Navbar />
      <main>
        <section className="pt-32 pb-24 md:pt-40 md:pb-32">
          <div className="mx-auto px-6 md:px-16 lg:px-24 max-w-[1600px]">
            <FadeUp className="mb-20 max-w-3xl">
              <p className="text-[13px] tracking-[0.3em] uppercase text-accent-text mb-6">Gallery</p>
              <h1 className="text-5xl md:text-7xl font-serif leading-[1.05]">Moments of<br />material truth.</h1>
            </FadeUp>
            <LineReveal className="mb-16" />
            <StaggerContainer className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
              {galleryItems.map((item, i) => (
                <StaggerItem key={item.id} className="break-inside-avoid group cursor-pointer">
                  <div className="relative w-full overflow-hidden" style={{ aspectRatio: i % 3 === 0 ? '3/4' : i % 3 === 1 ? '1/1' : '4/3' }}>
                    <Image src={item.mediaUrl} alt={item.title || "Gallery image"} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
                    <div className="absolute inset-0 bg-warm-black/0 group-hover:bg-warm-black/20 transition-colors duration-500" />
                    {item.title && (
                      <div className="absolute bottom-0 left-0 w-full p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                        <p className="text-cream text-lg font-serif">{item.title}</p>
                      </div>
                    )}
                  </div>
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
