import React, { useState } from 'react';
import { Sparkles, Check, ArrowRight, RotateCcw, Tag } from 'lucide-react';
import { Currency } from '../types';

interface StyleQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  currency: Currency;
  onFilterCategory: (category: any) => void;
}

export const StyleQuizModal: React.FC<StyleQuizModalProps> = ({
  isOpen,
  onClose,
  onFilterCategory,
}) => {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState({
    occasion: '',
    embroidery: '',
    color: '',
  });

  if (!isOpen) return null;

  const handleSelect = (key: 'occasion' | 'embroidery' | 'color', val: string) => {
    setAnswers((prev) => ({ ...prev, [key]: val }));
    if (step < 3) {
      setStep(step + 1);
    } else {
      setStep(4); // Result
    }
  };

  const handleApplyResult = () => {
    if (answers.occasion === 'Festive Evenings' || answers.embroidery === 'Heavy Metallic Tilla') {
      onFilterCategory('Festive Edit');
    } else if (answers.embroidery === 'Schiffli Chikankari') {
      onFilterCategory('Embroidered Kurta');
    } else {
      onFilterCategory('Lawn 3 Piece');
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#FDFBF7] text-[#2C2421] w-full max-w-xl rounded-xl shadow-2xl border-2 border-[#C5A059] overflow-hidden relative p-6 sm:p-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-[#4A1224] transition-colors"
        >
          ✕
        </button>

        <div className="flex items-center space-x-2 text-[#C5A059] text-xs font-bold uppercase tracking-widest mb-2">
          <Sparkles className="w-4 h-4" />
          <span>Interactive Lawn Aesthetic Matcher</span>
        </div>

        {step <= 3 && (
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-[#FAF0F2] pb-4">
              <h3 className="font-serif text-2xl font-bold text-[#4A1224]">
                {step === 1 && '1. What is your summer lawn occasion?'}
                {step === 2 && '2. What embroidery style calls to you?'}
                {step === 3 && '3. What color palette defines your vibe?'}
              </h3>
              <span className="text-xs font-mono font-bold text-[#C5A059]">Step {step} of 3</span>
            </div>

            {/* Step 1 Options */}
            {step === 1 && (
              <div className="grid grid-cols-1 gap-3">
                {[
                  { title: 'Breezy Daily Luxe', desc: 'Lightweight breathable lawn for everyday elegance in warm weather.' },
                  { title: 'Festive Evenings & Eid', desc: 'Richly detailed heavy embroidery with silk organza dupattas.' },
                  { title: 'Formal Boutique Dinners', desc: 'Sophisticated monochromatic chikankari with subtle sequin glimmer.' },
                ].map((opt) => (
                  <button
                    key={opt.title}
                    onClick={() => handleSelect('occasion', opt.title)}
                    className="p-4 rounded-lg border border-[#C5A059]/30 bg-white hover:border-[#4A1224] hover:bg-[#FAF0F2] text-left transition-all space-y-1 group"
                  >
                    <div className="font-serif font-bold text-base text-[#4A1224] group-hover:text-[#C5A059]">
                      {opt.title}
                    </div>
                    <p className="text-xs text-gray-600">{opt.desc}</p>
                  </button>
                ))}
              </div>
            )}

            {/* Step 2 Options */}
            {step === 2 && (
              <div className="grid grid-cols-1 gap-3">
                {[
                  { title: 'Schiffli Chikankari', desc: 'Delicate needlework cutwork with timeless heritage flair.' },
                  { title: 'Heavy Metallic Tilla & Zari', desc: 'Lustrous gold wire stitching with mirrorwork accents.' },
                  { title: 'Digital Artisanal Flora', desc: 'Vibrant hand-painted botanical prints on crisp cotton.' },
                ].map((opt) => (
                  <button
                    key={opt.title}
                    onClick={() => handleSelect('embroidery', opt.title)}
                    className="p-4 rounded-lg border border-[#C5A059]/30 bg-white hover:border-[#4A1224] hover:bg-[#FAF0F2] text-left transition-all space-y-1 group"
                  >
                    <div className="font-serif font-bold text-base text-[#4A1224] group-hover:text-[#C5A059]">
                      {opt.title}
                    </div>
                    <p className="text-xs text-gray-600">{opt.desc}</p>
                  </button>
                ))}
              </div>
            )}

            {/* Step 3 Options */}
            {step === 3 && (
              <div className="grid grid-cols-1 gap-3">
                {[
                  { title: 'Pastel Sorbet & Cream', desc: 'Ivory, blush pink, pistachio green, and sky mint.' },
                  { title: 'Royal Jewel Tones', desc: 'Deep ruby maroon, emerald green, midnight blue, and sapphire.' },
                  { title: 'Monochrome Ivory & Gold', desc: 'Pristine off-white with shimmering metallic gold embellishments.' },
                ].map((opt) => (
                  <button
                    key={opt.title}
                    onClick={() => handleSelect('color', opt.title)}
                    className="p-4 rounded-lg border border-[#C5A059]/30 bg-white hover:border-[#4A1224] hover:bg-[#FAF0F2] text-left transition-all space-y-1 group"
                  >
                    <div className="font-serif font-bold text-base text-[#4A1224] group-hover:text-[#C5A059]">
                      {opt.title}
                    </div>
                    <p className="text-xs text-gray-600">{opt.desc}</p>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Step 4: Result Screen */}
        {step === 4 && (
          <div className="text-center space-y-6 py-4">
            <div className="inline-flex p-3 bg-[#4A1224] text-[#C5A059] rounded-full">
              <Sparkles className="w-8 h-8 animate-spin" style={{ animationDuration: '6s' }} />
            </div>

            <div className="space-y-2">
              <h3 className="font-serif text-3xl font-bold text-[#4A1224]">
                Your Persona: Royal Heritage Collector
              </h3>
              <p className="text-xs text-gray-600 max-w-md mx-auto">
                Based on your preference for <strong>{answers.occasion}</strong> and{' '}
                <strong>{answers.embroidery}</strong> in <strong>{answers.color}</strong>, we have prepared your bespoke catalog recommendation.
              </p>
            </div>

            {/* Exclusive Promo Banner */}
            <div className="p-4 bg-[#FAF0F2] border border-[#C5A059] rounded-lg text-xs space-y-1">
              <div className="flex items-center justify-center space-x-1.5 font-bold text-[#4A1224]">
                <Tag className="w-4 h-4 text-[#C5A059]" />
                <span>Your Personalized VIP Coupon Code</span>
              </div>
              <div className="font-mono text-lg font-bold text-[#C5A059] tracking-widest uppercase">
                ATELIER10
              </div>
              <p className="text-[10px] text-gray-500">10% OFF applied at checkout for your curated match.</p>
            </div>

            <div className="flex items-center justify-center space-x-3 pt-2">
              <button
                onClick={() => setStep(1)}
                className="px-4 py-2 border border-gray-300 rounded text-xs font-bold hover:bg-gray-100 flex items-center space-x-1"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retake Quiz</span>
              </button>

              <button
                onClick={handleApplyResult}
                className="px-6 py-2.5 bg-[#4A1224] text-white rounded text-xs font-bold uppercase tracking-wider hover:bg-[#C5A059] hover:text-[#4A1224] transition-all flex items-center space-x-2"
              >
                <span>Explore Matched Suits</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
