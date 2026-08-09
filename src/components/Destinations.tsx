import { Plane, ArrowRight } from 'lucide-react';
import { allCountries } from '../data/siteData';
import { Section } from './Section';
import { Tilt3DCard } from './Tilt3DCard';

export function Destinations() {
  return (
    <Section id="destinations" className="py-12 bg-white relative overflow-hidden">
      <div className="w-full max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-12">
          <div>
            <p className="text-[#5825da] text-xs font-bold tracking-widest uppercase mb-2 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#5825da] animate-ping" />
              TOP STUDY DESTINATIONS
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight flex items-center gap-2">
              Choose Your Dream Destination
            </h2>
            <div className="flex items-center gap-2 mt-2">
              <span className="h-0.5 w-16 bg-gradient-to-r from-[#5825da] to-transparent rounded-full" />
              <Plane className="w-4 h-4 text-[#5825da] -rotate-12" />
            </div>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-[#5825da] font-bold text-sm hover:underline group"
          >
            <span>View All Countries</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>

      {/* Edge Fades */}
      <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

      {/* Infinite Continuous Marquee */}
      <div className="flex overflow-hidden group py-4">
        <div className="flex shrink-0 animate-ticker gap-6 items-center">
          {allCountries.map((c, i) => (
            <Tilt3DCard key={`${c.name}-${i}`} className="w-56 sm:w-64 shrink-0">
              <a
                href="#contact"
                className="block group/card bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-md hover:shadow-xl hover:border-[#5825da]/40 transition-all duration-300 relative"
              >
                {/* Image header */}
                <div className="h-36 bg-slate-100 relative overflow-hidden">
                  <img
                    src={c.image || `https://images.unsplash.com/photo-1541849546-216549ae216d?w=500&h=300&fit=crop`}
                    alt={c.name}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1541849546-216549ae216d?w=500&h=300&fit=crop';
                    }}
                    className="w-full h-full object-cover group-hover/card:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-60" />
                  
                  {/* Flag badge top left */}
                  <div className="absolute top-3 left-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md shadow-md p-1 flex items-center justify-center border border-white">
                    <img src={`https://flagcdn.com/w80/${c.code}.png`} alt={`${c.name} flag`} className="w-6 h-auto rounded-full" />
                  </div>
                </div>

                {/* Details */}
                <div className="p-4 flex items-center justify-between">
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-base group-hover/card:text-[#5825da] transition-colors">{c.name}</h3>
                    <p className="text-slate-500 text-xs font-semibold">{c.universities}</p>
                  </div>
                  {/* Circle button */}
                  <div className="w-8 h-8 rounded-full bg-[#5825da] text-white flex items-center justify-center group-hover/card:scale-110 shadow-md group-hover/card:shadow-lg transition-all">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </a>
            </Tilt3DCard>
          ))}
        </div>

        <div className="flex shrink-0 animate-ticker gap-6 items-center" aria-hidden="true">
          {allCountries.map((c, i) => (
            <Tilt3DCard key={`${c.name}-dup-${i}`} className="w-56 sm:w-64 shrink-0">
              <a
                href="#contact"
                className="block group/card bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-md hover:shadow-xl hover:border-[#5825da]/40 transition-all duration-300 relative"
              >
                <div className="h-36 bg-slate-100 relative overflow-hidden">
                  <img
                    src={c.image || `https://images.unsplash.com/photo-1541849546-216549ae216d?w=500&h=300&fit=crop`}
                    alt={c.name}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1541849546-216549ae216d?w=500&h=300&fit=crop';
                    }}
                    className="w-full h-full object-cover group-hover/card:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-60" />
                  <div className="absolute top-3 left-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md shadow-md p-1 flex items-center justify-center border border-white">
                    <img src={`https://flagcdn.com/w80/${c.code}.png`} alt={`${c.name} flag`} className="w-6 h-auto rounded-full" />
                  </div>
                </div>

                <div className="p-4 flex items-center justify-between">
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-base group-hover/card:text-[#5825da] transition-colors">{c.name}</h3>
                    <p className="text-slate-500 text-xs font-semibold">{c.universities}</p>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-[#5825da] text-white flex items-center justify-center group-hover/card:scale-110 shadow-md group-hover/card:shadow-lg transition-all">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </a>
            </Tilt3DCard>
          ))}
        </div>
      </div>
    </Section>
  );
}
