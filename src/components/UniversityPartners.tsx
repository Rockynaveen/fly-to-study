import { Plane } from 'lucide-react';
import { Section } from './Section';

export function UniversityPartners() {
  const partners = [
    {
      name: 'Harvard University',
      render: () => (
        <svg viewBox="0 0 300 80" className="h-14 sm:h-18 w-auto">
          <path d="M 10 10 H 65 V 50 C 65 70 37.5 80 37.5 80 C 37.5 80 10 70 10 50 Z" fill="#A51C30"/>
          <rect x="18" y="20" width="18" height="13" rx="1" fill="#FFFFFF"/>
          <text x="27" y="29" fill="#A51C30" fontFamily="Georgia, serif" fontWeight="bold" fontSize="8" textAnchor="middle">VE</text>
          <rect x="39" y="20" width="18" height="13" rx="1" fill="#FFFFFF"/>
          <text x="48" y="29" fill="#A51C30" fontFamily="Georgia, serif" fontWeight="bold" fontSize="8" textAnchor="middle">RI</text>
          <rect x="28" y="40" width="18" height="13" rx="1" fill="#FFFFFF"/>
          <text x="37" y="49" fill="#A51C30" fontFamily="Georgia, serif" fontWeight="bold" fontSize="8" textAnchor="middle">TAS</text>
          <text x="95" y="44" fill="#1E1E1E" fontFamily="Georgia, serif" fontWeight="bold" fontSize="22" letterSpacing="3">HARVARD</text>
          <text x="95" y="62" fill="#A51C30" fontFamily="Georgia, serif" fontWeight="bold" fontSize="11" letterSpacing="4">UNIVERSITY</text>
        </svg>
      ),
    },
    {
      name: 'MIT',
      render: () => (
        <svg viewBox="0 0 240 80" className="h-14 sm:h-18 w-auto">
          <rect x="10" y="15" width="14" height="55" fill="#A31F34"/>
          <rect x="30" y="15" width="14" height="35" fill="#A31F34"/>
          <rect x="50" y="15" width="14" height="55" fill="#A31F34"/>
          <rect x="70" y="15" width="14" height="55" fill="#8B8D8F"/>
          <rect x="90" y="15" width="34" height="14" fill="#A31F34"/>
          <rect x="100" y="35" width="14" height="35" fill="#A31F34"/>
          <text x="150" y="52" fill="#A31F34" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="32" letterSpacing="2">MIT</text>
        </svg>
      ),
    },
    {
      name: 'University of Oxford',
      render: () => (
        <svg viewBox="0 0 320 80" className="h-14 sm:h-18 w-auto">
          <path d="M 10 10 H 65 V 50 C 65 70 37.5 80 37.5 80 C 37.5 80 10 70 10 50 Z" fill="#002147"/>
          <path d="M 22 24 L 37.5 20 L 53 24 V 45 L 37.5 41 L 22 45 Z" fill="#FFFFFF" stroke="#D4AF37" strokeWidth="2"/>
          <path d="M 32 52 L 34 49 L 36 52 L 37.5 48 L 39 52 L 41 49 L 43 52 Z" fill="#D4AF37"/>
          <text x="95" y="42" fill="#002147" fontFamily="Georgia, serif" fontWeight="bold" fontSize="18" letterSpacing="2">UNIVERSITY OF</text>
          <text x="95" y="65" fill="#002147" fontFamily="Georgia, serif" fontWeight="900" fontSize="24" letterSpacing="3">OXFORD</text>
        </svg>
      ),
    },
    {
      name: 'University of Cambridge',
      render: () => (
        <svg viewBox="0 0 340 80" className="h-14 sm:h-18 w-auto">
          <path d="M 10 10 H 65 V 50 C 65 70 37.5 80 37.5 80 C 37.5 80 10 70 10 50 Z" fill="#A31F34"/>
          <path d="M 31 10 H 44 V 80 H 31 Z" fill="#F1BE48"/>
          <path d="M 10 32 H 65 V 45 H 10 Z" fill="#F1BE48"/>
          <rect x="29" y="30" width="17" height="17" rx="1" fill="#FFFFFF" stroke="#A31F34" strokeWidth="1.5"/>
          <text x="95" y="42" fill="#A31F34" fontFamily="Georgia, serif" fontWeight="bold" fontSize="18" letterSpacing="2">UNIVERSITY OF</text>
          <text x="95" y="65" fill="#A31F34" fontFamily="Georgia, serif" fontWeight="900" fontSize="23" letterSpacing="3">CAMBRIDGE</text>
        </svg>
      ),
    },
    {
      name: 'University of Toronto',
      render: () => (
        <svg viewBox="0 0 320 80" className="h-14 sm:h-18 w-auto">
          <path d="M 10 10 H 65 V 50 C 65 70 37.5 80 37.5 80 C 37.5 80 10 70 10 50 Z" fill="#002A5C"/>
          <path d="M 37.5 20 L 50 40 H 25 Z" fill="#FFFFFF"/>
          <path d="M 37.5 30 L 45 45 H 30 Z" fill="#002A5C"/>
          <text x="95" y="42" fill="#002A5C" fontFamily="Georgia, serif" fontWeight="bold" fontSize="18" letterSpacing="2">UNIVERSITY OF</text>
          <text x="95" y="65" fill="#002A5C" fontFamily="Georgia, serif" fontWeight="900" fontSize="24" letterSpacing="3">TORONTO</text>
        </svg>
      ),
    },
    {
      name: 'University of Melbourne',
      render: () => (
        <svg viewBox="0 0 350 80" className="h-14 sm:h-18 w-auto">
          <path d="M 10 10 H 65 V 50 C 65 70 37.5 80 37.5 80 C 37.5 80 10 70 10 50 Z" fill="#092540"/>
          <circle cx="37.5" cy="25" r="4" fill="#FFFFFF"/>
          <circle cx="25" cy="40" r="3" fill="#FFFFFF"/>
          <circle cx="50" cy="40" r="3" fill="#FFFFFF"/>
          <circle cx="37.5" cy="55" r="3" fill="#FFFFFF"/>
          <text x="95" y="42" fill="#092540" fontFamily="Georgia, serif" fontWeight="bold" fontSize="16" letterSpacing="2">THE UNIVERSITY OF</text>
          <text x="95" y="65" fill="#092540" fontFamily="Georgia, serif" fontWeight="900" fontSize="22" letterSpacing="3">MELBOURNE</text>
        </svg>
      ),
    },
    {
      name: 'NUS Singapore',
      render: () => (
        <svg viewBox="0 0 280 80" className="h-14 sm:h-18 w-auto">
          <path d="M 10 10 H 65 V 50 C 65 70 37.5 80 37.5 80 C 37.5 80 10 70 10 50 Z" fill="#003D7C"/>
          <path d="M 22 22 H 53 V 48 C 53 58 37.5 65 37.5 65 C 37.5 65 22 58 22 48 Z" fill="#EF7C00"/>
          <text x="95" y="48" fill="#003D7C" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="36" letterSpacing="3">NUS</text>
          <text x="95" y="66" fill="#EF7C00" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="10" letterSpacing="2">Singapore</text>
        </svg>
      ),
    },
    {
      name: "King's College London",
      render: () => (
        <svg viewBox="0 0 320 80" className="h-14 sm:h-18 w-auto">
          <path d="M 10 10 H 65 V 50 C 65 70 37.5 80 37.5 80 C 37.5 80 10 70 10 50 Z" fill="#C8102E"/>
          <path d="M 25 30 L 31 22 L 37.5 32 L 44 22 L 50 30 L 47 48 H 23 Z" fill="#FFFFFF"/>
          <text x="95" y="42" fill="#C8102E" fontFamily="Georgia, serif" fontWeight="bold" fontSize="18" letterSpacing="2">KING'S COLLEGE</text>
          <text x="95" y="65" fill="#C8102E" fontFamily="Georgia, serif" fontWeight="900" fontSize="24" letterSpacing="3">LONDON</text>
        </svg>
      ),
    },
  ];

  return (
    <Section className="py-10 bg-slate-50/50 overflow-hidden">
      <div className="w-full max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-12">
        
        {/* Section Header with Airplane Accent */}
        <div className="text-center mb-8 space-y-2">
          <p className="text-[#5825da] text-xs font-black tracking-widest uppercase flex items-center justify-center gap-2">
            <span>OUR GLOBAL UNIVERSITY PARTNERS</span>
          </p>
          <div className="flex items-center justify-center gap-2 text-[#5825da]/40">
            <div className="h-0.5 w-12 bg-gradient-to-r from-transparent to-[#5825da]/30" />
            <Plane className="w-3.5 h-3.5 rotate-45 text-[#5825da]" />
            <div className="h-0.5 w-12 bg-gradient-to-l from-transparent to-[#5825da]/30" />
          </div>
        </div>

        {/* Marquee Ticker Container with 3D Floating Glass Perspective */}
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xl shadow-[#5825da]/5 relative overflow-hidden group">
          
          {/* Gradient Fades on Left & Right */}
          <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-white via-white/80 to-transparent z-10 pointer-events-none" />
          <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-white via-white/80 to-transparent z-10 pointer-events-none" />

          <div className="flex overflow-hidden w-full py-2">
            {/* Ticker Row 1 */}
            <div className="flex shrink-0 animate-ticker gap-12 sm:gap-16 items-center">
              {partners.map((u, i) => {
                const RenderSvg = u.render;
                return (
                  <div
                    key={`${u.name}-${i}`}
                    className="flex items-center justify-center shrink-0 cursor-pointer p-4 bg-slate-50/80 hover:bg-white rounded-2xl border border-slate-100 hover:border-[#5825da]/30 shadow-xs hover:shadow-lg hover:scale-105 transition-all duration-300 group/partner"
                  >
                    <RenderSvg />
                  </div>
                );
              })}
            </div>

            {/* Ticker Row 2 (Duplicate for Seamless Loop) */}
            <div className="flex shrink-0 animate-ticker gap-12 sm:gap-16 items-center" aria-hidden="true">
              {partners.map((u, i) => {
                const RenderSvg = u.render;
                return (
                  <div
                    key={`dup-${u.name}-${i}`}
                    className="flex items-center justify-center shrink-0 cursor-pointer p-4 bg-slate-50/80 hover:bg-white rounded-2xl border border-slate-100 hover:border-[#5825da]/30 shadow-xs hover:shadow-lg hover:scale-105 transition-all duration-300 group/partner"
                  >
                    <RenderSvg />
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </Section>
  );
}
