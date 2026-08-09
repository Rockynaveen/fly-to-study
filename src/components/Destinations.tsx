import { ArrowUpRight } from 'lucide-react';

export function Destinations() {
  const destinations = [
    {
      code: '01 · UK',
      name: 'United Kingdom',
      flag: '🇬🇧',
      highlight: "1-year master's degrees",
      intakes: 'Jan & Sept Intakes',
      benefit: 'Graduate Route 2-Year Post-Study Visa',
      desc: 'Short-duration degrees with high ROI across Russell Group universities.',
    },
    {
      code: '02 · USA',
      name: 'United States',
      flag: '🇺🇸',
      highlight: 'STEM OPT Extensions',
      intakes: 'Fall & Spring Intakes',
      benefit: 'F-1 Visa & TA/RA Assistantships',
      desc: 'World-leading STEM programs with up to 3 years of post-study work authorization.',
    },
    {
      code: '03 · CAN',
      name: 'Canada',
      flag: '🇨🇦',
      highlight: 'PGWP Pathways',
      intakes: 'Fall, Winter & Summer',
      benefit: 'Co-op Programs & PR Routes',
      desc: 'Top designated learning institutions with seamless post-graduation work permits.',
    },
    {
      code: '04 · AUS',
      name: 'Australia',
      flag: '🇦🇺',
      highlight: 'Post-Study Work Visa',
      intakes: 'Feb & July Intakes',
      benefit: 'Regional Scholarship Boosts',
      desc: 'Group of Eight universities with extended post-study work rights and grants.',
    },
    {
      code: '05 · DE',
      name: 'Germany',
      flag: '🇩🇪',
      highlight: 'Zero Tuition Fees',
      intakes: 'Winter & Summer Intakes',
      benefit: 'Ausbildung & DAAD Funding',
      desc: 'Public universities with 1,000+ English-taught technical programs.',
    },
  ];

  return (
    <section id="destinations" className="py-24 bg-bg-deep text-cream border-t border-muted/10 relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Row */}
        <div className="flex justify-between items-end flex-wrap gap-10 mb-16">
          <div className="max-w-xl space-y-3">
            <span className="text-xs font-semibold text-gold tracking-widest uppercase">
              GLOBAL DESTINATIONS
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-light text-cream leading-tight">
              Five runways out of India, mapped in gold.
            </h2>
          </div>

          <p className="text-muted text-sm sm:text-base max-w-md leading-relaxed font-body">
            Each arc on the globe above is a route our students actually flew — followed by our team from offer letter to arrivals hall.
          </p>
        </div>

        {/* 5-Column Grid with Hairline Dividers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-muted/10 border border-muted/10 bg-bg-deep rounded-2xl overflow-hidden">
          {destinations.map((item) => (
            <div
              key={item.code}
              className="p-8 hover:bg-bg-mid transition-colors duration-300 flex flex-col justify-between group relative"
            >
              <div>
                {/* Number Code & Flag */}
                <div className="flex items-center justify-between mb-8">
                  <span className="text-xs font-mono text-gold font-semibold uppercase tracking-wider">
                    {item.code}
                  </span>
                  <span className="text-2xl">{item.flag}</span>
                </div>

                {/* Name */}
                <h3 className="font-display font-medium text-2xl text-cream group-hover:text-gold transition-colors mb-3">
                  {item.name}
                </h3>

                {/* Highlights */}
                <div className="space-y-2 mb-6">
                  <span className="inline-block text-[11px] font-semibold text-teal bg-teal/10 px-2.5 py-1 rounded-full border border-teal/20">
                    {item.highlight}
                  </span>
                  <p className="text-xs text-muted font-medium">{item.intakes}</p>
                </div>

                <p className="text-xs text-muted leading-relaxed font-body">
                  {item.desc}
                </p>
              </div>

              {/* Arrow Link */}
              <div className="pt-8 mt-8 border-t border-muted/10 flex items-center justify-between text-xs font-semibold text-gold">
                <span>{item.benefit}</span>
                <ArrowUpRight className="w-4 h-4 text-gold group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
