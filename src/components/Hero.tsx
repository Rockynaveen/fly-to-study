import { ArrowRight } from 'lucide-react';
import { GlobeCanvas } from './GlobeCanvas';

export function Hero() {
  const handleScrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="h-screen w-full relative overflow-hidden bg-bg-deep flex items-center">
      
      {/* 1. 3D R3F Hero Globe Canvas (z-0) */}
      <div className="absolute inset-0 z-0">
        <GlobeCanvas />
      </div>

      {/* 2. Gradient Vignette Overlay (z-10, pointer-events-none) */}
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-bg-deep via-bg-deep/60 to-transparent pointer-events-none" />

      {/* 3. Hero Copy Column (z-20) */}
      <div className="max-w-7xl w-full mx-auto px-6 relative z-20 pt-20">
        <div className="max-w-2xl space-y-6">
          
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-3">
            <span className="h-0.5 w-8 bg-teal rounded-full" />
            <span className="text-xs font-semibold text-teal tracking-[0.25em] uppercase font-body">
              OVERSEAS EDUCATION, CHARTED
            </span>
          </div>

          {/* Headline (font-display: Fraunces) */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-light text-cream leading-[1.12] tracking-tight">
            Your runway to the world's{' '}
            <em className="italic font-normal text-gold">best</em>{' '}
            universities
          </h1>

          {/* Subcopy */}
          <p className="text-muted text-base sm:text-lg max-w-md font-body font-normal leading-relaxed">
            From your first shortlist to the day you land — we plot the course through admissions, visas, and scholarships across 25+ countries.
          </p>

          {/* Two CTAs */}
          <div className="flex flex-wrap items-center gap-5 pt-4">
            <a
              href="#destinations"
              onClick={(e) => handleScrollToSection(e, '#destinations')}
              className="inline-flex items-center justify-center bg-gold text-bg-deep font-body font-semibold text-sm px-8 py-3.5 rounded-full hover:bg-gold/90 transition-all hover:scale-105 shadow-[0_0_25px_rgba(244,185,66,0.3)] focus-visible:outline-none focus-visible:ring-2 ring-gold"
            >
              Plan My Flight Path
            </a>

            <a
              href="#visa"
              onClick={(e) => handleScrollToSection(e, '#visa')}
              className="group inline-flex items-center gap-2 text-cream font-body text-sm font-semibold hover:text-gold transition-colors focus-visible:outline-none focus-visible:ring-2 ring-gold rounded-md px-2 py-1"
            >
              <span>See how it works</span>
              <ArrowRight className="w-4 h-4 text-gold group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

        </div>
      </div>

      {/* 4. Bottom-Right Stat Strip (Hidden md:flex) */}
      <div className="hidden md:flex absolute bottom-12 right-12 z-20 items-center gap-8 bg-bg-mid/80 backdrop-blur-md px-8 py-4 rounded-full border border-muted/10 shadow-2xl">
        <div className="text-center">
          <p className="font-display text-2xl font-semibold text-gold">25+</p>
          <p className="text-[10px] font-bold text-muted uppercase tracking-widest mt-0.5">Countries</p>
        </div>
        <div className="h-8 w-px bg-muted/20" />
        <div className="text-center">
          <p className="font-display text-2xl font-semibold text-cream">12K</p>
          <p className="text-[10px] font-bold text-muted uppercase tracking-widest mt-0.5">Students Flown</p>
        </div>
        <div className="h-8 w-px bg-muted/20" />
        <div className="text-center">
          <p className="font-display text-2xl font-semibold text-teal">98%</p>
          <p className="text-[10px] font-bold text-muted uppercase tracking-widest mt-0.5">Visa Success</p>
        </div>
      </div>

      {/* 5. Bottom-Left Scroll Cue */}
      <div className="absolute bottom-10 left-6 z-20 flex flex-col items-center gap-3">
        <div className="w-0.5 h-12 bg-gradient-to-b from-gold to-transparent rounded-full animate-pulse" />
        <span className="text-[9px] font-bold text-muted uppercase tracking-[0.3em] rotate-90 origin-left translate-x-3">
          SCROLL
        </span>
      </div>

    </section>
  );
}