import React, { useState } from 'react';
import { Currency, Product } from '../types';
import { formatPrice } from '../utils/formatters';
import { Sparkles, ShoppingBag, RotateCcw, CheckCircle2, Scissors, Info, Layers } from 'lucide-react';
import saffronLawnImg from '../assets/images/saffron_lawn_model_1784807393776.jpg';

interface MixMatchStudioProps {
  isOpen: boolean;
  onClose: () => void;
  currency: Currency;
  onAddCustomSetToCart: (
    title: string,
    topName: string,
    bottomName: string,
    dupattaName: string,
    pricePKR: number,
    size: string
  ) => void;
}

interface ItemOption {
  id: string;
  name: string;
  type: string;
  pricePKR: number;
  previewColor: string;
  accentBorder: string;
  description: string;
  fabric: string;
  image: string;
}

const TOPS: ItemOption[] = [
  {
    id: 'top-1',
    name: 'Gul-e-Rana Schiffli Kurta',
    type: 'Kurta',
    pricePKR: 6500,
    previewColor: '#FAF0F2',
    accentBorder: '#4A1224',
    description: 'Chikankari embroidered lawn shirt with mirror embellishments and scalloped sleeves.',
    fabric: '100% Egyptian Lawn Cotton',
    image: saffronLawnImg,
  },
  {
    id: 'top-2',
    name: 'Zari Royal Emerald Tunic',
    type: 'Kurta',
    pricePKR: 7800,
    previewColor: '#064E3B',
    accentBorder: '#D97706',
    description: 'Deep emerald lawn shirt featuring gold tilla wirework and velvet lapel borders.',
    fabric: 'Lawn Jacquard with Tilla',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'top-3',
    name: 'Noor-e-Sahar Pastel Kurta',
    type: 'Kurta',
    pricePKR: 5900,
    previewColor: '#FDF2F8',
    accentBorder: '#BE185D',
    description: 'Blush pink digital floral lawn shirt with delicate organza lace inserts.',
    fabric: 'Digital Printed Luxury Lawn',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800',
  },
];

const BOTTOMS: ItemOption[] = [
  {
    id: 'bot-1',
    name: 'Tulip Cut Embroidered Pants',
    type: 'Trouser',
    pricePKR: 3200,
    previewColor: '#FDFBF7',
    accentBorder: '#C5A059',
    description: 'Traditional Pakistani tulip overlap trousers with Schiffli lace hem.',
    fabric: 'Pure Cotton Cambric',
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'bot-2',
    name: 'Scalloped Flared Sharara',
    type: 'Trouser',
    pricePKR: 4500,
    previewColor: '#FAF0F2',
    accentBorder: '#4A1224',
    description: 'Voluminous flared sharara with embroidered organza borders and gold sequins.',
    fabric: 'Cotton Slub with Gold Lace',
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'bot-3',
    name: 'Classic Cigarette Cut Pants',
    type: 'Trouser',
    pricePKR: 2800,
    previewColor: '#18181B',
    accentBorder: '#A1A1AA',
    description: 'Sleek structured straight pants with pin-tuck pleats and pearl buttons.',
    fabric: 'Heavy Cotton Linen',
    image: 'https://images.unsplash.com/photo-1551803091-e20673f15770?auto=format&fit=crop&q=80&w=800',
  },
];

const DUPATTAS: ItemOption[] = [
  {
    id: 'dup-1',
    name: 'Digital Organza Floral Drape',
    type: 'Dupatta',
    pricePKR: 3800,
    previewColor: '#FEF3C7',
    accentBorder: '#D97706',
    description: 'Sheer crisp organza dupatta with hand-painted botanicals and golden tassel ends.',
    fabric: 'Pure Silk Organza',
    image: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'dup-2',
    name: 'Crushed Chiffon Royal Dupatta',
    type: 'Dupatta',
    pricePKR: 3200,
    previewColor: '#F43F5E',
    accentBorder: '#881337',
    description: 'Soft flowing crushed chiffon dupatta with satin patti borders.',
    fabric: 'Bemberg Pure Chiffon',
    image: 'https://images.unsplash.com/photo-1520591799316-6b30425429aa?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'dup-3',
    name: 'Jacquard Weave Silk Scarf Drape',
    type: 'Dupatta',
    pricePKR: 4200,
    previewColor: '#ECFDF5',
    accentBorder: '#059669',
    description: 'Lustrous woven zari jacquard dupatta with rich heritage motif borders.',
    fabric: 'Viscose Jacquard Silk',
    image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&q=80&w=800',
  },
];

export const MixMatchStudio: React.FC<MixMatchStudioProps> = ({
  isOpen,
  onClose,
  currency,
  onAddCustomSetToCart,
}) => {
  const [selectedTop, setSelectedTop] = useState<ItemOption>(TOPS[0]);
  const [selectedBottom, setSelectedBottom] = useState<ItemOption>(BOTTOMS[0]);
  const [selectedDupatta, setSelectedDupatta] = useState<ItemOption>(DUPATTAS[0]);
  const [selectedSize, setSelectedSize] = useState<'S' | 'M' | 'L' | 'XL'>('M');
  const [includeStitching, setIncludeStitching] = useState<boolean>(true);
  const [addedSuccess, setAddedSuccess] = useState<boolean>(false);

  if (!isOpen) return null;

  const stitchingFeePKR = includeStitching ? 2800 : 0;
  const totalPricePKR =
    selectedTop.pricePKR + selectedBottom.pricePKR + selectedDupatta.pricePKR + stitchingFeePKR;

  const handleAddToCart = () => {
    onAddCustomSetToCart(
      `Bespoke Custom Set: ${selectedTop.name.split(' ')[0]} Edit`,
      selectedTop.name,
      selectedBottom.name,
      selectedDupatta.name,
      totalPricePKR,
      selectedSize
    );
    setAddedSuccess(true);
    setTimeout(() => {
      setAddedSuccess(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 md:p-6">
      <div className="bg-[#FDFBF7] text-[#2C2421] w-full max-w-5xl rounded-xl shadow-2xl border-2 border-[#C5A059] overflow-hidden relative flex flex-col my-auto max-h-[95vh]">
        {/* Header */}
        <div className="bg-[#4A1224] text-[#FDFBF7] px-6 py-4 flex items-center justify-between border-b border-[#C5A059]">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-[#C5A059]/20 rounded-full text-[#C5A059]">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#FDFBF7]">
                Atelier Mix & Match Fitting Studio
              </h2>
              <p className="text-xs text-[#C5A059] font-mono tracking-wider uppercase">
                Curate Your Custom Pakistani Lawn Ensemble
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-full transition-colors text-white text-sm"
          >
            ✕
          </button>
        </div>

        {/* Body Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Side: Live Visual Composite Canvas */}
          <div className="lg:col-span-5 flex flex-col bg-[#FAF0F2]/60 rounded-xl p-4 border border-[#C5A059]/30 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-[#C5A059]/20">
              <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-[#4A1224]">
                <Layers className="w-4 h-4 text-[#C5A059]" />
                <span>Live Outfit Composite</span>
              </div>
              <button
                onClick={() => {
                  setSelectedTop(TOPS[0]);
                  setSelectedBottom(BOTTOMS[0]);
                  setSelectedDupatta(DUPATTAS[0]);
                }}
                className="text-[11px] text-[#C5A059] hover:underline flex items-center space-x-1"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            </div>

            {/* Model Silhouettes Composite Stack */}
            <div className="relative h-80 rounded-lg overflow-hidden border border-[#C5A059]/40 bg-white flex flex-col shadow-inner">
              {/* Dupatta Layer Banner */}
              <div
                className="h-1/3 p-3 flex items-center justify-between transition-all duration-300 relative border-b border-[#C5A059]/20"
                style={{ backgroundColor: `${selectedDupatta.previewColor}` }}
              >
                <div className="z-10 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded text-white text-[10px] font-mono font-bold uppercase">
                  1. Dupatta: {selectedDupatta.name}
                </div>
                <span className="z-10 font-serif text-xs font-bold text-[#4A1224] bg-white/80 px-2 py-0.5 rounded">
                  {selectedDupatta.fabric}
                </span>
              </div>

              {/* Kurta Top Layer Banner */}
              <div
                className="h-1/3 p-3 flex items-center justify-between transition-all duration-300 relative border-b border-[#C5A059]/20"
                style={{ backgroundColor: `${selectedTop.previewColor}` }}
              >
                <div className="z-10 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded text-white text-[10px] font-mono font-bold uppercase">
                  2. Kurta: {selectedTop.name}
                </div>
                <span className="z-10 font-serif text-xs font-bold text-[#4A1224] bg-white/80 px-2 py-0.5 rounded">
                  {selectedTop.fabric}
                </span>
              </div>

              {/* Trouser Bottom Layer Banner */}
              <div
                className="h-1/3 p-3 flex items-center justify-between transition-all duration-300 relative"
                style={{ backgroundColor: `${selectedBottom.previewColor}` }}
              >
                <div className="z-10 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded text-white text-[10px] font-mono font-bold uppercase">
                  3. Bottom: {selectedBottom.name}
                </div>
                <span className="z-10 font-serif text-xs font-bold text-[#4A1224] bg-white/80 px-2 py-0.5 rounded">
                  {selectedBottom.fabric}
                </span>
              </div>

              {/* Overlay Stitching Badge */}
              <div className="absolute bottom-2 right-2 z-20 bg-[#4A1224] text-[#C5A059] px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center space-x-1 shadow-md">
                <Scissors className="w-3 h-3" />
                <span>{includeStitching ? 'Master Tailored' : 'Unstitched Cut'}</span>
              </div>
            </div>

            {/* Selected Breakdown Box */}
            <div className="space-y-2 bg-white p-3.5 rounded-lg border border-[#C5A059]/20 text-xs">
              <div className="flex justify-between text-[#2C2421]">
                <span>Kurta Shirt:</span>
                <span className="font-bold">{formatPrice(selectedTop.pricePKR, currency)}</span>
              </div>
              <div className="flex justify-between text-[#2C2421]">
                <span>Trouser Cut:</span>
                <span className="font-bold">{formatPrice(selectedBottom.pricePKR, currency)}</span>
              </div>
              <div className="flex justify-between text-[#2C2421]">
                <span>Dupatta Drape:</span>
                <span className="font-bold">{formatPrice(selectedDupatta.pricePKR, currency)}</span>
              </div>
              {includeStitching && (
                <div className="flex justify-between text-[#C5A059] font-bold pt-1 border-t border-gray-100">
                  <span>Boutique Tailoring:</span>
                  <span>+{formatPrice(stitchingFeePKR, currency)}</span>
                </div>
              )}
              <div className="flex justify-between font-serif text-base font-bold text-[#4A1224] pt-2 border-t border-[#C5A059]/30">
                <span>Total Custom Suite:</span>
                <span>{formatPrice(totalPricePKR, currency)}</span>
              </div>
            </div>
          </div>

          {/* Right Side: Options Pickers */}
          <div className="lg:col-span-7 space-y-6">
            {/* Step 1: Select Kurta Top */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-[#4A1224] flex items-center justify-between">
                <span>Step 1: Choose Kurta Top</span>
                <span className="text-[11px] font-normal text-gray-500">{selectedTop.name}</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {TOPS.map((top) => {
                  const isSelected = selectedTop.id === top.id;
                  return (
                    <button
                      key={top.id}
                      onClick={() => setSelectedTop(top)}
                      className={`p-2.5 rounded-lg border text-left transition-all text-xs flex flex-col justify-between space-y-2 ${
                        isSelected
                          ? 'border-[#4A1224] bg-[#4A1224] text-white shadow-md'
                          : 'border-gray-200 bg-white text-[#2C2421] hover:border-[#C5A059]'
                      }`}
                    >
                      <div className="font-bold truncate">{top.name}</div>
                      <p className={`text-[10px] line-clamp-2 ${isSelected ? 'text-white/80' : 'text-gray-500'}`}>
                        {top.description}
                      </p>
                      <div className={`font-serif font-bold text-xs ${isSelected ? 'text-[#C5A059]' : 'text-[#4A1224]'}`}>
                        {formatPrice(top.pricePKR, currency)}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Select Trouser Bottom */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-[#4A1224] flex items-center justify-between">
                <span>Step 2: Choose Trouser Style</span>
                <span className="text-[11px] font-normal text-gray-500">{selectedBottom.name}</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {BOTTOMS.map((bot) => {
                  const isSelected = selectedBottom.id === bot.id;
                  return (
                    <button
                      key={bot.id}
                      onClick={() => setSelectedBottom(bot)}
                      className={`p-2.5 rounded-lg border text-left transition-all text-xs flex flex-col justify-between space-y-2 ${
                        isSelected
                          ? 'border-[#4A1224] bg-[#4A1224] text-white shadow-md'
                          : 'border-gray-200 bg-white text-[#2C2421] hover:border-[#C5A059]'
                      }`}
                    >
                      <div className="font-bold truncate">{bot.name}</div>
                      <p className={`text-[10px] line-clamp-2 ${isSelected ? 'text-white/80' : 'text-gray-500'}`}>
                        {bot.description}
                      </p>
                      <div className={`font-serif font-bold text-xs ${isSelected ? 'text-[#C5A059]' : 'text-[#4A1224]'}`}>
                        {formatPrice(bot.pricePKR, currency)}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Select Dupatta */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-[#4A1224] flex items-center justify-between">
                <span>Step 3: Choose Dupatta Drape</span>
                <span className="text-[11px] font-normal text-gray-500">{selectedDupatta.name}</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {DUPATTAS.map((dup) => {
                  const isSelected = selectedDupatta.id === dup.id;
                  return (
                    <button
                      key={dup.id}
                      onClick={() => setSelectedDupatta(dup)}
                      className={`p-2.5 rounded-lg border text-left transition-all text-xs flex flex-col justify-between space-y-2 ${
                        isSelected
                          ? 'border-[#4A1224] bg-[#4A1224] text-white shadow-md'
                          : 'border-gray-200 bg-white text-[#2C2421] hover:border-[#C5A059]'
                      }`}
                    >
                      <div className="font-bold truncate">{dup.name}</div>
                      <p className={`text-[10px] line-clamp-2 ${isSelected ? 'text-white/80' : 'text-gray-500'}`}>
                        {dup.description}
                      </p>
                      <div className={`font-serif font-bold text-xs ${isSelected ? 'text-[#C5A059]' : 'text-[#4A1224]'}`}>
                        {formatPrice(dup.pricePKR, currency)}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sizing & Tailoring Switch */}
            <div className="p-4 bg-white rounded-lg border border-[#C5A059]/30 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center space-x-3 w-full sm:w-auto">
                <span className="text-xs font-bold text-[#4A1224] uppercase tracking-wider">Size:</span>
                <div className="flex space-x-1.5">
                  {(['S', 'M', 'L', 'XL'] as const).map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`w-8 h-8 rounded text-xs font-bold transition-all ${
                        selectedSize === sz
                          ? 'bg-[#4A1224] text-white shadow'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              <label className="flex items-center space-x-2 text-xs font-bold text-[#4A1224] cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeStitching}
                  onChange={(e) => setIncludeStitching(e.target.checked)}
                  className="w-4 h-4 text-[#4A1224] focus:ring-[#C5A059] rounded"
                />
                <span>Include Boutique Tailoring (+{formatPrice(2800, currency)})</span>
              </label>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="bg-[#FAF0F2] px-6 py-4 border-t border-[#C5A059]/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2 text-xs text-[#2C2421]/80">
            <Info className="w-4 h-4 text-[#C5A059]" />
            <span>Handcrafted to order by master artisans in Lahore atelier. Ships in 3-5 days.</span>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={addedSuccess}
            className={`px-8 py-3 rounded-lg text-xs font-bold uppercase tracking-widest flex items-center space-x-2 transition-all shadow-lg ${
              addedSuccess
                ? 'bg-emerald-700 text-white'
                : 'bg-[#4A1224] hover:bg-[#C5A059] text-white hover:text-[#4A1224]'
            }`}
          >
            {addedSuccess ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>Added to Bag!</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" />
                <span>Add Custom Suit to Bag — {formatPrice(totalPricePKR, currency)}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
