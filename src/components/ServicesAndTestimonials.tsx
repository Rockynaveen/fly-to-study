import { Sparkles, GraduationCap, ShieldCheck, PlaneTakeoff, Compass, DollarSign, Home, ArrowRight } from 'lucide-react';
import { Section } from './Section';
import { Tilt3DCard } from './Tilt3DCard';

export function ServicesAndTestimonials() {
  const services = [
    {
      id: 'admissions',
      label: 'University Admissions & Filing',
      desc: 'Expert profile evaluation, shortlisting 1,000+ top universities & error-free application processing.',
      icon: GraduationCap,
      color: 'from-purple-500 to-[#5825da]'
    },
    {
      id: 'visa',
      label: '100% Visa & Financial Guidance',
      desc: 'Visa interview prep, proof of funds documentation, and fast-track education loan assistance.',
      icon: ShieldCheck,
      color: 'from-[#5825da] to-[#4319b8]'
    },
    {
      id: 'scholarship',
      label: 'Scholarships & Grants',
      desc: 'Identify merit-based awards, bursaries, and tuition fee waivers up to 100%.',
      icon: DollarSign,
      color: 'from-[#6c3ce9] to-[#5825da]'
    },
    {
      id: 'sop',
      label: 'SOP & LOR Drafting',
      desc: 'Custom compelling Statement of Purpose and Recommendation Letters crafted by senior counsellors.',
      icon: Compass,
      color: 'from-indigo-600 to-[#5825da]'
    },
    {
      id: 'departure',
      label: 'Flight & Pre-Departure',
      desc: 'Discounted student airfares, forex currency cards, baggage allowance & travel insurance.',
      icon: PlaneTakeoff,
      color: 'from-[#5825da] to-purple-800'
    },
    {
      id: 'housing',
      label: 'Accommodation & Post-Arrival',
      desc: 'Secured student housing, dorm booking, SIM card setup & airport pickup services.',
      icon: Home,
      color: 'from-violet-600 to-indigo-800'
    },
  ];

  return (
    <Section id="services" className="py-16 font-inter bg-white relative overflow-hidden">
      <div className="max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 bg-[#5825da]/10 border border-[#5825da]/20 px-4 py-2 rounded-full text-[#5825da] text-xs font-extrabold uppercase">
            <Sparkles className="w-4 h-4" />
            <span>WHAT WE OFFER</span>
          </div>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Our End-To-End <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#5825da] via-[#6c3ce9] to-[#4319b8]">Study Abroad Services</span>
          </h2>
          <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
            End-to-end expert guidance for university selection, scholarship filing, visa clearance, and campus departure.
          </p>
        </div>

        {/* 3D Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <Tilt3DCard key={s.id} className="h-full">
                <div className="h-full bg-[#f8f9fe] hover:bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 hover:border-[#5825da]/40 shadow-xs hover:shadow-xl transition-all duration-300 group flex flex-col justify-between relative overflow-hidden">
                  {/* Subtle hover gradient background */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#5825da]/5 rounded-bl-full pointer-events-none group-hover:scale-150 transition-transform duration-500" />

                  <div>
                    {/* Icon */}
                    <div className="w-14 h-14 rounded-2xl bg-white shadow-md border border-slate-100 text-[#5825da] flex items-center justify-center group-hover:bg-[#5825da] group-hover:text-white group-hover:scale-110 transition-all duration-300 mb-6">
                      <Icon className="w-7 h-7" />
                    </div>

                    {/* Title & Desc */}
                    <h3 className="font-extrabold text-slate-900 text-lg group-hover:text-[#5825da] transition-colors mb-2 leading-snug">
                      {s.label}
                    </h3>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                      {s.desc}
                    </p>
                  </div>

                  {/* Arrow Link */}
                  <div className="pt-6 mt-6 border-t border-slate-200/60 flex items-center justify-between text-xs font-bold text-[#5825da]">
                    <span>Learn More</span>
                    <div className="w-7 h-7 rounded-full bg-[#5825da]/10 group-hover:bg-[#5825da] group-hover:text-white flex items-center justify-center transition-colors">
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </div>
                </div>
              </Tilt3DCard>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
