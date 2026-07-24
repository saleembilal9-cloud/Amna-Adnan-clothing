import React, { useState } from 'react';
import { Award, CheckCircle2 } from 'lucide-react';
import fabricZoomImg from '../assets/images/embroidered_lawn_fabric_zoom_1784767485290.jpg';

interface StepDetail {
  id: number;
  title: string;
  sub: string;
  description: string;
  specs: string[];
  image: string;
  badge: string;
}

const STEPS: StepDetail[] = [
  {
    id: 1,
    title: 'Fine Organic Cotton Weave',
    sub: 'Breathable & Ultra-Soft Yarn',
    description: 'Ultra-light, cloud-soft fabric woven to breathe effortlessly in tropical climates with zero shrinkage.',
    specs: ['Fine Thread Count', 'Anti-Pilling Finish', 'Zero Shrinkage'],
    image: 'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&q=80&w=800',
    badge: 'Raw Fabric Stage',
  },
  {
    id: 2,
    title: 'Precision Schiffli Cutwork',
    sub: 'Intricate Floral Eyelet Embroidery',
    description: 'Precision laser cutwork creates delicate lace patterns with non-fraying borders and elegant texture.',
    specs: ['High Stitch Density', 'Non-Fraying Edges', 'Lace Elegance'],
    image: fabricZoomImg,
    badge: 'Cutwork Stage',
  },
  {
    id: 3,
    title: 'Metallic Zari Threadwork',
    sub: 'Gold Foil & Silk Accents',
    description: 'Master embroiderers in Lahore lay down metallic tilla wire with soft resham silk for a subtle glimmer.',
    specs: ['Skin-Safe Backing', 'Metallic Gold Thread', 'Resham Accents'],
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=800',
    badge: 'Tilla Embellishment',
  },
  {
    id: 4,
    title: 'Lahore Bespoke Fitting',
    sub: 'Tailoring & Pearl Finishing',
    description: 'Individually tailored by seasoned couturiers featuring hand-stitched pearl buttons and scalloped trims.',
    specs: ['Custom Fitting', 'Organza Inserts', 'Double Stitching'],
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800',
    badge: 'Atelier Tailoring',
  },
];

export const AtelierCraftHub: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(0);
  const current = STEPS[activeStep];

  return (
    <section className="py-16 bg-[#F8F5FB] text-[#2D1A36] border-t border-b border-[#9A69B5]/20 relative overflow-hidden">
      {/* Background Soft Lilac Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#9A69B5]/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 relative z-10">
        {/* Section Header */}
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 bg-[#3D1E4A] border border-[#C5A059] rounded-full text-[11px] text-[#C5A059] font-mono uppercase font-bold tracking-widest shadow-sm">
            <Award className="w-3.5 h-3.5" />
            <span>Atelier Craft Blueprint</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#3D1E4A]">
            How Amna Adnan Ensembles Are <span className="text-[#C5A059] italic font-normal">Crafted</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#594263] font-sans font-light">
            Step through our 4-stage Lahore atelier process from raw cotton yarn to bespoke haute couture.
          </p>
        </div>

        {/* Step Navigation Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {STEPS.map((s, idx) => {
            const isActive = activeStep === idx;
            return (
              <button
                key={s.id}
                onClick={() => setActiveStep(idx)}
                className={`p-4 rounded-xl border text-left transition-all relative overflow-hidden shadow-sm ${
                  isActive
                    ? 'bg-[#3D1E4A] border-[#3D1E4A] shadow-lg text-white'
                    : 'bg-white border-[#E1D4E8] text-[#594263] hover:border-[#3D1E4A] hover:text-[#3D1E4A]'
                }`}
              >
                <div className={`text-[10px] font-mono uppercase font-bold mb-1 ${isActive ? 'text-[#C5A059]' : 'text-[#9A69B5]'}`}>
                  Stage 0{s.id}
                </div>
                <div className={`font-serif font-bold text-xs sm:text-sm truncate ${isActive ? 'text-white' : 'text-[#3D1E4A]'}`}>
                  {s.title.split(' ')[0]} {s.title.split(' ')[1]}
                </div>
                <div className="text-[10px] opacity-75 truncate mt-0.5">{s.badge}</div>
                {isActive && (
                  <div className="absolute bottom-0 inset-x-0 h-1 bg-[#C5A059]"></div>
                )}
              </button>
            );
          })}
        </div>

        {/* Active Stage Display Card */}
        <div className="bg-white rounded-2xl border border-[#E1D4E8] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-md">
          {/* Stage Visual */}
          <div className="lg:col-span-6 relative rounded-xl overflow-hidden border border-[#E1D4E8] aspect-video sm:aspect-[4/3] group shadow-sm">
            <img
              src={current.image}
              alt={current.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-4 left-4 bg-[#3D1E4A]/90 backdrop-blur-md px-3 py-1 rounded text-[#C5A059] text-[10px] font-mono font-bold uppercase border border-[#C5A059]/40">
              {current.badge}
            </div>
          </div>

          {/* Stage Text & Specs */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              <span className="text-xs font-mono text-[#C5A059] uppercase font-bold tracking-widest block">
                Atelier Stage 0{current.id} of 04
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#3D1E4A] mt-1">
                {current.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#9A69B5] font-medium mt-1">
                {current.sub}
              </p>
            </div>

            <p className="text-xs sm:text-sm text-[#594263] leading-relaxed font-sans font-light">
              {current.description}
            </p>

            {/* Spec Badges */}
            <div className="space-y-2 pt-2 border-t border-[#E1D4E8]">
              <span className="text-[10px] font-mono uppercase font-bold text-[#3D1E4A] block">
                Quality Standards:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {current.specs.map((sp) => (
                  <div
                    key={sp}
                    className="p-2.5 bg-[#F8F5FB] border border-[#E1D4E8] rounded-lg text-[11px] font-bold text-[#3D1E4A] flex items-center space-x-1.5"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A059] flex-shrink-0" />
                    <span className="truncate">{sp}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

