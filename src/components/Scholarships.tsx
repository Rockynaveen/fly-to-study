import { Award, DollarSign, Shield } from 'lucide-react';

export function Scholarships() {
  const types = [
    {
      num: '01',
      title: 'Merit-Based Scholarships',
      amount: 'Up to 100% Tuition Waiver',
      icon: Award,
      desc: 'Awarded automatically or via separate application based on academic excellence, GRE/GMAT scores, and research publications.',
      highlights: ['Ivy League Fellowships', 'Dean’s Excellence Awards', 'STEM Merit Grants'],
    },
    {
      num: '02',
      title: 'Need-Based & Assistantships',
      amount: '$5,000 – $25,000 / Year',
      icon: DollarSign,
      desc: 'Institutional financial aid, Graduate Teaching Assistantships (TA), and Research Assistantships (RA) with monthly stipends.',
      highlights: ['Teaching Assistant (TA)', 'Research Assistant (RA)', 'Bursaries & Aid'],
    },
    {
      num: '03',
      title: 'Chevening, DAAD & Government',
      amount: 'Fully Funded Study + Living',
      icon: Shield,
      desc: 'Prestigious national scholarships funded by UK, German, US, and Australian governments covering tuition, airfare, and housing.',
      highlights: ['UK Chevening Scholarship', 'German DAAD Grants', 'Australia Awards'],
    },
  ];

  return (
    <section id="scholarships" className="py-24 bg-bg-deep text-cream border-t border-muted/10 relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-semibold text-gold tracking-widest uppercase">
              FINANCIAL AID & FUNDING
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-light text-cream leading-tight">
              Unlocking global scholarships for Indian talent.
            </h2>
          </div>

          <p className="text-muted text-sm sm:text-base max-w-md leading-relaxed">
            Our students secured over <span className="text-gold font-semibold">$2.5M in scholarships</span> across top 100 universities last intake.
          </p>
        </div>

        {/* 3-Column Feature Grid with gap-px background */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-muted/10 border border-muted/10 rounded-2xl overflow-hidden">
          {types.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.num}
                className="bg-bg-deep p-8 hover:bg-bg-mid transition-colors duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Top Numeral & Icon */}
                  <div className="flex items-center justify-between mb-8">
                    <span className="font-display text-3xl font-light text-gold">
                      {item.num}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-gold/10 text-gold flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Title & Amount */}
                  <h3 className="font-display font-medium text-2xl text-cream group-hover:text-gold transition-colors mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs font-semibold text-teal mb-4 uppercase tracking-wider">
                    {item.amount}
                  </p>

                  <p className="text-xs text-muted leading-relaxed font-body mb-6">
                    {item.desc}
                  </p>
                </div>

                {/* Highlights List */}
                <div className="pt-6 border-t border-muted/10 space-y-2">
                  {item.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-cream/90 font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
