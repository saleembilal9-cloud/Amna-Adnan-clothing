import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { Currency, Category } from '../types';
import { 
  ShoppingBag, 
  Heart, 
  Search, 
  Menu, 
  X, 
  Globe, 
  ChevronDown,
  PhoneCall,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';

interface HeaderProps {
  activeCategory: Category;
  onSelectCategory: (category: Category) => void;
  currency: Currency;
  onChangeCurrency: (currency: Currency) => void;
  cartItemCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenSearch: () => void;
  onOpenSizeGuide: () => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenAdmin?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeCategory,
  onSelectCategory,
  currency,
  onChangeCurrency,
  cartItemCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onOpenSearch,
  onOpenSizeGuide,
  onNavigateSection,
  onOpenAdmin,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currencyDropdownOpen, setCurrencyDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navCategories: { label: string; category: Category }[] = [
    { label: 'All Collections', category: 'All' },
    { label: 'Lawn 3 Piece', category: 'Lawn 3 Piece' },
    { label: 'Lawn 2 Piece', category: 'Lawn 2 Piece' },
    { label: 'Stitched Kurtas', category: 'Embroidered Kurta' },
    { label: 'Trouser Sets', category: 'Printed Trouser Sets' },
    { label: 'Festive Edit \'26', category: 'Festive Edit' },
  ];

  const handleNavClick = (category: Category) => {
    onSelectCategory(category);
    onNavigateSection('shop-section');
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300">
      {/* Top Announcement Bar */}
      <div className="bg-[#210626] text-[#FAF0FC] text-xs py-2 px-4 border-b border-[#C89E3B]/25">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center text-center sm:text-left gap-1">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-3.5 h-3.5 text-[#E5C687] animate-pulse" />
            <span className="font-sans font-light tracking-wider text-[11px] sm:text-xs text-[#FAF0FC]/95">
              FREE EXPRESS SHIPPING ACROSS PAKISTAN & WORLDWIDE • LAHORE HAUTE ATELIER
            </span>
          </div>

          <div className="flex items-center space-x-3 sm:space-x-4">
            {onOpenAdmin && (
              <button
                onClick={onOpenAdmin}
                className="flex items-center space-x-1.5 bg-[#C89E3B]/20 hover:bg-[#C89E3B] text-[#E5C687] hover:text-[#210626] border border-[#C89E3B]/40 px-2.5 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider transition-all"
                title="Admin Upload & Management Portal"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Admin Login</span>
              </button>
            )}

            <button
              onClick={onOpenSizeGuide}
              className="hover:text-[#E5C687] text-[#FAF0FC]/85 transition-colors font-medium text-[11px] tracking-widest uppercase underline underline-offset-2 hidden xs:inline"
            >
              Size Guide
            </button>
            <span className="text-[#C89E3B]/40">|</span>
            <div className="relative">
              <button
                onClick={() => setCurrencyDropdownOpen(!currencyDropdownOpen)}
                className="flex items-center space-x-1.5 hover:text-white text-[#E5C687] font-mono transition-colors font-bold text-[11px] uppercase bg-[#340B3C] px-2.5 py-0.5 rounded border border-[#C89E3B]/40 shadow-sm"
              >
                <Globe className="w-3 h-3 text-[#E5C687]" />
                <span>{currency}</span>
                <ChevronDown className="w-3 h-3 text-[#E5C687]" />
              </button>

              {currencyDropdownOpen && (
                <div className="absolute right-0 mt-1 w-28 bg-[#340B3C] text-[#FAF0FC] shadow-2xl border border-[#C89E3B]/50 rounded-lg py-1 z-50">
                  {(['PKR', 'USD', 'GBP', 'AED', 'SAR'] as Currency[]).map((curr) => (
                    <button
                      key={curr}
                      onClick={() => {
                        onChangeCurrency(curr);
                        setCurrencyDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 text-xs font-mono hover:bg-[#210626] hover:text-[#E5C687] transition-colors flex items-center justify-between ${
                        currency === curr ? 'bg-[#210626] text-[#E5C687] font-bold' : ''
                      }`}
                    >
                      <span>{curr}</span>
                      {currency === curr && <span className="w-1.5 h-1.5 rounded-full bg-[#E5C687]"></span>}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar Bar */}
      <nav
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-[#29072E]/95 backdrop-blur-md shadow-2xl py-3 border-b border-[#C89E3B]/40 text-[#FAF0FC]'
            : 'bg-gradient-to-r from-[#28072D] via-[#3B0E44] to-[#28072D] py-3.5 border-b border-[#C89E3B]/30 text-[#FAF0FC] shadow-xl'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Left: Mobile Menu Button */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="p-2 text-[#C5A059] hover:text-white transition-colors"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>

          {/* Left / Center Desktop Nav links */}
          <div className="hidden lg:flex items-center space-x-6 text-[11px] font-mono tracking-widest uppercase">
            {navCategories.slice(0, 3).map((item) => (
              <button
                key={item.category}
                onClick={() => handleNavClick(item.category)}
                className={`relative py-1 transition-colors hover:text-[#C5A059] ${
                  activeCategory === item.category
                    ? 'text-[#C5A059] font-bold border-b-2 border-[#C5A059]'
                    : 'text-[#F8F5FB]/85'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Center Logo */}
          <div className="flex-1 lg:flex-initial flex justify-center py-0.5">
            <a href="#" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <Logo variant={isScrolled ? "horizontal" : "stacked"} theme="gold" showTagline={!isScrolled} />
            </a>
          </div>

          {/* Right Desktop Nav links + Action Icons */}
          <div className="flex items-center space-x-3 sm:space-x-5">
            <div className="hidden lg:flex items-center space-x-6 text-[11px] font-mono tracking-widest uppercase mr-2">
              {navCategories.slice(3).map((item) => (
                <button
                  key={item.category}
                  onClick={() => handleNavClick(item.category)}
                  className={`relative py-1 transition-colors hover:text-[#C5A059] ${
                    activeCategory === item.category
                      ? 'text-[#C5A059] font-bold border-b-2 border-[#C5A059]'
                      : 'text-[#F8F5FB]/85'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Action Buttons */}
            <button
              onClick={onOpenSearch}
              className="p-2.5 rounded-full text-[#F8F5FB] hover:text-[#C5A059] hover:bg-[#2D1438] transition-all relative"
              title="Search Collections"
            >
              <Search className="w-5 h-5" />
            </button>

            <button
              onClick={onOpenWishlist}
              className="p-2.5 rounded-full text-[#F8F5FB] hover:text-[#C5A059] hover:bg-[#2D1438] transition-all relative"
              title="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute top-0 right-0 w-4 h-4 bg-[#C5A059] text-[#3D1E4A] text-[10px] font-bold rounded-full flex items-center justify-center shadow-md">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              onClick={onOpenCart}
              className="p-2 text-[#F8F5FB] hover:text-white transition-all relative group flex items-center space-x-2 bg-gradient-to-r from-[#C5A059] to-[#E5C687] text-[#3D1E4A] px-4 py-2 rounded-full shadow-lg hover:brightness-110"
              title="Shopping Cart"
            >
              <ShoppingBag className="w-4 h-4 text-[#3D1E4A]" />
              <span className="text-xs font-mono font-bold uppercase tracking-wider hidden sm:inline">
                Cart
              </span>
              <span className="bg-[#3D1E4A] text-[#F8F5FB] text-[11px] font-extrabold px-2 py-0.5 rounded-full min-w-[20px] text-center shadow-sm">
                {cartItemCount}
              </span>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
            onClick={() => setMobileMenuOpen(false)}
          ></div>

          <div className="relative ml-0 w-4/5 max-w-sm bg-[#2D1438] border-r border-[#9A69B5]/30 h-full shadow-2xl flex flex-col z-10 p-6 overflow-y-auto text-[#F8F5FB]">
            <div className="flex items-center justify-between pb-6 border-b border-[#9A69B5]/20">
              <Logo variant="horizontal" theme="gold" />
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-[#C5A059] hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="py-6 flex flex-col space-y-4">
              <span className="text-[10px] uppercase font-mono font-bold tracking-[0.25em] text-[#C5A059]">
                Lawn Collections
              </span>
              {navCategories.map((item) => (
                <button
                  key={item.category}
                  onClick={() => handleNavClick(item.category)}
                  className={`text-left text-sm font-serif tracking-wider uppercase py-2.5 border-b border-[#3D1E4A] flex items-center justify-between ${
                    activeCategory === item.category
                      ? 'text-[#C5A059] font-bold pl-2 border-l-2 border-l-[#C5A059]'
                      : 'text-[#F8F5FB]/80 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="text-xs text-[#C5A059]">→</span>
                </button>
              ))}

              <div className="pt-4 border-t border-[#3D1E4A] flex flex-col space-y-3">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onNavigateSection('brand-story');
                  }}
                  className="text-left text-xs uppercase tracking-widest font-mono text-[#C5A059]"
                >
                  The Amna Adnan Heritage
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onNavigateSection('lookbook');
                  }}
                  className="text-left text-xs uppercase tracking-widest font-mono text-[#F8F5FB]/80"
                >
                  Lookbook Gallery
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenSizeGuide();
                  }}
                  className="text-left text-xs uppercase tracking-widest font-mono text-[#C5A059]"
                >
                  Pakistani Tailoring Vault
                </button>
                {onOpenAdmin && (
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenAdmin();
                    }}
                    className="text-left text-xs uppercase tracking-widest font-mono font-bold text-[#E5C687] flex items-center space-x-1.5 bg-[#3A0C3E] px-3 py-2 rounded-lg border border-[#C89E3B]/40"
                  >
                    <ShieldCheck className="w-4 h-4 text-[#E5C687]" />
                    <span>Atelier Admin Login</span>
                  </button>
                )}
              </div>
            </div>

            <div className="mt-auto pt-6 border-t border-[#3D1E4A] text-xs text-[#F8F5FB]/70 space-y-2">
              <p className="flex items-center gap-2 text-[#C5A059]">
                <PhoneCall className="w-3.5 h-3.5" />
                WhatsApp Atelier: +92 300 8492026
              </p>
              <p className="text-[11px] text-gray-300">
                Lahore Flagship • MM Alam Road, Gulberg III
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
