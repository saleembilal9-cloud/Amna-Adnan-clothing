import React, { useState, useMemo } from 'react';
import { Product, Category, Currency, StitchingType } from '../types';
import { ProductCard } from './ProductCard';
import { Filter, SlidersHorizontal, ArrowUpDown, Sparkles } from 'lucide-react';

interface ProductGridProps {
  products: Product[];
  activeCategory: Category;
  onSelectCategory: (category: Category) => void;
  currency: Currency;
  wishlistIds: string[];
  onToggleWishlist: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  searchQuery?: string;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  activeCategory,
  onSelectCategory,
  currency,
  wishlistIds,
  onToggleWishlist,
  onQuickView,
  onAddToCart,
  searchQuery = '',
}) => {
  const [stitchingFilter, setStitchingFilter] = useState<'all' | StitchingType>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');

  const categories: Category[] = [
    'All',
    'Lawn 3 Piece',
    'Lawn 2 Piece',
    'Embroidered Kurta',
    'Printed Trouser Sets',
    'Festive Edit',
    'Luxury Chiffon',
  ];

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Category filter
        if (activeCategory !== 'All' && p.category !== activeCategory) {
          return false;
        }
        // Search query filter
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchName = p.name.toLowerCase().includes(q);
          const matchCode = p.code.toLowerCase().includes(q);
          const matchCat = p.category.toLowerCase().includes(q);
          const matchDesc = p.description.toLowerCase().includes(q);
          if (!matchName && !matchCode && !matchCat && !matchDesc) return false;
        }
        // Stitching filter
        if (stitchingFilter === 'unstitched' && !p.stitchingOptions.unstitchedAvailable) return false;
        if (stitchingFilter === 'stitched' && !p.stitchingOptions.stitchedAvailable) return false;

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.pricePKR - b.pricePKR;
        if (sortBy === 'price-desc') return b.pricePKR - a.pricePKR;
        if (sortBy === 'rating') return b.rating - a.rating;
        return 0; // featured default
      });
  }, [products, activeCategory, searchQuery, stitchingFilter, sortBy]);

  return (
    <section id="shop-section" className="py-16 sm:py-20 bg-[#F8F5FB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#E1D4E8] pb-6 gap-4">
          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-[#C5A059] text-xs font-mono font-bold tracking-[0.25em] uppercase">
              <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>THE ATELIER CATALOG</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif text-[#3D1E4A] font-extrabold">
              {activeCategory === 'All' ? 'Complete Haute Couture Collection' : activeCategory}
            </h2>
            <p className="text-xs text-[#594263] font-sans font-light">
              Showing {filteredProducts.length} handcrafted Pakistani ensembles
            </p>
          </div>

          {/* Sort Controls */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2 bg-white border border-[#E1D4E8] px-3.5 py-2 rounded-xl text-xs shadow-sm">
              <ArrowUpDown className="w-3.5 h-3.5 text-[#3D1E4A]" />
              <span className="font-mono font-medium uppercase tracking-wider text-[#3D1E4A] hidden sm:inline">
                Sort By:
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-transparent text-[#3D1E4A] font-mono font-bold focus:outline-none cursor-pointer"
              >
                <option value="featured">Featured / Bestsellers</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Customer Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Categories Tab Bar */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-3 scrollbar-none border-b border-[#E1D4E8]">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => onSelectCategory(cat)}
              className={`px-4 py-2.5 text-xs font-mono font-bold uppercase tracking-[0.18em] transition-all duration-300 whitespace-nowrap rounded-lg ${
                activeCategory === cat
                  ? 'bg-[#3D1E4A] text-white border border-[#3D1E4A] shadow-md'
                  : 'bg-white text-[#3D1E4A] hover:bg-[#EFE8F4] border border-[#E1D4E8]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Secondary Filter Pill: Stitching Option */}
        <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-xl border border-[#E1D4E8] shadow-sm text-xs">
          <div className="flex items-center space-x-3">
            <SlidersHorizontal className="w-4 h-4 text-[#3D1E4A]" />
            <span className="font-mono font-bold uppercase tracking-wider text-[#3D1E4A]">
              Stitching Filter:
            </span>
            <div className="flex space-x-2">
              <button
                onClick={() => setStitchingFilter('all')}
                className={`px-3 py-1 rounded-full text-[11px] font-mono font-bold transition-all ${
                  stitchingFilter === 'all'
                    ? 'bg-[#3D1E4A] text-white shadow-md'
                    : 'bg-[#EFE8F4] text-[#3D1E4A] border border-[#E1D4E8]'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setStitchingFilter('unstitched')}
                className={`px-3 py-1 rounded-full text-[11px] font-mono font-bold transition-all ${
                  stitchingFilter === 'unstitched'
                    ? 'bg-[#3D1E4A] text-white shadow-md'
                    : 'bg-[#EFE8F4] text-[#3D1E4A] border border-[#E1D4E8]'
                }`}
              >
                Unstitched Fabric
              </button>
              <button
                onClick={() => setStitchingFilter('stitched')}
                className={`px-3 py-1 rounded-full text-[11px] font-mono font-bold transition-all ${
                  stitchingFilter === 'stitched'
                    ? 'bg-[#3D1E4A] text-white shadow-md'
                    : 'bg-[#EFE8F4] text-[#3D1E4A] border border-[#E1D4E8]'
                }`}
              >
                Ready to Wear Stitched
              </button>
            </div>
          </div>

          {(stitchingFilter !== 'all' || activeCategory !== 'All' || searchQuery) && (
            <button
              onClick={() => {
                onSelectCategory('All');
                setStitchingFilter('all');
              }}
              className="text-[11px] text-[#C5A059] font-bold uppercase tracking-wider underline hover:text-[#3D1E4A]"
            >
              Reset Filters
            </button>
          )}
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                currency={currency}
                isWishlisted={wishlistIds.includes(product.id)}
                onToggleWishlist={onToggleWishlist}
                onQuickView={onQuickView}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 space-y-4 bg-white border border-dashed border-[#C5A059] rounded-2xl p-8">
            <Filter className="w-10 h-10 text-[#C5A059] mx-auto opacity-60" />
            <h3 className="font-serif text-2xl text-[#3D1E4A]">No Matching Ensembles Found</h3>
            <p className="text-xs text-[#594263] font-sans max-w-md mx-auto">
              We couldn't find any designs matching your filter criteria. Try resetting your search or exploring our 3 Piece collection.
            </p>
            <button
              onClick={() => {
                onSelectCategory('All');
                setStitchingFilter('all');
              }}
              className="px-6 py-2.5 bg-[#3D1E4A] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#C5A059] hover:text-[#3D1E4A] transition-colors rounded-xl shadow-md"
            >
              View All Collection
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
