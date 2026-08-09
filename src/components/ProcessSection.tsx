import { useState } from 'react';
import {
  UserCheck,
  FileText,
  Send,
  CheckCircle2,
  ShieldCheck,
  Plane,
  GraduationCap,
  Sparkles,
  ArrowRight,
  Award
} from 'lucide-react';
import { Section } from './Section';
import { FadeUp, FadeIn } from './ui/animations';
import { Tilt3DCard } from './Tilt3DCard';
import { motion } from 'framer-motion';

export function ProcessSection() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      number: '01',
      title: 'Profile Audit',
      icon: UserCheck,
      desc: 'Evaluate academic credentials, test scores, and match ideal courses & universities.',
      badge: 'Free Consultation'
    },
    {
      number: '02',
      title: 'Test Prep & SOP',
      icon: FileText,
      desc: 'Personalized IELTS/PTE coaching and expert SOP/LOR drafting for max impact.',
      badge: 'Expert Drafting'
    },
    {
      number: '03',
      title: 'University Filing',
      icon: Send,
      desc: 'Seamless direct application processing to top global partner universities.',
      badge: 'Direct Admission'
    },
    {
      number: '04',
      title: 'Admit & Loan',
      icon: CheckCircle2,
      desc: 'Secure offer letters, university scholarships, and hassle-free education loans.',
      badge: 'Scholarship Aid'
    },
    {
      number: '05',
      title: 'Visa Clearance',
      icon: ShieldCheck,
      desc: '100% mock interview preparation & documentation filing for 99%+ success.',
      badge: '99% Visa Success'
    },
    {
      number: '06',
      title: 'Pre-Departure',
      icon: Plane,
      desc: 'Flight booking assistance, currency exchange, accommodation & airport pickup.',
      badge: 'Global Travel'
    },
  ];

  return (
    <Section id="process" className="py-16 bg-[#f8f9fe] relative overflow-hidden">
      {/* Ambient background blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#5825da]/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="w-full max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <FadeUp>
            <div className="inline-flex items-center gap-2 bg-[#5825da]/10 border border-[#5825da]/20 px-3.5 py-1.5 rounded-full text-[#5825da] text-xs font-bold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#5825da]" />
              <span>3D Student Roadmap</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight mb-4">
              Your Journey From <span className="text-[#5825da]">India to the World</span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Step-by-step guidance designed to make your study abroad dream seamless, stress-free, and successful.
            </p>
          </FadeUp>
        </div>

        {/* 3D Interactive Timeline Track */}
        <div className="relative py-6 mb-8">
          {/* Track Line */}
          <div className="hidden lg:block absolute top-1/2 left-8 right-8 h-1.5 bg-slate-200 -translate-y-1/2 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-[#5825da] via-[#6c3ce9] to-emerald-500 rounded-full"
              initial={{ width: '15%' }}
              animate={{ width: `${((activeStep + 1) / steps.length) * 100}%` }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            />
          </div>

          {/* Animated Traveling Airplane */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 -translate-y-1/2 pointer-events-none z-20">
            <motion.div
              className="w-10 h-10 rounded-full bg-[#5825da] text-white flex items-center justify-center shadow-lg shadow-[#5825da]/40 border-2 border-white -translate-y-1/2"
              animate={{ left: `${(activeStep / (steps.length - 1)) * 90 + 3}%` }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              style={{ position: 'absolute', top: '50%' }}
            >
              <Plane className="w-5 h-5 -rotate-12 animate-pulse" />
            </motion.div>
          </div>

          {/* Grid of Step Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5 relative z-10 items-stretch">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isActive = activeStep === idx;

              return (
                <Tilt3DCard key={step.number} className="h-full">
                  <div
                    onClick={() => setActiveStep(idx)}
                    onMouseEnter={() => setActiveStep(idx)}
                    className={`cursor-pointer h-full min-h-[260px] sm:min-h-[285px] bg-white rounded-2xl p-5 border transition-all duration-300 flex flex-col justify-between relative group ${
                      isActive
                        ? 'border-[#5825da] shadow-xl shadow-[#5825da]/15 -translate-y-2 ring-2 ring-[#5825da]/20'
                        : 'border-slate-200/80 hover:border-[#5825da]/40 hover:-translate-y-1 shadow-xs'
                    }`}
                  >
                    {/* Top Row: Step Number & Badge */}
                    <div className="flex items-center justify-between mb-4">
                      <span className={`text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider ${
                        isActive ? 'bg-[#5825da] text-white' : 'bg-slate-100 text-slate-600'
                      }`}>
                        STEP {step.number}
                      </span>
                      <span className="text-[9px] font-bold text-[#5825da] bg-[#5825da]/10 px-2 py-0.5 rounded-md">
                        {step.badge}
                      </span>
                    </div>

                    {/* Icon */}
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors mb-3 ${
                      isActive ? 'bg-[#5825da] text-white shadow-md shadow-[#5825da]/30' : 'bg-purple-50 text-[#5825da] group-hover:bg-[#5825da] group-hover:text-white'
                    }`}>
                      <Icon className="w-6 h-6" />
                    </div>

                    {/* Content */}
                    <div className="space-y-1.5 flex-1">
                      <h3 className="font-extrabold text-slate-900 text-sm group-hover:text-[#5825da] transition-colors">
                        {step.title}
                      </h3>
                      <p className="text-slate-500 text-xs leading-relaxed">
                        {step.desc}
                      </p>
                    </div>

                    {/* Bottom Indicator */}
                    <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-[#5825da]">
                      <span>Phase {idx + 1}</span>
                      <ArrowRight className={`w-3.5 h-3.5 transition-transform ${isActive ? 'translate-x-1' : ''}`} />
                    </div>
                  </div>
                </Tilt3DCard>
              );
            })}
          </div>
        </div>

        {/* Milestone Achievement Callout Banner */}
        <FadeIn>
          <div className="bg-gradient-to-r from-[#0e072b] via-[#1a0c4d] to-[#0e072b] text-white p-6 sm:p-8 rounded-3xl border border-white/10 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-6 mt-8">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
                <GraduationCap className="w-7 h-7 text-amber-400" />
              </div>
              <div>
                <h4 className="font-extrabold text-white text-lg sm:text-xl flex items-center gap-2">
                  <span>Destination: World's Top Universities</span>
                  <Award className="w-5 h-5 text-amber-400" />
                </h4>
                <p className="text-slate-300 text-xs sm:text-sm mt-1">
                  10,000+ students successfully placed with $2.5M+ in scholarships.
                </p>
              </div>
            </div>

            <a
              href="#contact"
              className="shrink-0 bg-[#5825da] hover:bg-[#4319b8] text-white font-bold text-sm px-7 py-3.5 rounded-xl transition-all hover:scale-105 shadow-lg shadow-[#5825da]/30 flex items-center gap-2"
            >
              <span>Start Your Journey</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </FadeIn>

      </div>
    </Section>
  );
}
