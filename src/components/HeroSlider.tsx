import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import heroBannerImg from '../assets/images/hero_lawn_banner_1784765810282.jpg';
import lookbookImg1 from '../assets/images/lawn_lookbook_1_1784765827152.jpg';

interface HeroSliderProps {
  onShopClick: () => void;
  onExploreStitched: () => void;
}

export const HeroSlider: React.FC<HeroSliderProps> = ({ onShopClick, onExploreStitched }) => {
  const slides = [
    {
      id: 'slide-1',
      title: 'WHERE TRADITION MEETS ELEGANCE',
      subtitle: 'Festive Lawn Collection \'26',
      description: 'Hand-sculpted tilla embroidery on high-thread-count Pakistani Swiss lawn. Tailored for timeless grace and effortless luxury.',
      image: heroBannerImg,
      badge: 'NEW ARRIVALS 2026',
      primaryBtn: 'Shop Lawn Collection',
      secondaryBtn: 'Explore 3-Piece Sets',
    },
    {
      id: 'slide-2',
      title: 'THE MODERN STITCHED EDIT',
      subtitle: 'Ready-to-Wear Kurta & Trouser Sets',
      description: 'Scalloped hem Organza borders, pearl bead necklines, and tailor-fitted cigarette pants designed for the contemporary woman.',
      image: lookbookImg1,
      badge: 'BOUTIQUE FIT',
      primaryBtn: 'View Stitched Suits',
      secondaryBtn: 'Custom Size Guide',
    },
    {
      id: 'slide-3',
      title: 'CHIKANKARI & SILK DUPATTAS',
      subtitle: 'Summer Soirée Edit',
      description: 'Soft pastel hues, lightweight breathable lawn weave, and pure Bamberg chiffon & digital silk dupattas.',
      image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1920&auto=format&fit=crop',
      badge: 'EXCLUSIVE DESIGN',
      primaryBtn: 'Explore Festive Edit',
      secondaryBtn: 'View Lookbook',
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const slide = slides[currentSlide];

  return (
    <section className="relative w-full h-[82vh] min-h-[580px] max-h-[820px] bg-[#2C2421] overflow-hidden">
      {/* Background Slides */}
      {slides.map((item, idx) => (
        <div
          key={item.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover object-center scale-105 transition-transform duration-10000 ease-out"
            referrerPolicy="no-referrer"
          />
          {/* Elegant Royal Purple & Gold Vignette Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#2D1438]/90 via-[#3D1E4A]/60 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#2D1438] via-transparent to-black/30"></div>
        </div>
      ))}

      {/* Content Overlay */}
      <div className="relative z-20 max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center">
        <div className="max-w-2xl text-white space-y-6">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#EFE8F4]/15 backdrop-blur-md border border-[#C5A059]/50 text-[#F5E6AB]">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
            <span className="text-[10px] sm:text-xs font-sans font-medium tracking-[0.25em] uppercase">
              {slide.badge}
            </span>
          </div>

          {/* Subtitle */}
          <p className="text-[#C5A059] font-serif italic text-lg sm:text-2xl tracking-wide">
            {slide.subtitle}
          </p>

          {/* Title */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif tracking-tight leading-[1.08] text-[#F8F5FB]">
            {slide.title}
          </h1>

          {/* Description */}
          <p className="text-sm sm:text-base text-[#F8F5FB]/85 font-sans font-light max-w-xl leading-relaxed">
            {slide.description}
          </p>

          {/* CTAs */}
          <div className="pt-2 flex flex-col sm:flex-row gap-4">
            <button
              onClick={onShopClick}
              className="group relative inline-flex items-center justify-center px-8 py-4 bg-[#C5A059] text-[#3D1E4A] font-sans text-xs font-bold uppercase tracking-[0.2em] rounded-xl shadow-xl hover:bg-[#F5E6AB] transition-all duration-300 overflow-hidden"
            >
              <span className="relative z-10 flex items-center space-x-2">
                <span>{slide.primaryBtn}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </button>

            <button
              onClick={onExploreStitched}
              className="inline-flex items-center justify-center px-8 py-4 border border-[#F8F5FB]/40 text-[#F8F5FB] font-sans text-xs font-medium uppercase tracking-[0.2em] hover:bg-[#F8F5FB] hover:text-[#3D1E4A] transition-all duration-300 backdrop-blur-sm rounded-xl"
            >
              {slide.secondaryBtn}
            </button>
          </div>
        </div>
      </div>

      {/* Slider Controls */}
      <div className="absolute bottom-8 right-6 sm:right-12 z-30 flex items-center space-x-3">
        <button
          onClick={handlePrev}
          className="p-3 rounded-full bg-[#FAF0F2]/10 backdrop-blur-md border border-[#C5A059]/40 text-white hover:bg-[#C5A059] hover:text-[#4A1224] transition-all"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Progress Dots */}
        <div className="flex space-x-2 px-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-1.5 transition-all duration-500 rounded-full ${
                index === currentSlide
                  ? 'w-8 bg-[#C5A059]'
                  : 'w-2 bg-white/40 hover:bg-white/70'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        <button
          onClick={handleNext}
          className="p-3 rounded-full bg-[#FAF0F2]/10 backdrop-blur-md border border-[#C5A059]/40 text-white hover:bg-[#C5A059] hover:text-[#4A1224] transition-all"
          aria-label="Next slide"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Bottom Gold Hairline Accent */}
      <div className="absolute bottom-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#C5A059] to-transparent z-30"></div>
    </section>
  );
};
