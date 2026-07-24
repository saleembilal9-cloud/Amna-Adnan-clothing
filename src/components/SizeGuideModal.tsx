import React, { useState } from 'react';
import { X, Ruler, Check } from 'lucide-react';

interface SizeGuideModalProps {
  onClose: () => void;
}

export const SizeGuideModal: React.FC<SizeGuideModalProps> = ({ onClose }) => {
  const [unit, setUnit] = useState<'inches' | 'cm'>('inches');

  const sizeChart = [
    { size: 'XS', bust: unit === 'inches' ? '34"' : '86 cm', waist: unit === 'inches' ? '28"' : '71 cm', hip: unit === 'inches' ? '37"' : '94 cm', kurtaLength: unit === 'inches' ? '42"' : '106 cm', shoulder: unit === 'inches' ? '13.5"' : '34 cm' },
    { size: 'S', bust: unit === 'inches' ? '36"' : '91 cm', waist: unit === 'inches' ? '30"' : '76 cm', hip: unit === 'inches' ? '39"' : '99 cm', kurtaLength: unit === 'inches' ? '43"' : '109 cm', shoulder: unit === 'inches' ? '14"' : '35.5 cm' },
    { size: 'M', bust: unit === 'inches' ? '38"' : '96 cm', waist: unit === 'inches' ? '32"' : '81 cm', hip: unit === 'inches' ? '42"' : '106 cm', kurtaLength: unit === 'inches' ? '44"' : '112 cm', shoulder: unit === 'inches' ? '14.5"' : '37 cm' },
    { size: 'L', bust: unit === 'inches' ? '41"' : '104 cm', waist: unit === 'inches' ? '35"' : '89 cm', hip: unit === 'inches' ? '45"' : '114 cm', kurtaLength: unit === 'inches' ? '45"' : '114 cm', shoulder: unit === 'inches' ? '15"' : '38 cm' },
    { size: 'XL', bust: unit === 'inches' ? '44"' : '112 cm', waist: unit === 'inches' ? '38"' : '96 cm', hip: unit === 'inches' ? '48"' : '122 cm', kurtaLength: unit === 'inches' ? '45"' : '114 cm', shoulder: unit === 'inches' ? '15.5"' : '39 cm' },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative bg-[#FDFBF7] w-full max-w-2xl border border-[#C5A059]/40 shadow-2xl p-6 sm:p-8 animate-fadeIn my-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-[#FAF0F2] text-[#4A1224] hover:bg-[#4A1224] hover:text-white transition-colors rounded-full"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-6">
          <div className="flex items-center space-x-3 border-b border-[#FAF0F2] pb-4">
            <Ruler className="w-6 h-6 text-[#C5A059]" />
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#4A1224]">
                Amna Adnan Size & Fit Guide
              </h2>
              <p className="text-xs text-[#2C2421]/60 font-sans">
                Standard Pakistani Women Couture Measurement Specs
              </p>
            </div>
          </div>

          {/* Unit Toggle */}
          <div className="flex items-center justify-between bg-[#FAF0F2] p-3 border border-[#C5A059]/20">
            <span className="text-xs font-bold uppercase tracking-wider text-[#4A1224]">
              Measurement Unit:
            </span>
            <div className="flex space-x-2">
              <button
                onClick={() => setUnit('inches')}
                className={`px-3 py-1 text-xs font-bold uppercase transition-colors ${
                  unit === 'inches'
                    ? 'bg-[#4A1224] text-white'
                    : 'bg-white text-[#2C2421] border'
                }`}
              >
                Inches
              </button>
              <button
                onClick={() => setUnit('cm')}
                className={`px-3 py-1 text-xs font-bold uppercase transition-colors ${
                  unit === 'cm'
                    ? 'bg-[#4A1224] text-white'
                    : 'bg-white text-[#2C2421] border'
                }`}
              >
                Centimeters
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-[#4A1224] text-[#FDFBF7] uppercase tracking-wider font-sans">
                  <th className="p-3 border border-[#C5A059]/30">Size</th>
                  <th className="p-3 border border-[#C5A059]/30">Bust</th>
                  <th className="p-3 border border-[#C5A059]/30">Waist</th>
                  <th className="p-3 border border-[#C5A059]/30">Hips</th>
                  <th className="p-3 border border-[#C5A059]/30">Kurta Length</th>
                  <th className="p-3 border border-[#C5A059]/30">Shoulder</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#FAF0F2] font-sans">
                {sizeChart.map((row) => (
                  <tr key={row.size} className="hover:bg-[#FAF0F2]">
                    <td className="p-3 font-bold text-[#4A1224] border">{row.size}</td>
                    <td className="p-3 border">{row.bust}</td>
                    <td className="p-3 border">{row.waist}</td>
                    <td className="p-3 border">{row.hip}</td>
                    <td className="p-3 border">{row.kurtaLength}</td>
                    <td className="p-3 border">{row.shoulder}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-[#FAF0F2] p-4 text-xs space-y-1.5 border border-[#C5A059]/30 text-[#2C2421]/80">
            <span className="font-bold text-[#4A1224] uppercase tracking-wider block">
              💡 Custom Stitching Note:
            </span>
            <p>
              Prefer a bespoke fit? Select <strong>"Custom Measurements"</strong> on any product page to provide your exact body dimensions. Our Lahore boutique master tailors will hand-stitch your lawn ensemble to perfection!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
