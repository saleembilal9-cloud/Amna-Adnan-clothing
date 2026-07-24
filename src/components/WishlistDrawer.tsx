import React from 'react';
import { Product, Currency } from '../types';
import { formatPrice } from '../utils/formatters';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistProducts: Product[];
  currency: Currency;
  onRemoveFromWishlist: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  wishlistProducts,
  currency,
  onRemoveFromWishlist,
  onAddToCart,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      <div className="relative w-full max-w-md bg-[#FDFBF7] h-full shadow-2xl flex flex-col z-10 p-6 overflow-y-auto border-l border-[#C5A059]/30">
        <div className="flex items-center justify-between pb-4 border-b border-[#FAF0F2]">
          <div className="flex items-center space-x-2">
            <Heart className="w-5 h-5 text-[#4A1224] fill-[#C5A059]" />
            <h3 className="font-serif text-xl font-bold text-[#4A1224]">Saved Lawn Favorites</h3>
            <span className="text-xs text-[#C5A059] font-bold">({wishlistProducts.length})</span>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-[#4A1224] hover:bg-[#FAF0F2] rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {wishlistProducts.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4 py-12">
            <Heart className="w-12 h-12 text-[#C5A059]/40" />
            <p className="font-serif text-xl text-[#4A1224]">No Saved Items</p>
            <p className="text-xs text-[#2C2421]/60 font-sans max-w-xs">
              Tap the heart icon on any lawn suit to save your favorite designs for later.
            </p>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto divide-y divide-[#FAF0F2] my-4">
            {wishlistProducts.map((p) => (
              <div key={p.id} className="py-4 flex space-x-3 items-center">
                <img
                  src={p.primaryImage}
                  alt={p.name}
                  className="w-16 h-20 object-cover border border-[#C5A059]/30 flex-shrink-0"
                  referrerPolicy="no-referrer"
                />

                <div className="flex-1 min-w-0 space-y-1">
                  <h4 className="font-serif text-sm font-semibold text-[#4A1224] truncate">
                    {p.name}
                  </h4>
                  <p className="text-[11px] text-[#2C2421]/60 font-mono">{p.code}</p>
                  <p className="font-serif text-sm font-bold text-[#4A1224]">
                    {formatPrice(p.pricePKR, currency)}
                  </p>

                  <div className="pt-2 flex items-center space-x-2">
                    <button
                      onClick={() => {
                        onAddToCart(p);
                        onRemoveFromWishlist(p);
                      }}
                      className="px-3 py-1 bg-[#4A1224] text-white text-[10px] font-bold uppercase tracking-wider hover:bg-[#C5A059] hover:text-[#4A1224] transition-colors flex items-center space-x-1"
                    >
                      <ShoppingBag className="w-3 h-3" />
                      <span>Move To Bag</span>
                    </button>

                    <button
                      onClick={() => onRemoveFromWishlist(p)}
                      className="p-1 text-red-700 hover:text-red-900"
                      title="Remove"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
