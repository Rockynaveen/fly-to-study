import {
  UserCheck,
  FileText,
  Send,
  CheckCircle2,
  ShieldCheck,
  Plane,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { Section } from './Section';
import { FadeUp, FadeIn, FadeDown } from './ui/animations';

export function ProcessSection() {
  const steps = [
    { number: '01', title: 'Profile Audit', icon: UserCheck },
    { number: '02', title: 'Test Prep & SOP', icon: FileText },
    { number: '03', title: 'University Filing', icon: Send },
    { number: '04', title: 'Admit & Loan', icon: CheckCircle2 },
    { number: '05', title: 'Visa Clearance', icon: ShieldCheck },
    { number: '06', title: 'Pre-Departure', icon: Plane },
  ];

  return (
    <Section>
        <div className="container mx-auto px-4 overflow-x-hidden">
      <FadeIn duration={1.2}>
        <FadeUp>
          <FadeDown className="mb-4">
            <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 tracking-tight">
              Our Admissions Process
            </h2>
          </FadeDown>

          {/* COMPACT ICON + HEADING STEPPER STRIP */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 relative">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <FadeUp
                  key={step.number}
                  delay={idx * 0.08}
                  duration={1.5}
                  className="bg-white rounded-2xl p-5 border border-slate-200/80 hover:border-[#5825da]/40 transition-all duration-300 group text-center flex flex-col items-center justify-between hover:-translate-y-1 relative"
                >
                  {/* Step Badge & Icon */}
                  <div className="space-y-3 flex flex-col items-center">
                    <span className="text-[0.7rem] font-medium text-[#5825da] bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-100 uppercase tracking-widest">
                      STEP {step.number}
                    </span>

                    <div className="w-13 h-13 rounded-2xl bg-purple-50 text-[#5825da] flex items-center justify-center group-hover:bg-[#5825da] group-hover:text-white transition-all duration-300 my-1">
                      <Icon className="w-6 h-6" />
                    </div>

                    <h3 className="text-[0.7rem] font-medium text-slate-900 group-hover:text-[#5825da] transition-colors leading-snug">
                      {step.title}
                    </h3>
                  </div>

                  {/* Arrow connecting to next step */}
                  {idx < steps.length - 1 && (
                    <FadeIn duration={1.5}>
                      <div className="hidden lg:block absolute -right-3.5 top-1/2 -translate-y-1/2 z-20 text-slate-300 group-hover:text-[#5825da] transition-colors">
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </FadeIn>
                  )}
                </FadeUp>
              );
            })}
          </div>
        </FadeUp>
      </FadeIn>
            </div>
      </Section>
  );
}
