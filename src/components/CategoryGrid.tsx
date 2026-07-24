import React from 'react';
import { Category } from '../types';
import heroBannerImg from '../assets/images/hero_lawn_banner_1784765810282.jpg';
import lookbookImg1 from '../assets/images/lawn_lookbook_1_1784765827152.jpg';
import lookbookImg2 from '../assets/images/lawn_lookbook_2_1784765840352.jpg';
import saffronLawnImg from '../assets/images/saffron_lawn_model_1784807393776.jpg';
import luxuryChiffonImg from '../assets/images/luxury_chiffon_model_1784807410891.jpg';

interface CategoryGridProps {
  onSelectCategory: (category: Category) => void;
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({ onSelectCategory }) => {
  const categoriesList: {
    title: Category;
    subtitle: string;
    image: string;
    tag: string;
    itemCount: string;
  }[] = [
    {
      title: 'Lawn 3 Piece',
      subtitle: 'Shirt, Trouser & Organza Dupatta',
      image: heroBannerImg,
      tag: 'Bestseller',
      itemCount: '24 Designs',
    },
    {
      title: 'Lawn 2 Piece',
      subtitle: 'Kurta & Tailored Trouser Sets',
      image: lookbookImg1,
      tag: 'Stitched / Unstitched',
      itemCount: '18 Designs',
    },
    {
      title: 'Embroidered Kurta',
      subtitle: 'Chikankari & Lucknowi Motif Shirts',
      image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop',
      tag: 'Ready To Wear',
      itemCount: '15 Styles',
    },
    {
      title: 'Printed Trouser Sets',
      subtitle: 'Daily Lightweight Cotton',
      image: saffronLawnImg,
      tag: 'Summer Essentials',
      itemCount: '12 Styles',
    },
    {
      title: 'Festive Edit',
      subtitle: 'Tilla & Sequin Embellishments',
      image: lookbookImg2,
      tag: 'Royale Edit',
      itemCount: '16 Designs',
    },
    {
      title: 'Luxury Chiffon',
      subtitle: 'Crinkled Chiffon & Silk Dupattas',
      image: luxuryChiffonImg,
      tag: 'Luxury Evening',
      itemCount: '10 Designs',
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-[#F8F5FB] border-y border-[#E1D4E8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <span className="text-[11px] font-mono font-bold tracking-[0.3em] uppercase text-[#C5A059]">
            DISCOVER THE ATELIER
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif text-[#3D1E4A] tracking-tight font-extrabold">
            Curated Couture Collections
          </h2>
          <div className="w-16 h-0.5 bg-[#C5A059] mx-auto mt-2"></div>
          <p className="text-xs sm:text-sm text-[#594263] font-sans font-light">
            Explore handcrafted unstitched fabrics or ready-to-wear stitched kurta sets tailored for every occasion.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {categoriesList.map((item) => (
            <div
              key={item.title}
              onClick={() => onSelectCategory(item.title)}
              className="group relative h-[360px] sm:h-[380px] rounded-2xl overflow-hidden cursor-pointer bg-white shadow-md border border-[#E1D4E8] transition-all duration-500 hover:border-[#3D1E4A] hover:shadow-2xl hover:-translate-y-1"
            >
              {/* Background Image */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out opacity-90"
                referrerPolicy="no-referrer"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#2D1438] via-[#2D1438]/40 to-transparent transition-opacity duration-300 group-hover:opacity-95"></div>

              {/* Top Tag Badge */}
              <div className="absolute top-4 left-4 z-10 flex items-center justify-between w-[calc(100%-2rem)]">
                <span className="text-[10px] font-mono font-bold tracking-[0.2em] uppercase bg-[#3D1E4A] text-[#C5A059] px-3 py-1 border border-[#9A69B5]/40 shadow-md rounded-lg">
                  {item.tag}
                </span>
                <span className="text-[10px] font-mono font-medium text-white bg-black/60 backdrop-blur-md px-2.5 py-1 border border-white/20 rounded-lg">
                  {item.itemCount}
                </span>
              </div>

              {/* Card Content at Bottom */}
              <div className="absolute bottom-0 inset-x-0 p-6 z-10 space-y-1.5 text-white transform transition-transform duration-300">
                <p className="text-[#C5A059] text-xs font-serif italic tracking-wide">
                  {item.subtitle}
                </p>
                <h3 className="text-2xl font-serif tracking-wider text-white group-hover:text-[#E5C687] transition-colors font-bold">
                  {item.title}
                </h3>
                <div className="pt-1 flex items-center text-xs font-mono font-bold tracking-[0.2em] uppercase text-[#C5A059] group-hover:text-white transition-colors">
                  <span>Explore Edit</span>
                  <span className="ml-2 transform group-hover:translate-x-2 transition-transform">→</span>
                </div>
              </div>

              {/* Hover Gold Frame Border Effect */}
              <div className="absolute inset-3 border border-[#C5A059]/0 group-hover:border-[#C5A059]/80 transition-all duration-500 pointer-events-none rounded-xl"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
