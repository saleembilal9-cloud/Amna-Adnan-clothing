import React, { useState } from 'react';
import { Product, Currency } from '../types';
import { formatPrice } from '../utils/formatters';
import { X, Search, Sparkles, ArrowRight } from 'lucide-react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  currency: Currency;
  onSelectProduct: (product: Product) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  products,
  currency,
  onSelectProduct,
}) => {
  if (!isOpen) return null;

  const [query, setQuery] = useState('');

  const matchingProducts = query.trim()
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.code.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase()) ||
          p.description.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-md flex items-start justify-center pt-16 p-4">
      <div className="relative bg-[#FDFBF7] w-full max-w-2xl border border-[#C5A059]/40 shadow-2xl p-6 space-y-6 animate-fadeIn">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-[#FAF0F2] text-[#4A1224] hover:bg-[#4A1224] hover:text-white transition-colors rounded-full"
          aria-label="Close search"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-2">
          <span className="text-[10px] font-sans font-bold uppercase tracking-[0.25em] text-[#C5A059]">
            SEARCH LAWN ATELIER
          </span>
          <h2 className="font-serif text-2xl font-bold text-[#4A1224]">
            Search Ensembles & Codes
          </h2>
        </div>

        {/* Input */}
        <div className="relative">
          <Search className="w-5 h-5 text-[#C5A059] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by suit name, code (e.g. AA-LW26-01), or fabric..."
            className="w-full bg-[#FAF0F2] border border-[#C5A059]/40 pl-11 pr-4 py-3.5 text-sm font-sans focus:outline-none text-[#2C2421]"
          />
        </div>

        {/* Results */}
        {query.trim() && (
          <div className="space-y-3 max-h-80 overflow-y-auto divide-y divide-[#FAF0F2]">
            {matchingProducts.length > 0 ? (
              matchingProducts.map((product) => (
                <div
                  key={product.id}
                  onClick={() => {
                    onSelectProduct(product);
                    onClose();
                  }}
                  className="pt-3 flex items-center justify-between cursor-pointer group hover:bg-[#FAF0F2] p-2 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <img
                      src={product.primaryImage}
                      alt={product.name}
                      className="w-12 h-14 object-cover border border-[#C5A059]/30"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <p className="font-serif font-semibold text-sm text-[#4A1224] group-hover:text-[#C5A059] transition-colors">
                        {product.name}
                      </p>
                      <p className="text-[11px] text-[#2C2421]/60 font-mono">{product.code} • {product.category}</p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="font-serif font-bold text-sm text-[#4A1224]">
                      {formatPrice(product.pricePKR, currency)}
                    </p>
                    <span className="text-[10px] text-[#C5A059] font-bold uppercase tracking-widest flex items-center justify-end">
                      View Suit <ArrowRight className="w-3 h-3 ml-1" />
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-xs text-[#2C2421]/60 text-center py-6">
                No lawn ensembles matched "{query}". Try searching for "3 Piece" or "Stitched".
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
