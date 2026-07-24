import React, { useState } from 'react';
import { Product, Currency } from '../types';
import { formatPrice } from '../utils/formatters';
import { Heart, Eye, ShoppingBag, Star, Check } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  currency: Currency;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  currency,
  isWishlisted,
  onToggleWishlist,
  onQuickView,
  onAddToCart,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [addedAnimation, setAddedAnimation] = useState(false);

  const handleAddCartClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1500);
  };

  return (
    <div
      className="group relative bg-white border border-[#E8DFD1] hover:border-[#3B0A1E] transition-all duration-300 flex flex-col h-full overflow-hidden shadow-lg hover:shadow-2xl rounded-2xl"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Top Badges Overlay */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5 items-start">
        {product.isNew && (
          <span className="text-[9px] font-mono font-bold tracking-[0.2em] uppercase bg-[#3D1E4A] text-[#C5A059] px-2.5 py-1 shadow-md rounded-lg border border-[#9A69B5]/40">
            NEW ARRIVAL
          </span>
        )}
        {product.isBestseller && (
          <span className="text-[9px] font-mono font-bold tracking-[0.2em] uppercase bg-[#C5A059] text-[#3D1E4A] px-2.5 py-1 shadow-md rounded-lg">
            BESTSELLER
          </span>
        )}
      </div>

      {/* Top Right Wishlist Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onToggleWishlist(product);
        }}
        className={`absolute top-3 right-3 z-20 p-2.5 rounded-full transition-all duration-300 backdrop-blur-md ${
          isWishlisted
            ? 'bg-[#3D1E4A] text-[#C5A059] shadow-lg border border-[#C5A059]'
            : 'bg-white/85 text-[#3D1E4A] hover:bg-[#3D1E4A] hover:text-[#C5A059] border border-[#E1D4E8] shadow-sm'
        }`}
        title={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
        aria-label="Wishlist"
      >
        <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current text-[#C5A059]' : ''}`} />
      </button>

      {/* Image Area with Hover Image Swap */}
      <div
        className="relative w-full aspect-[3/4] bg-[#F8F5FB] overflow-hidden cursor-pointer"
        onClick={() => onQuickView(product)}
      >
        <img
          src={isHovered ? product.secondaryImage || product.primaryImage : product.primaryImage}
          alt={product.name}
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          referrerPolicy="no-referrer"
        />

        {/* Quick View & Options Overlay */}
        <div
          className={`absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-[#3D1E4A]/95 via-[#3D1E4A]/60 to-transparent transition-all duration-300 flex flex-col space-y-1.5 ${
            isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
          }`}
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="w-full py-2.5 bg-[#C5A059] hover:bg-[#E5C687] text-[#3D1E4A] font-mono text-xs font-bold uppercase tracking-[0.15em] transition-colors flex items-center justify-center space-x-2 shadow-xl rounded-lg"
          >
            <Eye className="w-3.5 h-3.5 text-[#3D1E4A]" />
            <span>Custom Fitting & Sizes</span>
          </button>
        </div>
      </div>

      {/* Product Information */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px] text-[#594263] font-mono tracking-wider uppercase">
            <span>{product.category}</span>
            <span className="text-[#3D1E4A] font-mono font-bold">{product.code}</span>
          </div>

          <h3
            onClick={() => onQuickView(product)}
            className="font-serif text-base font-bold text-[#3D1E4A] group-hover:text-[#C5A059] transition-colors line-clamp-1 cursor-pointer"
          >
            {product.name}
          </h3>

          <p className="text-[11px] text-[#594263] line-clamp-1 font-sans font-light">
            {product.fabricDetails.shirt}
          </p>

          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center space-x-1 text-xs text-[#C5A059]">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3 h-3 ${
                      i < Math.floor(product.rating)
                        ? 'fill-[#C5A059] text-[#C5A059]'
                        : 'text-[#C5A059]/30'
                    }`}
                  />
                ))}
              </div>
              <span className="font-mono text-[10px] text-[#594263] font-semibold">
                ({product.reviewCount})
              </span>
            </div>

            {/* Fabric Color Swatch Preview Dot */}
            <div className="flex items-center space-x-1">
              <span
                className="w-3.5 h-3.5 rounded-full border border-gray-300 shadow-inner"
                style={{ backgroundColor: product.colorHex || '#C5A059' }}
                title={`Fabric Tone: ${product.color}`}
              ></span>
              <span className="text-[10px] font-mono text-[#594263] uppercase">{product.color.split(' ')[0]}</span>
            </div>
          </div>
        </div>

        {/* Pricing & Cart Action */}
        <div className="pt-3 border-t border-[#E1D4E8] flex items-end justify-between">
          <div className="flex flex-col">
            <span className="text-[11px] text-gray-400 line-through font-mono">
              {product.originalPricePKR ? formatPrice(product.originalPricePKR, currency) : ''}
            </span>
            <span className="font-serif text-lg font-extrabold text-[#3D1E4A]">
              {formatPrice(product.pricePKR, currency)}
            </span>
            <span className="text-[9px] font-mono text-[#594263] uppercase font-semibold">
              Unstitched or Bespoke Fit
            </span>
          </div>

          <button
            onClick={handleAddCartClick}
            className={`p-2.5 rounded-lg transition-all duration-300 flex items-center justify-center shadow-md ${
              addedAnimation
                ? 'bg-emerald-700 text-white'
                : 'bg-[#3D1E4A] text-[#F8F5FB] hover:bg-[#C5A059] hover:text-[#3D1E4A]'
            }`}
            title="Add to Cart"
          >
            {addedAnimation ? (
              <Check className="w-4 h-4 text-white animate-bounce" />
            ) : (
              <ShoppingBag className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
