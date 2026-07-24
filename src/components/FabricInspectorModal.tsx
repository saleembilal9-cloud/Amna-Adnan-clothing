import React from 'react';
import { Product, Currency } from '../types';
import { formatPrice } from '../utils/formatters';
import { ZoomIn, Scissors, Eye, CheckCircle } from 'lucide-react';
import fabricZoomImg from '../assets/images/embroidered_lawn_fabric_zoom_1784767485290.jpg';

interface FabricInspectorModalProps {
  product: Product | null;
  currency: Currency;
  onClose: () => void;
}

export const FabricInspectorModal: React.FC<FabricInspectorModalProps> = ({
  product,
  currency,
  onClose,
}) => {
  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#FDFBF7] text-[#2C2421] w-full max-w-4xl rounded-xl shadow-2xl border-2 border-[#C5A059] overflow-hidden relative flex flex-col md:flex-row">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 bg-black/50 text-white hover:bg-[#4A1224] rounded-full transition-colors text-xs"
        >
          ✕
        </button>

        {/* Left Side: HD Macro Texture Magnifier View */}
        <div className="md:w-1/2 relative bg-black flex items-center justify-center min-h-[320px] md:min-h-[450px]">
          <img
            src={fabricZoomImg}
            alt="Ultra High Definition Embroidery Macro Texture"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-4 left-4 bg-[#4A1224]/90 backdrop-blur-md px-3 py-1.5 rounded text-white text-[10px] font-mono font-bold uppercase tracking-widest flex items-center space-x-1.5 border border-[#C5A059]/40">
            <ZoomIn className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>10x Optical Macro Weave Inspection</span>
          </div>

          <div className="absolute bottom-4 left-4 right-4 bg-black/70 backdrop-blur-md p-3 rounded border border-white/20 text-white text-xs space-y-1">
            <p className="font-bold text-[#C5A059] flex items-center space-x-1">
              <Eye className="w-3.5 h-3.5" />
              <span>Artisanal Thread Density Verified</span>
            </p>
            <p className="text-[11px] text-gray-300">
              Featuring 100% Egyptian Giza Cotton threads blended with metallic Zari foil tilla and laser-cut Schiffli eyelets.
            </p>
          </div>
        </div>

        {/* Right Side: Fabric Specifications */}
        <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="border-b border-[#FAF0F2] pb-4">
              <span className="text-[11px] font-mono text-[#C5A059] uppercase font-bold tracking-wider">
                {product.code} • Textile Blueprint
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#4A1224] mt-1">
                {product.name}
              </h3>
              <p className="font-serif text-lg font-bold text-[#C5A059] mt-1">
                {formatPrice(product.pricePKR, currency)}
              </p>
            </div>

            {/* Spec breakdown */}
            <div className="space-y-3 text-xs">
              <h4 className="font-serif font-bold text-[#4A1224] uppercase tracking-wider text-xs border-b border-[#C5A059]/20 pb-1">
                Fabric & Thread Composition
              </h4>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="bg-[#FAF0F2] p-2.5 rounded border border-[#C5A059]/20 space-y-0.5">
                  <span className="text-[10px] text-gray-500 font-bold uppercase">Shirt Fabric</span>
                  <p className="font-semibold text-[#4A1224]">{product.fabricDetails.shirt}</p>
                </div>
                <div className="bg-[#FAF0F2] p-2.5 rounded border border-[#C5A059]/20 space-y-0.5">
                  <span className="text-[10px] text-gray-500 font-bold uppercase">Trouser Fabric</span>
                  <p className="font-semibold text-[#4A1224]">{product.fabricDetails.trouser}</p>
                </div>
                {product.fabricDetails.dupatta && (
                  <div className="bg-[#FAF0F2] p-2.5 rounded border border-[#C5A059]/20 space-y-0.5 col-span-2">
                    <span className="text-[10px] text-gray-500 font-bold uppercase">Dupatta Drape</span>
                    <p className="font-semibold text-[#4A1224]">{product.fabricDetails.dupatta}</p>
                  </div>
                )}
              </div>

              <div className="p-3 bg-amber-50/60 border border-amber-200 rounded text-amber-900 space-y-1">
                <span className="font-bold flex items-center space-x-1 text-xs">
                  <Scissors className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>Needlework Technique:</span>
                </span>
                <p className="text-[11px] leading-relaxed">{product.fabricDetails.embroidery}</p>
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-full py-3 bg-[#4A1224] text-white rounded text-xs font-bold uppercase tracking-widest hover:bg-[#C5A059] hover:text-[#4A1224] transition-all flex items-center justify-center space-x-2"
          >
            <CheckCircle className="w-4 h-4" />
            <span>Return to Suite Details</span>
          </button>
        </div>
      </div>
    </div>
  );
};
