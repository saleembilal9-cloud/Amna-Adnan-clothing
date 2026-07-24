import React, { useState } from 'react';
import { Product, Size, StitchingType, Currency } from '../types';
import { formatPrice } from '../utils/formatters';
import { X, Check, ShieldCheck, Ruler, Truck, Sparkles, Star } from 'lucide-react';

interface QuickViewModalProps {
  product: Product | null;
  currency: Currency;
  onClose: () => void;
  onAddToCartWithOptions: (
    product: Product,
    size: Size,
    stitching: StitchingType,
    customMeasurements?: any
  ) => void;
  onOpenSizeGuide: () => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  currency,
  onClose,
  onAddToCartWithOptions,
  onOpenSizeGuide,
}) => {
  if (!product) return null;

  const [selectedSize, setSelectedSize] = useState<Size>('M');
  const [stitchingType, setStitchingType] = useState<StitchingType>('unstitched');
  const [activeTab, setActiveTab] = useState<'fabric' | 'care'>('fabric');
  const [added, setAdded] = useState(false);

  // Custom Measurements Form State
  const [customBust, setCustomBust] = useState('38"');
  const [customWaist, setCustomWaist] = useState('32"');
  const [customHips, setCustomHips] = useState('42"');
  const [customKurtaLength, setCustomKurtaLength] = useState('44"');
  const [customTrouserLength, setCustomTrouserLength] = useState('38"');

  const unitPrice =
    stitchingType === 'stitched'
      ? product.pricePKR + product.stitchingOptions.stitchingPricePKR
      : product.pricePKR;

  const handleAddToCart = () => {
    const measurements =
      selectedSize === 'Custom Measurements'
        ? {
            bust: customBust,
            waist: customWaist,
            hips: customHips,
            kurtaLength: customKurtaLength,
            trouserLength: customTrouserLength,
          }
        : undefined;

    onAddToCartWithOptions(product, selectedSize, stitchingType, measurements);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative bg-[#FDFBF7] w-full max-w-4xl border border-[#C5A059]/40 shadow-2xl overflow-hidden animate-fadeIn my-8">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 bg-[#FAF0F2] text-[#4A1224] hover:bg-[#4A1224] hover:text-white transition-colors rounded-full"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Left Column: Product Image Showcase */}
          <div className="relative bg-[#FAF0F2] p-6 flex flex-col justify-center items-center">
            <img
              src={product.primaryImage}
              alt={product.name}
              className="w-full h-[420px] object-cover object-center shadow-lg border border-[#C5A059]/20"
              referrerPolicy="no-referrer"
            />
            <div className="mt-4 flex space-x-2">
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#4A1224] bg-[#FDFBF7] px-3 py-1 border border-[#C5A059]/30">
                Code: {product.code}
              </span>
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#C5A059] bg-[#4A1224] px-3 py-1">
                {product.collection}
              </span>
            </div>
          </div>

          {/* Right Column: Customization Controls & Info */}
          <div className="p-6 md:p-8 flex flex-col justify-between space-y-6 max-h-[80vh] overflow-y-auto">
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-xs text-[#C5A059]">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < Math.floor(product.rating) ? 'fill-[#C5A059]' : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="font-bold text-[#4A1224]">
                  {product.rating} ({product.reviewCount} Reviews)
                </span>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#4A1224]">
                {product.name}
              </h2>

              {/* Price display with stitching update */}
              <div className="flex items-baseline space-x-3">
                <span className="font-serif text-3xl font-bold text-[#4A1224]">
                  {formatPrice(unitPrice, currency)}
                </span>
                {stitchingType === 'stitched' && (
                  <span className="text-xs text-[#C5A059] font-medium font-sans">
                    (Includes +{formatPrice(product.stitchingOptions.stitchingPricePKR, currency)} Custom Master Tailor Stitching)
                  </span>
                )}
              </div>

              <p className="text-xs text-[#2C2421]/80 font-sans leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Stitching Option Selector */}
            <div className="space-y-2 pt-2 border-t border-[#FAF0F2]">
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#4A1224]">
                <span>Select Fabric & Stitching Preference:</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setStitchingType('unstitched')}
                  className={`p-3 text-left border text-xs transition-all ${
                    stitchingType === 'unstitched'
                      ? 'border-[#4A1224] bg-[#4A1224] text-white font-bold'
                      : 'border-gray-200 bg-white text-[#2C2421] hover:border-[#C5A059]'
                  }`}
                >
                  <p className="uppercase font-bold tracking-wider">Unstitched 3-Piece</p>
                  <p className="text-[10px] opacity-80">Original Fabric Only</p>
                </button>

                <button
                  type="button"
                  onClick={() => setStitchingType('stitched')}
                  className={`p-3 text-left border text-xs transition-all ${
                    stitchingType === 'stitched'
                      ? 'border-[#4A1224] bg-[#4A1224] text-white font-bold'
                      : 'border-gray-200 bg-white text-[#2C2421] hover:border-[#C5A059]'
                  }`}
                >
                  <p className="uppercase font-bold tracking-wider">Ready To Wear Stitched</p>
                  <p className="text-[10px] text-[#C5A059]">
                    +{formatPrice(product.stitchingOptions.stitchingPricePKR, currency)} Tailoring
                  </p>
                </button>
              </div>
            </div>

            {/* Size Selector */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#4A1224]">
                <span>Select Size:</span>
                <button
                  onClick={onOpenSizeGuide}
                  className="flex items-center space-x-1 text-[#C5A059] hover:underline text-[11px]"
                >
                  <Ruler className="w-3.5 h-3.5" />
                  <span>Pakistani Size Chart</span>
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {product.availableSizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-3 py-2 text-xs font-sans font-bold border transition-all ${
                      selectedSize === size
                        ? 'bg-[#C5A059] text-[#4A1224] border-[#C5A059]'
                        : 'bg-white text-[#2C2421] border-gray-200 hover:border-[#C5A059]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Measurements Input if chosen */}
            {selectedSize === 'Custom Measurements' && (
              <div className="p-3 bg-[#FAF0F2] border border-[#C5A059]/40 space-y-2 text-xs">
                <span className="font-bold text-[#4A1224] uppercase tracking-wider block">
                  Boutique Custom Stitching Measurements (Inches):
                </span>
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="text-[10px] text-gray-600 block">Bust</label>
                    <input
                      type="text"
                      value={customBust}
                      onChange={(e) => setCustomBust(e.target.value)}
                      className="w-full bg-white border border-gray-300 p-1 text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-gray-600 block">Waist</label>
                    <input
                      type="text"
                      value={customWaist}
                      onChange={(e) => setCustomWaist(e.target.value)}
                      className="w-full bg-white border border-gray-300 p-1 text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-gray-600 block">Hips</label>
                    <input
                      type="text"
                      value={customHips}
                      onChange={(e) => setCustomHips(e.target.value)}
                      className="w-full bg-white border border-gray-300 p-1 text-xs"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Fabric Specs / Care Tabs */}
            <div className="space-y-2">
              <div className="flex border-b border-[#FAF0F2] text-xs font-bold uppercase tracking-wider">
                <button
                  onClick={() => setActiveTab('fabric')}
                  className={`pb-2 pr-4 ${
                    activeTab === 'fabric'
                      ? 'text-[#4A1224] border-b-2 border-[#C5A059]'
                      : 'text-gray-400'
                  }`}
                >
                  Fabric Composition
                </button>
                <button
                  onClick={() => setActiveTab('care')}
                  className={`pb-2 px-4 ${
                    activeTab === 'care'
                      ? 'text-[#4A1224] border-b-2 border-[#C5A059]'
                      : 'text-gray-400'
                  }`}
                >
                  Care Instructions
                </button>
              </div>

              {activeTab === 'fabric' ? (
                <div className="space-y-1.5 text-xs text-[#2C2421]/80 font-sans">
                  <p>
                    <span className="font-semibold text-[#4A1224]">Shirt:</span>{' '}
                    {product.fabricDetails.shirt}
                  </p>
                  <p>
                    <span className="font-semibold text-[#4A1224]">Trouser:</span>{' '}
                    {product.fabricDetails.trouser}
                  </p>
                  {product.fabricDetails.dupatta && (
                    <p>
                      <span className="font-semibold text-[#4A1224]">Dupatta:</span>{' '}
                      {product.fabricDetails.dupatta}
                    </p>
                  )}
                  <p>
                    <span className="font-semibold text-[#4A1224]">Embroidery:</span>{' '}
                    {product.fabricDetails.embroidery}
                  </p>
                </div>
              ) : (
                <ul className="list-disc pl-4 text-xs text-[#2C2421]/80 font-sans space-y-1">
                  {product.careInstructions.map((c, i) => (
                    <li key={i}>{c}</li>
                  ))}
                </ul>
              )}
            </div>

            {/* Action CTA Button */}
            <div className="pt-4 border-t border-[#FAF0F2]">
              <button
                onClick={handleAddToCart}
                className={`w-full py-4 text-xs font-bold uppercase tracking-[0.2em] transition-all flex items-center justify-center space-x-2 ${
                  added
                    ? 'bg-green-700 text-white'
                    : 'bg-[#4A1224] text-[#FDFBF7] hover:bg-[#C5A059] hover:text-[#4A1224] shadow-lg'
                }`}
              >
                {added ? (
                  <>
                    <Check className="w-4 h-4 text-white" />
                    <span>Added To Cart!</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-[#C5A059]" />
                    <span>Add To Shopping Cart</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
