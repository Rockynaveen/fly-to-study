import { Quote } from 'lucide-react';

export function Stories() {
  const stories = [
    {
      quote:
        'Fly To Study mapped out my entire UK visa trajectory cleanly. From securing my admit at King’s College London to landing £5,000 scholarship aid, their team was beside me at every single turn.',
      name: 'Priya Sharma',
      country: 'United Kingdom 🇬🇧',
      program: 'M.Sc Data Science · King’s College London',
      intake: 'Sept 2025 Intake',
    },
    {
      quote:
        'Navigating the US F-1 visa interview and TA assistantship documentation felt daunting until I spoke with Fly To Study. My visa was approved in 3 minutes flat at the Hyderabad consulate.',
      name: 'Siddharth Rao',
      country: 'United States 🇺🇸',
      program: 'MS Computer Science · Northeastern University',
      intake: 'Fall 2025 Intake',
    },
    {
      quote:
        'Studying tuition-free in Germany sounded like a myth. Their team guided me through APS certification, block accounts, and university filings to secure my admit at TU Munich.',
      name: 'Ananya Patel',
      country: 'Germany 🇩🇪',
      program: 'M.Sc Automotive Engineering · TU Munich',
      intake: 'Winter 2025 Intake',
    },
  ];

  return (
    <section id="stories" className="py-24 bg-bg-mid/30 text-cream border-t border-muted/10 relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="max-w-2xl mb-16 space-y-3">
          <span className="text-xs font-semibold text-teal tracking-widest uppercase">
            STUDENT JOURNEYS & TESTIMONIALS
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-light text-cream leading-tight">
            Real departure stories from across India.
          </h2>
        </div>

        {/* Testimonial Quote Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {stories.map((story, idx) => (
            <div
              key={idx}
              className="bg-bg-deep p-8 rounded-2xl border border-muted/10 shadow-2xl flex flex-col justify-between hover:border-gold/30 transition-colors duration-300 group"
            >
              <div>
                <Quote className="w-8 h-8 text-gold/40 mb-6 group-hover:text-gold transition-colors" />
                <p className="font-display font-light text-lg sm:text-xl text-cream leading-relaxed mb-8">
                  "{story.quote}"
                </p>
              </div>

              <div className="pt-6 border-t border-muted/10 space-y-1">
                <p className="font-display font-medium text-base text-gold">{story.name}</p>
                <p className="text-xs font-medium text-cream">{story.program}</p>
                <p className="text-[11px] text-muted">{story.country} · {story.intake}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
