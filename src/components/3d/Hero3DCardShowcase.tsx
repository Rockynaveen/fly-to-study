import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plane, ArrowRight, Sparkles, Navigation, GraduationCap, ShieldCheck, Award } from 'lucide-react';
import { Tilt3DCard } from '../Tilt3DCard';

export interface DestinationItem {
  id: string;
  name: string;
  flag: string;
  code: string;
  universities: string;
  courses: string;
  scholarships: string;
  visaSuccess: string;
  popularFor: string;
  image: string;
}

export const HERO_DESTINATIONS: DestinationItem[] = [
  {
    id: 'uk',
    name: 'United Kingdom',
    flag: '🇬🇧',
    code: 'gb',
    universities: '150+ Top Universities',
    courses: '2,000+ STEM & Mgmt Courses',
    scholarships: 'Up to £10,000 Aid',
    visaSuccess: '99.2% Visa Success',
    popularFor: '1-Year Masters & PSW Visa',
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=600&h=400&fit=crop',
  },
  {
    id: 'usa',
    name: 'United States',
    flag: '🇺🇸',
    code: 'us',
    universities: '300+ Ivy & State Unis',
    courses: '5,000+ Specializations',
    scholarships: 'Merit & TA/RA Grants',
    visaSuccess: '98.5% Visa Success',
    popularFor: '3-Year OPT & High ROI',
    image: 'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?w=600&h=400&fit=crop',
  },
  {
    id: 'canada',
    name: 'Canada',
    flag: '🇨🇦',
    code: 'ca',
    universities: '90+ Designated Inst.',
    courses: '1,500+ Co-op Programs',
    scholarships: 'Provincial & Entrance Grants',
    visaSuccess: '98.9% Visa Success',
    popularFor: '3-Year PGWP & Easy PR Pathway',
    image: 'https://images.unsplash.com/photo-1519832979-6fa011b87667?w=600&h=400&fit=crop',
  },
  {
    id: 'australia',
    name: 'Australia',
    flag: '🇦🇺',
    code: 'au',
    universities: '40+ Group of Eight Unis',
    courses: '1,800+ CRICOS Courses',
    scholarships: '20% to 50% Fee Waivers',
    visaSuccess: '99.0% Visa Success',
    popularFor: 'Post-Study Work Rights',
    image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=600&h=400&fit=crop',
  },
  {
    id: 'germany',
    name: 'Germany',
    flag: '🇩🇪',
    code: 'de',
    universities: '80+ Public & TU9 Unis',
    courses: '1,000+ English Degrees',
    scholarships: 'Zero Tuition Fees',
    visaSuccess: '99.4% Visa Success',
    popularFor: '18-Month Job Seeker Visa',
    image: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=600&h=400&fit=crop',
  },
  {
    id: 'ireland',
    name: 'Ireland',
    flag: '🇮🇪',
    code: 'ie',
    universities: '30+ Top Institutions',
    courses: '800+ Tech & Pharma Degrees',
    scholarships: 'Government & College Aid',
    visaSuccess: '98.8% Visa Success',
    popularFor: 'Silicon Valley Tech Hub',
    image: 'https://images.unsplash.com/photo-1590089415225-401ed6f9db8e?w=600&h=400&fit=crop',
  },
];

export function Hero3DCardShowcase() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activeItem = HERO_DESTINATIONS[selectedIdx];

  return (
    <div className="w-full relative flex flex-col items-center justify-center py-4 select-none">
      
      {/* Flight Route Indicator Bar */}
      <div className="w-full flex items-center justify-between bg-white/90 backdrop-blur-xl border border-[#5825da]/20 px-4 py-2.5 rounded-2xl shadow-lg mb-6 z-10">
        <div className="flex items-center gap-2">
          <span className="text-xl">🇮🇳</span>
          <span className="font-extrabold text-slate-900 text-xs sm:text-sm">India</span>
        </div>

        {/* Animated Flight Path Line */}
        <div className="flex-1 mx-4 relative h-2 bg-slate-100 rounded-full overflow-hidden flex items-center">
          <motion.div
            className="h-full bg-gradient-to-r from-[#5825da] via-[#6c3ce9] to-emerald-500 rounded-full"
            initial={{ width: '0%' }}
            animate={{ width: `${((selectedIdx + 1) / HERO_DESTINATIONS.length) * 100}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
          <motion.div
            className="absolute top-1/2 -translate-y-1/2 text-[#5825da]"
            animate={{ left: `${(selectedIdx / (HERO_DESTINATIONS.length - 1)) * 85 + 5}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <Plane className="w-4 h-4 -rotate-12 fill-[#5825da]" />
          </motion.div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xl">{activeItem.flag}</span>
          <span className="font-extrabold text-[#5825da] text-xs sm:text-sm">{activeItem.name}</span>
        </div>
      </div>

      {/* Main 3D Active Card Showcase */}
      <div className="w-full relative min-h-[380px] sm:min-h-[420px] flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeItem.id}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -20 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="w-full"
          >
            <Tilt3DCard className="w-full">
              <div className="w-full bg-white/95 backdrop-blur-2xl rounded-3xl p-6 border border-slate-200/80 shadow-2xl shadow-[#5825da]/15 relative overflow-hidden group">
                
                {/* Background Image Header with Gradient Overlay */}
                <div className="h-44 sm:h-52 -mx-6 -mt-6 mb-5 relative overflow-hidden rounded-t-3xl">
                  <img
                    src={activeItem.image}
                    alt={activeItem.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
                  
                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="text-2xl bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-xl shadow-md border border-white/40">
                      {activeItem.flag}
                    </span>
                    <span className="text-xs font-black bg-[#5825da] text-white px-3 py-1 rounded-full shadow-md">
                      {activeItem.visaSuccess}
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <p className="text-[11px] font-extrabold uppercase tracking-widest text-amber-300 flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" /> Direct University Partner
                    </p>
                    <h3 className="text-2xl sm:text-3xl font-black text-white leading-tight">
                      Study in {activeItem.name}
                    </h3>
                  </div>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-2 gap-3 mb-5">
                  <div className="bg-slate-50/80 p-2.5 rounded-xl border border-slate-100 flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#5825da]/10 flex items-center justify-center shrink-0">
                      <GraduationCap className="w-4 h-4 text-[#5825da]" />
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500 font-bold uppercase">Universities</p>
                      <p className="text-xs font-extrabold text-slate-900 leading-tight">{activeItem.universities}</p>
                    </div>
                  </div>

                  <div className="bg-slate-50/80 p-2.5 rounded-xl border border-slate-100 flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#5825da]/10 flex items-center justify-center shrink-0">
                      <Award className="w-4 h-4 text-[#5825da]" />
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500 font-bold uppercase">Scholarship</p>
                      <p className="text-xs font-extrabold text-[#5825da] leading-tight">{activeItem.scholarships}</p>
                    </div>
                  </div>

                  <div className="bg-slate-50/80 p-2.5 rounded-xl border border-slate-100 flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#5825da]/10 flex items-center justify-center shrink-0">
                      <Navigation className="w-4 h-4 text-[#5825da]" />
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500 font-bold uppercase">Programs</p>
                      <p className="text-xs font-extrabold text-slate-900 leading-tight">{activeItem.courses}</p>
                    </div>
                  </div>

                  <div className="bg-slate-50/80 p-2.5 rounded-xl border border-slate-100 flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#5825da]/10 flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-4 h-4 text-[#5825da]" />
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500 font-bold uppercase">Key Benefit</p>
                      <p className="text-xs font-extrabold text-slate-900 leading-tight">{activeItem.popularFor}</p>
                    </div>
                  </div>
                </div>

                {/* Bottom CTA */}
                <a
                  href="#contact"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#5825da] hover:bg-[#4319b8] text-white font-extrabold text-xs py-3 px-5 rounded-xl transition-all shadow-md hover:shadow-lg group/btn"
                >
                  <span>Apply For {activeItem.name} 2026 Intakes</span>
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </a>

              </div>
            </Tilt3DCard>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Destination Selector Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 mt-5 z-10">
        {HERO_DESTINATIONS.map((dest, idx) => {
          const isActive = idx === selectedIdx;
          return (
            <button
              key={dest.id}
              onClick={() => setSelectedIdx(idx)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-extrabold transition-all duration-300 ${
                isActive
                  ? 'bg-[#5825da] text-white shadow-md shadow-[#5825da]/30 scale-105'
                  : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200/80'
              }`}
            >
              <span>{dest.flag}</span>
              <span>{dest.name}</span>
            </button>
          );
        })}
      </div>

    </div>
  );
}
