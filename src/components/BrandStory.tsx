import React from 'react';
import { Sparkles, Feather, ShieldCheck, HeartHandshake } from 'lucide-react';
import lookbookImg2 from '../assets/images/lawn_lookbook_2_1784765840352.jpg';

interface BrandStoryProps {
  onExploreClick: () => void;
}

export const BrandStory: React.FC<BrandStoryProps> = ({ onExploreClick }) => {
  return (
    <section id="brand-story" className="py-16 sm:py-24 bg-[#3D1E4A] text-[#F8F5FB] relative overflow-hidden border-y border-[#9A69B5]/30">
      {/* Background Subtle Pattern */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#C5A059_1px,transparent_1px)] [background-size:20px_20px]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-16 items-center">
          {/* Left Column: Story Narrative */}
          <div className="space-y-5">
            <div className="inline-flex items-center space-x-2 text-[#C5A059] text-xs font-mono font-bold tracking-[0.3em] uppercase">
              <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>THE HERITAGE ATELIER</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-serif tracking-tight leading-tight text-[#F8F5FB]">
              Crafted with Passion. Woven with Pakistani Soul.
            </h2>

            <div className="w-16 h-0.5 bg-[#C5A059]"></div>

            <div className="space-y-3 text-xs sm:text-sm font-sans font-light leading-relaxed text-[#F8F5FB]/90">
              <p>
                Founded in Lahore, <strong className="text-[#C5A059]">Amna Adnan</strong> re-imagines centuries-old chikankari embroidery, resham threadwork, and gold tilla motifs through a modern haute couture fashion lens.
              </p>
              <p>
                Every ensemble is crafted with featherweight cotton and silk fabrics, individually tailored by master couturiers in our Lahore atelier.
              </p>
            </div>

            {/* Core Craftsmanship Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-3 border-t border-[#9A69B5]/30">
              <div className="space-y-1 p-3.5 rounded-xl bg-[#2D1438] border border-[#9A69B5]/30">
                <Feather className="w-4 h-4 text-[#C5A059]" />
                <h4 className="font-serif font-bold text-xs text-[#F8F5FB]">Luxury Yarns</h4>
                <p className="text-[10px] text-[#F8F5FB]/75">Featherweight cotton comfort.</p>
              </div>

              <div className="space-y-1 p-3.5 rounded-xl bg-[#2D1438] border border-[#9A69B5]/30">
                <ShieldCheck className="w-4 h-4 text-[#C5A059]" />
                <h4 className="font-serif font-bold text-xs text-[#F8F5FB]">Artisanal Embroidery</h4>
                <p className="text-[10px] text-[#F8F5FB]/75">Hand-rendered tilla & organza.</p>
              </div>

              <div className="space-y-1 p-3.5 rounded-xl bg-[#2D1438] border border-[#9A69B5]/30">
                <HeartHandshake className="w-4 h-4 text-[#C5A059]" />
                <h4 className="font-serif font-bold text-xs text-[#F8F5FB]">Boutique Tailoring</h4>
                <p className="text-[10px] text-[#F8F5FB]/75">Custom bespoke fitting.</p>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={onExploreClick}
                className="px-8 py-3.5 bg-[#C5A059] text-[#3D1E4A] rounded-xl font-serif text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#E5C687] transition-all duration-300 shadow-xl"
              >
                Shop The Atelier Collection
              </button>
            </div>
          </div>

          {/* Right Column: Visual Craft Image Showcase */}
          <div className="relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <img
                src={lookbookImg2}
                alt="Amna Adnan Embroidery Craftsmanship"
                className="w-full h-[440px] object-cover shadow-2xl rounded-2xl border-2 border-[#9A69B5]/60"
                referrerPolicy="no-referrer"
              />

              {/* Floating Stat Badge */}
              <div className="absolute -bottom-6 -left-6 bg-[#2D1438]/95 backdrop-blur-md text-[#F8F5FB] p-5 rounded-2xl shadow-2xl border border-[#C5A059] max-w-xs space-y-1 hidden sm:block">
                <p className="font-serif text-2xl font-bold text-[#C5A059]">100,000+</p>
                <p className="text-[10px] font-mono uppercase tracking-widest font-bold text-[#F8F5FB]/80">
                  Ensembles Delivered Worldwide
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

