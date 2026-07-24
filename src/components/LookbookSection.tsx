import React, { useState } from 'react';
import { Instagram, Sparkles, ShoppingBag } from 'lucide-react';
import heroBannerImg from '../assets/images/hero_lawn_banner_1784765810282.jpg';
import lookbookImg1 from '../assets/images/lawn_lookbook_1_1784765827152.jpg';
import lookbookImg2 from '../assets/images/lawn_lookbook_2_1784765840352.jpg';
import saffronLawnImg from '../assets/images/saffron_lawn_model_1784807393776.jpg';
import luxuryChiffonImg from '../assets/images/luxury_chiffon_model_1784807410891.jpg';

interface LookbookSectionProps {
  onShopProduct: () => void;
}

export const LookbookSection: React.FC<LookbookSectionProps> = ({ onShopProduct }) => {
  const galleryItems = [
    {
      id: 'look-1',
      title: '#AmnaAdnanCouture in Lahore Courtyard',
      handle: '@amnaadnanofficial',
      image: heroBannerImg,
      likes: '4.8k',
      suitName: 'Gul-e-Rana 3-Piece',
    },
    {
      id: 'look-2',
      title: 'Mehendi Green Stitched Grace',
      handle: '@amnaadnanofficial',
      image: lookbookImg1,
      likes: '3.9k',
      suitName: 'Mehrunisa Stitched Set',
    },
    {
      id: 'look-3',
      title: 'Detail Spotlight: Organza Embroidery',
      handle: '@amnaadnanofficial',
      image: lookbookImg2,
      likes: '5.2k',
      suitName: 'Festive Organza Border',
    },
    {
      id: 'look-4',
      title: 'Saffron Everyday Glamour',
      handle: '@amnaadnanofficial',
      image: saffronLawnImg,
      likes: '6.1k',
      suitName: 'Noor-e-Aftab Saffron Set',
    },
    {
      id: 'look-5',
      title: 'Chikankari Morning Breeze',
      handle: '@amnaadnanofficial',
      image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop',
      likes: '4.1k',
      suitName: 'Zahra Chikankari Kurta',
    },
    {
      id: 'look-6',
      title: 'Plum Silk Dupatta & Luxury Chiffon',
      handle: '@amnaadnanofficial',
      image: luxuryChiffonImg,
      likes: '3.4k',
      suitName: 'Shehnai Luxury 3-Piece',
    },
  ];

  return (
    <section id="lookbook" className="py-16 bg-[#F8F5FB] border-b border-[#E1D4E8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center space-x-2 text-[#C5A059] text-xs font-mono font-bold tracking-[0.3em] uppercase">
            <Instagram className="w-4 h-4 text-[#C5A059]" />
            <span>INSTAGRAM EDITORIAL SHOWCASE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif text-[#3D1E4A] font-extrabold">
            #AmnaAdnanWomen Lookbook
          </h2>
          <p className="text-xs sm:text-sm text-[#594263] font-sans">
            Tag @amnaadnanofficial on Instagram to be featured in our luxury style showcase.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              onClick={onShopProduct}
              className="group relative aspect-[3/4] overflow-hidden rounded-xl bg-white cursor-pointer border border-[#E1D4E8] hover:border-[#3D1E4A] transition-all duration-300 shadow-sm hover:shadow-xl"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out opacity-95"
                referrerPolicy="no-referrer"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-[#3D1E4A]/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex flex-col justify-between text-white text-center">
                <div className="flex justify-end">
                  <Instagram className="w-4 h-4 text-[#C5A059]" />
                </div>

                <div className="space-y-1">
                  <p className="font-serif text-sm text-[#F8F5FB] font-semibold">
                    {item.suitName}
                  </p>
                  <p className="text-[10px] text-[#C5A059] font-sans">♥ {item.likes} Likes</p>
                </div>

                <button className="py-1.5 px-3 bg-[#C5A059] text-[#3D1E4A] text-[10px] font-bold uppercase tracking-wider hover:bg-white transition-colors rounded-lg">
                  Shop This Look
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
