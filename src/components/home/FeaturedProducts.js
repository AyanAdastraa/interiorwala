import React from 'react';
import Image from 'next/image';
import dbConnect from '@/lib/mongodb';
import { Product } from '@/models';

const FeaturedProducts = async () => {
  let products = [];
  try {
    await dbConnect();
    const productsData = await Product.find({}).sort({ createdAt: -1 }).limit(4);
    products = JSON.parse(JSON.stringify(productsData));
  } catch (error) {
    console.error("Failed to fetch products from DB:", error.message);
  }

  // Fallback if no products exist yet or DB fails
  const displayProducts = products.length > 0 ? products : [
    { _id: 1, name: 'Matte Black Rain Shower', category: 'Bathroom Fittings', images: ['https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800'] },
    { _id: 2, name: 'Carrara Marble Basin', category: 'Basins', images: ['https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&q=80&w=800'] },
    { _id: 3, name: 'Brushed Gold Faucet', category: 'Bathroom Fittings', images: ['https://images.unsplash.com/photo-1585058177052-7935cd61c94d?auto=format&fit=crop&q=80&w=800'] },
    { _id: 4, name: 'Geometric Wall Tiles', category: 'Tiles', images: ['https://images.unsplash.com/photo-1523413363574-c30aa1c2a516?auto=format&fit=crop&q=80&w=800'] },
  ];

  return (
    <section className="py-24 bg-[#0f0f0f] text-white">
      <div className="container mx-auto px-8 md:px-16 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold font-secondary mb-4">Featured Products</h2>
            <div className="w-16 h-1 bg-[#d4af37] rounded-full"></div>
          </div>
          <button className="border border-white/30 hover:border-white text-white px-6 py-2 rounded-full text-sm transition-colors duration-300">
            View All Products
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayProducts.map((product) => (
            <div key={product._id} className="group cursor-pointer">
              <div className="relative h-80 w-full overflow-hidden rounded-xl mb-4 bg-white/5">
                <Image 
                  src={product.images[0] || 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800'} 
                  alt={product.name} 
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                />
              </div>
              <h3 className="font-semibold text-lg">{product.name}</h3>
              <p className="text-gray-400 text-sm">{product.category}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
