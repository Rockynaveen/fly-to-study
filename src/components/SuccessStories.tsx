import { Users, DollarSign, Shield, Globe, Plane } from 'lucide-react';
import { Section } from './Section';

export function SuccessStories() {
  const achievements = [
    { value: '50,000+', label: 'Students Placed', icon: Users },
    { value: '$50M+', label: 'Scholarships Secured', icon: DollarSign },
    { value: '99%', label: 'Visa Success Rate', icon: Shield },
    { value: '25+', label: 'Countries Covered', icon: Globe },
  ];

  return (
    <Section className="py-10 bg-white">
      <div className="w-full max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="text-center mb-14">
          <p className="text-[#5825da] text-xs font-bold tracking-widest uppercase mb-2">SUCCESS STORIES</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Celebrating Achievements
          </h2>
          <div className="flex items-center justify-center gap-2 mt-2">
            <span className="h-0.5 w-12 bg-[#5825da] rounded-full" />
            <Plane className="w-4 h-4 text-[#5825da]" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map(a => {
            const Icon = a.icon;
            return (
              <div
                key={a.label}
                className="bg-white rounded-2xl p-6 border border-slate-100 text-center hover:border-[#5825da]/30 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#5825da]/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6 text-[#5825da]" />
                </div>
                <p className="text-3xl font-extrabold text-slate-900">{a.value}</p>
                <p className="text-slate-500 text-sm font-medium mt-1">{a.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
