import React, { useState, useEffect } from 'react';
import { Sparkles, Scissors, Volume2, VolumeX, ArrowUpRight, Compass, Ruler, Flame, Play, Pause } from 'lucide-react';
import primaryModelImg from '../assets/images/editorial_lawn_model_2_1784767462044.jpg';

interface EditorialHeroProps {
  onOpenMixMatch: () => void;
  onOpenStyleQuiz: () => void;
  onOpenMeasurementVault: () => void;
  onExploreCatalog: () => void;
}

export const EditorialHero: React.FC<EditorialHeroProps> = ({
  onOpenMixMatch,
  onOpenStyleQuiz,
  onOpenMeasurementVault,
  onExploreCatalog,
}) => {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [activeHotspot, setActiveHotspot] = useState<number | null>(null);

  // Synth Audio Ambient Player for Atelier Ambience
  useEffect(() => {
    let audioCtx: AudioContext | null = null;
    let osc1: OscillatorNode | null = null;
    let osc2: OscillatorNode | null = null;
    let gain: GainNode | null = null;

    if (isPlayingAudio) {
      try {
        audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
        gain = audioCtx.createGain();
        gain.gain.value = 0.05; // Gentle ambient sound

        osc1 = audioCtx.createOscillator();
        osc2 = audioCtx.createOscillator();

        // Soft oriental pentatonic harmonic tone
        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(220, audioCtx.currentTime); // A3

        osc2.type = 'triangle';
        osc2.frequency.setValueAtTime(329.63, audioCtx.currentTime); // E4

        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(audioCtx.destination);

        osc1.start();
        osc2.start();
      } catch (err) {
        console.warn('Audio Context error:', err);
      }
    }

    return () => {
      if (osc1) osc1.stop();
      if (osc2) osc2.stop();
      if (audioCtx) audioCtx.close();
    };
  }, [isPlayingAudio]);

  return (
    <section className="relative bg-[#F8F5FB] text-[#2D1A36] border-b border-[#9A69B5]/30 overflow-hidden">
      {/* Ticker Banner */}
      <div className="bg-[#3D1E4A] py-2 border-b border-[#9A69B5]/30 text-[10px] font-mono tracking-widest uppercase overflow-hidden whitespace-nowrap flex items-center">
        <div className="animate-marquee flex items-center space-x-12 text-[#C5A059]">
          <span>★ AMNA ADNAN HAUTE COUTURE '26</span>
          <span>• LAHORE ATELIER TAILORING</span>
          <span>★ WORLDWIDE EXPRESS SHIPPING</span>
          <span>• AMNA ADNAN HAUTE COUTURE '26</span>
          <span>★ LAHORE ATELIER TAILORING</span>
          <span>• WORLDWIDE EXPRESS SHIPPING</span>
        </div>
      </div>

      {/* Main Asymmetrical Split Hero */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Editorial Copy & Action Hub */}
        <div className="lg:col-span-7 space-y-7 z-10">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 bg-[#EFE8F4] border border-[#9A69B5]/60 rounded-full text-xs text-[#3D1E4A] font-mono uppercase font-bold tracking-widest shadow-sm">
            <Flame className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Luxury Summer Collection '26</span>
          </div>

          <div className="space-y-3">
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#3D1E4A] leading-[1.08]">
              The Art of <br />
              <span className="gold-shimmer italic font-normal">Lilac & Gold</span> Couture.
            </h1>
            <p className="text-sm sm:text-base text-[#594263] font-sans font-light max-w-xl leading-relaxed">
              Handcrafted chikankari embroidery, pure silk accents, and custom fitting tailored individually in our Lahore atelier.
            </p>
          </div>

          {/* Interactive Feature Trigger Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-1">
            <button
              onClick={onOpenMixMatch}
              className="p-4 rounded-xl bg-white border border-[#E1D4E8] hover:border-[#3D1E4A] hover:shadow-xl transition-all text-left group shadow-sm flex flex-col justify-between space-y-3"
            >
              <div className="flex items-center justify-between">
                <Scissors className="w-4 h-4 text-[#3D1E4A] group-hover:scale-110 transition-transform" />
                <ArrowUpRight className="w-3.5 h-3.5 text-[#C5A059]" />
              </div>
              <div>
                <span className="font-serif font-bold text-xs uppercase block text-[#3D1E4A]">
                  Mix & Match Studio
                </span>
                <span className="text-[10px] text-[#594263] block mt-0.5">
                  Custom Outfit Builder
                </span>
              </div>
            </button>

            <button
              onClick={onOpenStyleQuiz}
              className="p-4 rounded-xl bg-white border border-[#E1D4E8] hover:border-[#3D1E4A] hover:shadow-xl transition-all text-left group shadow-sm flex flex-col justify-between space-y-3"
            >
              <div className="flex items-center justify-between">
                <Compass className="w-4 h-4 text-[#3D1E4A]" />
                <ArrowUpRight className="w-3.5 h-3.5 text-[#C5A059]" />
              </div>
              <div>
                <span className="font-serif font-bold text-xs uppercase block text-[#3D1E4A]">
                  Style Matcher
                </span>
                <span className="text-[10px] text-[#594263] block mt-0.5">
                  Aesthetic Quiz
                </span>
              </div>
            </button>

            <button
              onClick={onOpenMeasurementVault}
              className="p-4 rounded-xl bg-white border border-[#E1D4E8] hover:border-[#3D1E4A] hover:shadow-xl transition-all text-left group shadow-sm flex flex-col justify-between space-y-3"
            >
              <div className="flex items-center justify-between">
                <Ruler className="w-4 h-4 text-[#3D1E4A]" />
                <ArrowUpRight className="w-3.5 h-3.5 text-[#C5A059]" />
              </div>
              <div>
                <span className="font-serif font-bold text-xs uppercase block text-[#3D1E4A]">
                  Tailor Vault
                </span>
                <span className="text-[10px] text-[#594263] block mt-0.5">
                  Body Measurements
                </span>
              </div>
            </button>
          </div>

          {/* Primary CTA & Atelier Audio Experience */}
          <div className="pt-4 flex flex-wrap items-center gap-4">
            <button
              onClick={onExploreCatalog}
              className="px-8 py-4 bg-[#3D1E4A] text-[#F8F5FB] rounded-xl font-serif font-bold text-sm uppercase tracking-widest hover:bg-[#C5A059] hover:text-[#3D1E4A] transition-all shadow-xl flex items-center space-x-2"
            >
              <span>Explore High-Lawn Catalog</span>
              <Sparkles className="w-4 h-4" />
            </button>

            {/* Atelier Sound Toggle */}
            <button
              onClick={() => setIsPlayingAudio(!isPlayingAudio)}
              className="px-4 py-3.5 border border-[#9A69B5]/60 rounded-xl text-xs font-mono uppercase tracking-wider hover:bg-[#3D1E4A] hover:text-[#F8F5FB] text-[#3D1E4A] transition-all flex items-center space-x-2 bg-white shadow-sm"
              title="Atelier Sound Ambience"
            >
              {isPlayingAudio ? (
                <>
                  <Volume2 className="w-4 h-4 text-purple-600 animate-pulse" />
                  <span>Atelier Ambience (Playing)</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-4 h-4 text-[#C5A059]" />
                  <span>Atelier Sound Atmosphere</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right High Fashion Interactive Model Frame */}
        <div className="lg:col-span-5 relative">
          <div className="relative rounded-2xl overflow-hidden border-2 border-[#9A69B5] shadow-2xl aspect-[3/4] group">
            <img
              src={primaryModelImg}
              alt="Amna Adnan Lawn Editorial Model"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />

            {/* Interactive Hotspot 1: Gold Tilla Neckline */}
            <div
              className="absolute top-[28%] left-[45%] z-20 cursor-pointer group/spot"
              onMouseEnter={() => setActiveHotspot(1)}
              onMouseLeave={() => setActiveHotspot(null)}
            >
              <div className="w-6 h-6 bg-[#C5A059] text-white rounded-full flex items-center justify-center font-bold text-xs animate-ping absolute opacity-75"></div>
              <div className="w-6 h-6 bg-[#C5A059] text-white rounded-full flex items-center justify-center font-bold text-xs shadow-lg relative border-2 border-white">
                +
              </div>

              {activeHotspot === 1 && (
                <div className="absolute left-8 top-0 w-52 bg-[#3D1E4A]/95 backdrop-blur-md text-white p-3.5 rounded-xl border border-[#C5A059] text-xs space-y-1 shadow-2xl z-30">
                  <span className="font-serif font-bold text-[#C5A059] block">Hand-stitched Zari Lapel</span>
                  <p className="text-[10px] text-gray-200">
                    24K gold foil thread embroidery over silk backing.
                  </p>
                </div>
              )}
            </div>

            {/* Interactive Hotspot 2: Silk Organza Dupatta */}
            <div
              className="absolute top-[60%] right-[25%] z-20 cursor-pointer group/spot"
              onMouseEnter={() => setActiveHotspot(2)}
              onMouseLeave={() => setActiveHotspot(null)}
            >
              <div className="w-6 h-6 bg-[#C5A059] text-white rounded-full flex items-center justify-center font-bold text-xs animate-ping absolute opacity-75"></div>
              <div className="w-6 h-6 bg-[#C5A059] text-white rounded-full flex items-center justify-center font-bold text-xs shadow-lg relative border-2 border-white">
                +
              </div>

              {activeHotspot === 2 && (
                <div className="absolute right-8 top-0 w-52 bg-[#3D1E4A]/95 backdrop-blur-md text-white p-3.5 rounded-xl border border-[#C5A059] text-xs space-y-1 shadow-2xl z-30">
                  <span className="font-serif font-bold text-[#C5A059] block">Digital Organza Drape</span>
                  <p className="text-[10px] text-gray-200">
                    Hand-painted floral motifs with scalloped borders.
                  </p>
                </div>
              )}
            </div>

            {/* Floating Luxury Stamp */}
            <div className="absolute bottom-4 left-4 bg-[#3D1E4A]/90 backdrop-blur-md p-3.5 rounded-xl border border-[#9A69B5]/50 text-xs text-[#F8F5FB]">
              <span className="font-serif font-bold text-[#C5A059] block">Editorial Outfit:</span>
              <span className="font-mono text-[11px]">AA-LAWN-002 • Lilac & Zari Suite</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
