import React, { useState } from 'react';
import { Ruler, CheckCircle2, Info, Sparkles } from 'lucide-react';

interface MeasurementVaultModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaveMeasurements: (measurements: any) => void;
}

export const MeasurementVaultModal: React.FC<MeasurementVaultModalProps> = ({
  isOpen,
  onClose,
  onSaveMeasurements,
}) => {
  const [form, setForm] = useState({
    bust: '38',
    waist: '32',
    hips: '40',
    kurtaLength: '42',
    armhole: '16',
    sleeveLength: '21',
    trouserLength: '38',
    specialNotes: '',
  });

  const [saved, setSaved] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveMeasurements(form);
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#FDFBF7] text-[#2C2421] w-full max-w-2xl rounded-xl shadow-2xl border-2 border-[#C5A059] overflow-hidden relative p-6 sm:p-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-[#4A1224] transition-colors"
        >
          ✕
        </button>

        <div className="flex items-center space-x-2 text-[#C5A059] text-xs font-bold uppercase tracking-widest mb-1">
          <Ruler className="w-4 h-4" />
          <span>Bespoke Tailoring Vault</span>
        </div>

        <h3 className="font-serif text-2xl font-bold text-[#4A1224] mb-2">
          Save Your Personal Tailor Fitting Profile
        </h3>
        <p className="text-xs text-gray-600 mb-6">
          Input your exact body measurements in inches. Our master tailors in Lahore will stitch your suits accordingly.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label className="text-[11px] font-bold text-[#4A1224] block mb-1">Bust (in)</label>
              <input
                type="number"
                value={form.bust}
                onChange={(e) => setForm({ ...form, bust: e.target.value })}
                className="w-full p-2 bg-white border border-gray-300 rounded text-xs focus:ring-1 focus:ring-[#C5A059]"
                required
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-[#4A1224] block mb-1">Waist (in)</label>
              <input
                type="number"
                value={form.waist}
                onChange={(e) => setForm({ ...form, waist: e.target.value })}
                className="w-full p-2 bg-white border border-gray-300 rounded text-xs focus:ring-1 focus:ring-[#C5A059]"
                required
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-[#4A1224] block mb-1">Hips (in)</label>
              <input
                type="number"
                value={form.hips}
                onChange={(e) => setForm({ ...form, hips: e.target.value })}
                className="w-full p-2 bg-white border border-gray-300 rounded text-xs focus:ring-1 focus:ring-[#C5A059]"
                required
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-[#4A1224] block mb-1">Kurta Length</label>
              <input
                type="number"
                value={form.kurtaLength}
                onChange={(e) => setForm({ ...form, kurtaLength: e.target.value })}
                className="w-full p-2 bg-white border border-gray-300 rounded text-xs focus:ring-1 focus:ring-[#C5A059]"
                required
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-[#4A1224] block mb-1">Armhole (in)</label>
              <input
                type="number"
                value={form.armhole}
                onChange={(e) => setForm({ ...form, armhole: e.target.value })}
                className="w-full p-2 bg-white border border-gray-300 rounded text-xs focus:ring-1 focus:ring-[#C5A059]"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-[#4A1224] block mb-1">Sleeve Length</label>
              <input
                type="number"
                value={form.sleeveLength}
                onChange={(e) => setForm({ ...form, sleeveLength: e.target.value })}
                className="w-full p-2 bg-white border border-gray-300 rounded text-xs focus:ring-1 focus:ring-[#C5A059]"
              />
            </div>
            <div className="col-span-2">
              <label className="text-[11px] font-bold text-[#4A1224] block mb-1">Trouser Length</label>
              <input
                type="number"
                value={form.trouserLength}
                onChange={(e) => setForm({ ...form, trouserLength: e.target.value })}
                className="w-full p-2 bg-white border border-gray-300 rounded text-xs focus:ring-1 focus:ring-[#C5A059]"
                required
              />
            </div>
          </div>

          <div>
            <label className="text-[11px] font-bold text-[#4A1224] block mb-1">
              Custom Tailoring Notes (Neckline preferences, side slit height, etc.)
            </label>
            <textarea
              rows={2}
              value={form.specialNotes}
              onChange={(e) => setForm({ ...form, specialNotes: e.target.value })}
              placeholder="e.g. Deep V-neckline with organza lace border, 18-inch side slits."
              className="w-full p-2.5 bg-white border border-gray-300 rounded text-xs focus:ring-1 focus:ring-[#C5A059]"
            />
          </div>

          <div className="p-3 bg-[#FAF0F2] rounded border border-[#C5A059]/30 flex items-center space-x-2 text-xs text-[#4A1224]">
            <Info className="w-4 h-4 text-[#C5A059] flex-shrink-0" />
            <span>
              Your fitting profile will automatically attach to any stitched order placed in this browser session.
            </span>
          </div>

          <button
            type="submit"
            className={`w-full py-3 rounded text-xs font-bold uppercase tracking-widest flex items-center justify-center space-x-2 transition-all ${
              saved
                ? 'bg-emerald-700 text-white'
                : 'bg-[#4A1224] hover:bg-[#C5A059] text-white hover:text-[#4A1224]'
            }`}
          >
            {saved ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>Fitting Profile Saved!</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Save Measurements to Atelier Vault</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};
