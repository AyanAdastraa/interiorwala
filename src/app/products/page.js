export const dynamic = 'force-dynamic';
import React from 'react';
import Image from 'next/image';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import prisma from '@/lib/prisma';
import { FadeUp, LineReveal, StaggerContainer, StaggerItem } from '@/components/ui/Animations';

export default async function ProductsPage() {
  let products = [];
  try {
    products = await prisma.product.findMany({ orderBy: { createdAt: 'desc' } });
  } catch (error) {
    console.log("Using fallback products data.");
  }

  if (products.length === 0) {
    products = [
      { id: '1', name: 'The Arc Chair', category: 'Seating', price: 2400, images: ['https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&q=80&w=800'] },
      { id: '2', name: 'Elm Dining Table', category: 'Tables', price: 3800, images: ['https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&q=80&w=800'] },
      { id: '3', name: 'Orion Pendant', category: 'Lighting', price: 890, images: ['https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&q=80&w=800'] },
      { id: '4', name: 'Linen Cloud Sofa', category: 'Seating', price: 5200, images: ['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=800'] },
      { id: '5', name: 'Terra Vessel', category: 'Objects', price: 340, images: ['https://images.unsplash.com/photo-1612152605347-f93296cb657d?auto=format&fit=crop&q=80&w=800'] },
      { id: '6', name: 'Horizon Canvas', category: 'Art', price: 1200, images: ['https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&q=80&w=800'] },
    ];
  }

  return (
    <div className="bg-cream min-h-screen">
      <Navbar />
      <main>
        <section className="pt-32 pb-24 md:pt-40 md:pb-32">
          <div className="mx-auto px-6 md:px-16 lg:px-24 max-w-[1600px]">
            <FadeUp className="mb-20 max-w-3xl">
              <p className="text-[13px] tracking-[0.3em] uppercase text-accent-text mb-6">Collection</p>
              <h1 className="text-5xl md:text-7xl font-serif leading-[1.05]">Objects of<br />quiet beauty.</h1>
            </FadeUp>
            <LineReveal className="mb-16" />
            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
              {products.map((product) => (
                <StaggerItem key={product.id} className="group cursor-pointer">
                  <div className="relative h-[300px] md:h-[480px] w-full overflow-hidden mb-6 bg-warm-light/30">
                    <Image src={product.images[0]} alt={product.name} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
                  </div>
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-[11px] tracking-[0.2em] uppercase text-accent-text mb-1">{product.category}</p>
                      <h3 className="text-xl font-serif group-hover:text-accent transition-colors duration-300">{product.name}</h3>
                    </div>
                    {product.price && <p className="text-warm-gray text-sm font-light mt-4">${product.price.toLocaleString()}</p>}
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
