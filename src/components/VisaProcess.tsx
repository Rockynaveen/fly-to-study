import { CheckCircle2, ArrowRight } from 'lucide-react';

export function VisaProcess() {
  const steps = [
    {
      num: '01',
      title: 'Shortlist & SOP',
      desc: 'University matching based on profile, GPA, budget, and career goals with custom SOP & LOR drafting.',
      detail: 'Ivy & Top 100 Uni Matching',
    },
    {
      num: '02',
      title: 'Offer Letter',
      desc: 'Direct application submission, tracking, and securing unconditional admit letters & scholarships.',
      detail: 'Fast-Track Admit Verification',
    },
    {
      num: '03',
      title: 'Financial Docs',
      desc: 'Proof of funds, bank solvency certificates, education loan approval, and CAS / I-20 issuance.',
      detail: 'Hassle-Free Fund Guidance',
    },
    {
      num: '04',
      title: 'Visa Interview Prep',
      desc: '1-on-1 embassy mock interviews, DS-160 / VFS form filing, and biometric appointment booking.',
      detail: '98% Embassy Approval Rate',
    },
    {
      num: '05',
      title: 'Approval & Departure',
      desc: 'Visa stamped passport collection, student flight booking, forex card setup & airport pickup.',
      detail: 'Pre-Landing Orientation',
    },
  ];

  return (
    <section id="visa" className="py-24 bg-bg-mid/40 text-cream border-t border-muted/10 relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-16 space-y-3">
          <span className="text-xs font-semibold text-teal tracking-widest uppercase">
            CHARTED ADMISSION SEQUENCE
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-light text-cream leading-tight">
            From India to departure gate in five clear steps.
          </h2>
          <p className="text-muted text-base leading-relaxed">
            Every step is managed by dedicated country counsellors and former embassy visa specialists.
          </p>
        </div>

        {/* 5 Sequence Step Grid with Hairline Dividers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-muted/10 border border-muted/10 bg-bg-deep rounded-2xl overflow-hidden">
          {steps.map((step, idx) => (
            <div
              key={step.num}
              className="p-8 hover:bg-bg-mid transition-colors duration-300 flex flex-col justify-between group relative"
            >
              <div>
                {/* Step Number & Connector */}
                <div className="flex items-center justify-between mb-8">
                  <span className="w-8 h-8 rounded-full bg-gold/10 border border-gold/30 text-gold text-xs font-mono font-bold flex items-center justify-center">
                    {step.num}
                  </span>
                  {idx < steps.length - 1 && (
                    <ArrowRight className="hidden lg:block w-4 h-4 text-muted/40 group-hover:text-gold transition-colors" />
                  )}
                </div>

                <h3 className="font-display font-medium text-xl text-cream group-hover:text-gold transition-colors mb-3">
                  {step.title}
                </h3>

                <p className="text-xs text-muted leading-relaxed font-body mb-6">
                  {step.desc}
                </p>
              </div>

              {/* Bottom Feature Pill */}
              <div className="pt-6 border-t border-muted/10 flex items-center gap-2 text-[11px] font-semibold text-teal">
                <CheckCircle2 className="w-3.5 h-3.5 text-teal shrink-0" />
                <span>{step.detail}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
