import React from 'react';

interface SakinaaLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

export const SakinaaLogo: React.FC<SakinaaLogoProps> = ({ 
  size = 'md',
  showText = true 
}) => {
  const sizeMap = {
    sm: { box: 'w-9 h-9', svg: 'w-6 h-6', text: 'text-lg', badge: 'text-[10px]' },
    md: { box: 'w-11 h-11', svg: 'w-8 h-8', text: 'text-2xl', badge: 'text-xs' },
    lg: { box: 'w-16 h-16', svg: 'w-12 h-12', text: 'text-4xl', badge: 'text-sm' },
  };

  const dimensions = sizeMap[size];

  return (
    <div className="flex items-center gap-3 group select-none">
      {/* Aesthetic Calligraphy Badge (Khat Tsuluts Motif) */}
      <div className={`relative ${dimensions.box} rounded-2xl bg-gradient-to-br from-[#4B3621] via-[#3E2723] to-[#2C1A14] text-[#FDF6E3] flex items-center justify-center shadow-lg border border-[#D4A373]/60 group-hover:scale-105 transition-transform duration-300 overflow-hidden`}>
        
        {/* Delicate golden arched background ring */}
        <div className="absolute inset-0 rounded-2xl border border-[#D4A373]/30 scale-90 pointer-events-none" />
        
        {/* Soft background glow */}
        <div className="absolute -top-3 -right-3 w-8 h-8 bg-[#D4A373]/20 rounded-full blur-xs" />

        {/* Khat Tsuluts Styled Vector SVG for "Sakinaa" (سكينة) */}
        <svg 
          viewBox="0 0 100 100" 
          className={`${dimensions.svg} text-[#FDF6E3] fill-current drop-shadow-xs transition-colors group-hover:text-[#D4A373]`}
          aria-label="Khat Tsuluts Sakinaa Logo"
        >
          {/* Crescent & Floral Base Decor */}
          <path d="M 20,70 A 35,35 0 0,0 80,70 A 38,38 0 0,1 20,70 Z" fill="#D4A373" opacity="0.3" />
          
          {/* Main Calligraphic Curve (Thuluth Sakina - س ك ي ن ة) */}
          {/* Sin (س) Teeth & Flow */}
          <path d="M 82 48 C 80 40, 75 40, 73 48 C 71 40, 67 40, 65 48 C 63 56, 56 62, 48 62 L 35 62 C 28 62, 22 56, 22 48 C 22 38, 30 32, 38 32 C 45 32, 50 38, 52 44" 
                fill="none" stroke="currentColor" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          
          {/* Kaf (ك) Upper flourish and sword top */}
          <path d="M 66 22 L 42 42 C 40 44, 38 48, 38 52" 
                fill="none" stroke="#D4A373" strokeWidth="4.5" strokeLinecap="round" />
          
          {/* Ta Marbutah (ة) & Nun (ن) Loops */}
          <circle cx="28" cy="46" r="4" fill="currentColor" />
          <circle cx="58" cy="32" r="3" fill="#D4A373" />
          
          {/* Tsuluts Diacritic Marks (Harakat, Sukun, Fatha, Dammah flourish) */}
          {/* Fatha top right */}
          <path d="M 76 28 L 84 22" stroke="#D4A373" strokeWidth="3" strokeLinecap="round" />
          {/* Sukun circle accent */}
          <circle cx="48" cy="24" r="2.5" fill="none" stroke="currentColor" strokeWidth="2" />
          {/* Small decorative diamond (Nuqta) */}
          <polygon points="36,20 39,23 36,26 33,23" fill="#D4A373" />
        </svg>

        {/* Small Sparkle Accent */}
        <span className="absolute bottom-1 right-1 text-[8px] text-[#D4A373] animate-pulse">✨</span>
      </div>

      {/* Text Branding */}
      {showText && (
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5">
            <h1 className={`font-serif-title font-bold ${dimensions.text} text-[#4B3621] tracking-tight group-hover:text-[#6B4E3D] transition-colors`}>
              Sakinaa<span className="text-[#D4A373]">.Space</span>
            </h1>
            <span className={`px-2 py-0.5 rounded-full bg-[#E6D5B8] text-[#5D4037] font-semibold font-cute ${dimensions.badge} border border-[#D5B9B2]/50 shadow-2xs`}>
              🌸 Estetik & Warm
            </span>
          </div>
          <p className="text-[11px] text-[#8D6E63] font-cute -mt-0.5 font-medium hidden sm:block">
            Ruang Hangat Penenang Overthinking & Anxiety ☕✨
          </p>
        </div>
      )}
    </div>
  );
};
