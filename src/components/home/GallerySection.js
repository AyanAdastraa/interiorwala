import React from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';
import dbConnect from '@/lib/mongodb';
import { Gallery } from '@/models';

const GallerySection = async () => {
  let galleryItems = [];
  try {
    await dbConnect();
    const galleryData = await Gallery.find({}).sort({ createdAt: -1 }).limit(4);
    galleryItems = JSON.parse(JSON.stringify(galleryData));
  } catch (error) {
    console.error("Failed to fetch gallery from DB:", error.message);
  }

  // Placeholder fallback
  const displayGallery = galleryItems.length > 0 ? galleryItems : [
    { _id: 1, type: 'video', media_url: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&q=80&w=800' },
    { _id: 2, type: 'image', media_url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800' },
    { _id: 3, type: 'video', media_url: 'https://images.unsplash.com/photo-1600607688969-a5bfcd64bd15?auto=format&fit=crop&q=80&w=800' },
    { _id: 4, type: 'image', media_url: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800' },
  ];

  return (
    <section className="py-24 bg-[#0f0f0f] text-white">
      <div className="container mx-auto px-8 md:px-16 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold font-secondary mb-4">Inspiration Gallery</h2>
          <div className="w-16 h-1 bg-[#d4af37] mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {displayGallery.map((item) => (
            <div key={item._id} className="group relative aspect-square w-full overflow-hidden rounded-xl cursor-pointer">
              <Image 
                src={item.media_url} 
                alt="Gallery Item" 
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-100"
              />
              {item.type === 'video' && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/50 group-hover:bg-[#d4af37] group-hover:border-[#d4af37] transition-all duration-300">
                    <Play className="text-white ml-1" size={20} fill="currentColor" />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
