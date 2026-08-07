import { Sparkles, GraduationCap, ShieldCheck, PlaneTakeoff } from 'lucide-react';
import { Section } from './Section';

export function ServicesAndTestimonials() {
  const categories = [
    { id: 'admissions', label: 'Admissions & Filing', icon: GraduationCap },
    { id: 'visa', label: 'Visa & Financials', icon: ShieldCheck },
    { id: 'departure', label: 'Pre-Departure', icon: PlaneTakeoff },
  ];

  return (
    <Section id="services" className="py-10 font-inter">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 lg:px-12 text-center">
        {/* Section Header */}
        <div className="inline-flex items-center gap-2 bg-white/20 border border-white/30 px-4 py-2 rounded-full text-[#5825da] text-xs font-bold uppercase backdrop-blur-md">
          <Sparkles className="w-4 h-4" />
          <span>WHAT DO WE DO</span>
        </div>
        <h2 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
          Our Premium <br className="hidden sm:inline" />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-400">
            Study Abroad Services
          </span>
        </h2>
        <p className="mt-5 max-w-2xl mx-auto text-lg text-[#5825da]">
          End‑to‑end expert guidance for university selection, scholarship filing, visa clearance, and campus departure.
        </p>
        {/* Cards Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <div key={cat.id} className="flex flex-col items-center p-6 bg-white/10 backdrop-blur-lg rounded-xl border border-[#5825da]/40 hover:scale-105 transform transition-shadow duration-300">
                  <Icon className="w-8 h-8 text-[#5825da] mb-4" />
                  <span className="text-xs font-bold text-[#5825da]">{cat.label}</span>
                </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
