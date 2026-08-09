import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavProps {
  onOpenConsultation?: () => void;
}

export function Nav({ onOpenConsultation }: NavProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const links = [
    { label: 'Destinations', href: '#destinations' },
    { label: 'Visa Process', href: '#visa' },
    { label: 'Scholarships', href: '#scholarships' },
    { label: 'Student Stories', href: '#stories' },
  ];

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-bg-deep/80 backdrop-blur-md border-b border-muted/10 transition-colors">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Brand Logo (Gold Dot + Fraunces Wordmark) */}
        <a
          href="#hero"
          onClick={(e) => handleScroll(e, '#hero')}
          className="flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 ring-gold rounded-lg p-1"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-gold shadow-[0_0_10px_#F4B942] group-hover:scale-125 transition-transform" />
          <span className="font-display font-semibold text-xl tracking-tight text-cream">
            Fly To Study
          </span>
        </a>

        {/* Center Nav Links (Hidden below md:) */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleScroll(e, link.href)}
              className="text-sm font-medium text-muted hover:text-cream transition-colors focus-visible:outline-none focus-visible:ring-2 ring-gold rounded-md px-2 py-1"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right CTA Button */}
        <div className="hidden md:flex items-center">
          <a
            href="#contact"
            onClick={(e) => {
              if (onOpenConsultation) {
                e.preventDefault();
                onOpenConsultation();
              } else {
                handleScroll(e, '#contact');
              }
            }}
            className="inline-flex items-center justify-center bg-gold text-bg-deep font-body font-semibold text-sm px-6 py-2.5 rounded-full hover:bg-gold/90 transition-all hover:scale-105 shadow-[0_0_20px_rgba(244,185,66,0.25)] focus-visible:outline-none focus-visible:ring-2 ring-gold"
          >
            Free Counselling
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-cream p-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 ring-gold"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-bg-mid border-b border-muted/10 px-6 py-6 space-y-4">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleScroll(e, link.href)}
              className="block text-base font-medium text-cream hover:text-gold transition-colors py-1 focus-visible:outline-none focus-visible:ring-2 ring-gold rounded-md"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => handleScroll(e, '#contact')}
            className="block text-center bg-gold text-bg-deep font-semibold text-sm px-6 py-3 rounded-full hover:bg-gold/90 transition-all focus-visible:outline-none focus-visible:ring-2 ring-gold"
          >
            Free Counselling
          </a>
        </div>
      )}
    </header>
  );
}
