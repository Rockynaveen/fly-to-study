import { Globe, GraduationCap, ShieldCheck, Award } from 'lucide-react';
import { Section } from './Section';
import { CountUp } from './CountUp';

export function StatsCounter() {
  const stats = [
    {
      id: 'countries',
      icon: Globe,
      target: 25,
      suffix: '+',
      label: 'Countries',
      sublabel: 'Global Study Destinations',
      color: 'from-blue-500 to-indigo-600',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600',
    },
    {
      id: 'visas',
      icon: ShieldCheck,
      target: 10000,
      suffix: '+',
      label: 'Visas Approved',
      sublabel: '99% Success Rate',
      color: 'from-purple-500 to-violet-600',
      bgColor: 'bg-purple-50',
      textColor: 'text-[#5825da]',
    },
    {
      id: 'universities',
      icon: GraduationCap,
      target: 1000,
      suffix: '+',
      label: 'Universities',
      sublabel: 'Top Ranked Partners',
      color: 'from-emerald-500 to-teal-600',
      bgColor: 'bg-emerald-50',
      textColor: 'text-emerald-600',
    },
    {
      id: 'years',
      icon: Award,
      target: 15,
      suffix: '+',
      label: 'Years Experience',
      sublabel: 'Trusted Expertise',
      color: 'from-amber-500 to-orange-600',
      bgColor: 'bg-amber-50',
      textColor: 'text-amber-600',
    },
  ];

  return (
    <Section className="py-10 bg-gradient-to-b from-white via-slate-50/50 to-white relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#5825da]/5 blur-3xl rounded-full pointer-events-none" />

      <div className="w-full max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-[#5825da] text-xs font-bold uppercase tracking-wider bg-[#5825da]/10 px-3 py-1 rounded-full">
            PROVEN TRACK RECORD
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-3 tracking-tight">
            Empowering Thousands of Students Worldwide
          </h2>
          <p className="text-slate-600 text-sm mt-2">
            Real numbers reflecting our commitment to overseas education excellence
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="group bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
              >
                {/* Background Accent Gradient on Hover */}
                <div className={`absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r ${item.color} opacity-80 group-hover:h-1.5 transition-all`} />

                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-2xl ${item.bgColor} flex items-center justify-center ${item.textColor} group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest bg-slate-50 px-2 py-0.5 rounded border border-slate-100">
                    VERIFIED
                  </span>
                </div>

                <div className="space-y-1">
                  <div className={`text-3xl sm:text-4xl font-black ${item.textColor} tracking-tight`}>
                    <CountUp end={item.target} suffix={item.suffix} />
                  </div>
                  <h3 className="font-extrabold text-slate-900 text-base">{item.label}</h3>
                  <p className="text-slate-500 text-xs font-medium">{item.sublabel}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
