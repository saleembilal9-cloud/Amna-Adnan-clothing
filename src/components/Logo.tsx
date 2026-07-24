import React from 'react';
import luxuryLogoImg from '../assets/images/amna_adnan_luxury_logo_1784822548907.jpg';

interface LogoProps {
  variant?: 'horizontal' | 'compact' | 'stacked' | 'emblem' | 'full' | 'card';
  theme?: 'light' | 'dark' | 'gold' | 'cream';
  className?: string;
  showTagline?: boolean;
  useImage?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'stacked',
  theme = 'gold',
  className = '',
  showTagline = true,
  useImage = false,
}) => {
  const isDark = theme === 'dark' || theme === 'gold';
  const isCream = theme === 'cream';

  // Primary brand palette
  const primaryText = isDark ? '#FAF0FC' : '#3A0C3E';
  const secondaryText = isDark ? '#E5C687' : '#B88E3A';

  /* ========================================================================== */
  /*  PRECISE 3D INTERLOCKING DOUBLE "A" MONOGRAM BADGE                          */
  /*  Crops the exact original 3D high-fashion metallic gold & purple artwork    */
  /* ========================================================================== */
  const DoubleAMonogramBadge = ({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' | 'xl' }) => {
    const sizeClasses = {
      sm: 'w-10 h-10',
      md: 'w-12 h-12 sm:w-14 sm:h-14',
      lg: 'w-16 h-16 sm:w-20 sm:h-20',
      xl: 'w-24 h-24 sm:w-28 sm:h-28',
    }[size];

    return (
      <div
        className={`relative flex-shrink-0 overflow-hidden rounded-2xl p-[2px] bg-gradient-to-b from-[#FAF0C8] via-[#C89E3B] to-[#8A641E] shadow-[0_4px_16px_rgba(0,0,0,0.35)] group-hover:shadow-[0_6px_22px_rgba(200,158,59,0.55)] group-hover:scale-105 transition-all duration-300 ${sizeClasses}`}
        title="Amna Adnan Interlocking Double A Monogram"
      >
        <div className="relative w-full h-full rounded-[14px] overflow-hidden bg-[#FAF5EE]">
          {/* Master 3D Monogram Image Crop */}
          <img
            src={luxuryLogoImg}
            alt="Amna Adnan 3D Double A Monogram"
            className="absolute w-[245%] max-w-none h-[245%] object-cover -top-[16%] -left-[72%] transition-transform duration-500 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
          {/* Subtle Inner Bezel Glow */}
          <div className="absolute inset-0 ring-1 ring-inset ring-[#C89E3B]/40 rounded-[14px] pointer-events-none" />
        </div>
      </div>
    );
  };

  /* ========================================================================== */
  /*  LOTUS DIVIDER LINE                                                       */
  /* ========================================================================== */
  const LotusDividerLine = (
    <div className="flex items-center justify-center space-x-2 my-1.5 w-full">
      <div className="h-[1.5px] flex-1 bg-gradient-to-r from-transparent via-[#C89E3B] to-[#C89E3B]" />
      <svg viewBox="0 0 36 20" className="w-5 h-3 flex-shrink-0" fill={secondaryText}>
        <path d="M 18 1 C 16 7, 16 12, 18 15 C 20 12, 20 7, 18 1 Z" />
        <path d="M 18 12 C 13 7, 8 8, 10 13 C 13 14, 16 13, 18 12 Z" />
        <path d="M 18 12 C 23 7, 28 8, 26 13 C 23 14, 20 13, 18 12 Z" />
        <path d="M 18 13 C 12 14, 9 18, 12 19 C 15 19, 16 17, 18 13 Z" />
        <path d="M 18 13 C 24 14, 27 18, 24 19 C 21 19, 20 17, 18 13 Z" />
      </svg>
      <div className="h-[1.5px] flex-1 bg-gradient-to-l from-transparent via-[#C89E3B] to-[#C89E3B]" />
    </div>
  );

  /* ========================================================================== */
  /*  COMPLETE MASTER LOGO CARD                                                */
  /* ========================================================================== */
  if (useImage || variant === 'card' || variant === 'full') {
    return (
      <div
        className={`relative inline-flex flex-col items-center justify-center p-3 sm:p-4 rounded-3xl bg-[#FAF5EE] border-2 border-[#C89E3B] shadow-[0_8px_30px_rgba(0,0,0,0.25)] hover:shadow-[0_12px_40px_rgba(200,158,59,0.35)] transition-all duration-300 hover:scale-[1.02] group ${className}`}
      >
        <div className="relative overflow-hidden rounded-2xl border border-[#D8BF93]">
          <img
            src={luxuryLogoImg}
            alt="Amna Adnan Clothing Haute Couture Logo"
            className="w-52 sm:w-72 h-auto object-contain rounded-2xl transition-transform duration-500 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="absolute inset-2 border border-[#C89E3B]/30 rounded-2xl pointer-events-none" />
      </div>
    );
  }

  /* ========================================================================== */
  /*  EMBLEM ONLY                                                              */
  /* ========================================================================== */
  if (variant === 'emblem') {
    return (
      <div className={`cursor-pointer group ${className}`}>
        <DoubleAMonogramBadge size="md" />
      </div>
    );
  }

  /* ========================================================================== */
  /*  COMPLETE STACKED LOGO (2 A's on Top, AMNA ADNAN Below, CLOTHING Below)   */
  /* ========================================================================== */
  if (variant === 'stacked') {
    return (
      <div
        className={`flex flex-col items-center text-center select-none group cursor-pointer p-2 sm:p-3 rounded-2xl transition-all duration-300 ${
          isCream ? 'bg-[#FAF5EE] border-2 border-[#D8BF93] shadow-md' : ''
        } ${className}`}
      >
        {/* Top: Double "A" 3D Monogram Badge */}
        <div className="mb-1.5">
          <DoubleAMonogramBadge size="lg" />
        </div>

        {/* Middle: AMNA ADNAN Name */}
        <h1
          className="font-serif text-xl sm:text-2xl font-extrabold tracking-[0.3em] uppercase leading-none my-0.5"
          style={{ color: primaryText }}
        >
          AMNA ADNAN
        </h1>

        {/* Lotus Crest Line */}
        <div className="w-44 sm:w-56">{LotusDividerLine}</div>

        {/* Bottom: CLOTHING */}
        <span
          className="font-serif text-[10.5px] sm:text-xs font-bold tracking-[0.52em] uppercase -mt-0.5"
          style={{ color: secondaryText }}
        >
          CLOTHING
        </span>
      </div>
    );
  }

  /* ========================================================================== */
  /*  COMPACT LAYOUT                                                           */
  /* ========================================================================== */
  if (variant === 'compact') {
    return (
      <div className={`flex items-center space-x-3 group cursor-pointer ${className}`}>
        <DoubleAMonogramBadge size="sm" />
        <div className="flex flex-col">
          <span
            className="font-serif text-base font-extrabold tracking-[0.26em] uppercase leading-tight"
            style={{ color: primaryText }}
          >
            AMNA ADNAN
          </span>
          <span
            className="font-serif text-[9px] font-bold tracking-[0.42em] uppercase"
            style={{ color: secondaryText }}
          >
            CLOTHING
          </span>
        </div>
      </div>
    );
  }

  /* ========================================================================== */
  /*  DEFAULT HORIZONTAL NAVBAR LAYOUT                                         */
  /*  Double "A" Badge on Left | AMNA ADNAN + Lotus Line & CLOTHING on Right   */
  /* ========================================================================== */
  return (
    <div className={`flex items-center space-x-3 sm:space-x-4 group cursor-pointer ${className}`}>
      {/* 3D Monogram Badge */}
      <DoubleAMonogramBadge size="md" />

      {/* Brand Typography Block */}
      <div className="flex flex-col justify-center border-l border-[#C89E3B]/35 pl-3 sm:pl-3.5">
        {/* AMNA ADNAN */}
        <span
          className="font-serif text-lg sm:text-xl font-extrabold tracking-[0.28em] uppercase leading-none transition-colors duration-300"
          style={{ color: primaryText }}
        >
          AMNA ADNAN
        </span>

        {/* Tagline: CLOTHING • HAUTE ATELIER */}
        {showTagline && (
          <div className="flex items-center space-x-2 mt-1">
            <span
              className="text-[9.5px] sm:text-[10px] font-serif font-bold tracking-[0.42em] uppercase"
              style={{ color: secondaryText }}
            >
              CLOTHING
            </span>
            <span className="text-[#C89E3B] text-[8px]">•</span>
            <span className="text-[8.5px] font-mono tracking-widest text-[#C89E3B]/90 uppercase">
              LAHORE
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
