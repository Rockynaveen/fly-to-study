import { useState, useEffect } from 'react';
import { Menu, X, Calendar } from 'lucide-react';
import { Logo } from './Logo';

interface NavbarProps {
  currentPage: 'home' | 'about' | 'contact';
  onNavigate: (page: 'home' | 'about' | 'contact') => void;
}

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);

  const handleLinkClick = (e: React.MouseEvent, page: 'home' | 'about' | 'contact', href?: string) => {
    e.preventDefault();
    setOpen(false);
    onNavigate(page);

    if (page === 'home' && href && href.startsWith('#') && href !== '#home') {
      setTimeout(() => {
        const el = document.querySelector(href);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const links = [
    { label: 'Home', page: 'home' as const, href: '#home' },
    { label: 'About Us', page: 'about' as const, href: '#about' },
    { label: 'Study Abroad', page: 'home' as const, href: '#destinations' },
    { label: 'Services', page: 'home' as const, href: '#services' },
    { label: 'Countries', page: 'home' as const, href: '#destinations' },
    { label: 'Resources', page: 'home' as const, href: '#resources' },
    { label: 'Contact Us', page: 'contact' as const, href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white border-b border-slate-100 shadow-xs' : 'bg-white/95 backdrop-blur-md'}`}>
      <div className="w-full max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between h-20 sm:h-22">
        
        {/* Logo */}
        <button 
          onClick={(e) => handleLinkClick(e, 'home', '#home')} 
          className="flex items-center shrink-0 h-full p-0 m-0 cursor-pointer"
        >
          <Logo />
        </button>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-2">
          {links.map((l) => {
            const isActive = (l.page === 'about' && currentPage === 'about') || (l.page === 'home' && currentPage === 'home' && l.label === 'Home');
            return (
              <a
                key={l.label}
                href={l.href}
                onClick={(e) => handleLinkClick(e, l.page, l.href)}
                className={`px-3.5 py-2 text-sm font-semibold transition-all relative ${
                  isActive ? 'text-[#5825da]' : 'text-slate-700 hover:text-[#5825da]'
                }`}
              >
                {l.label}
                {isActive && (
                  <span className="absolute bottom-0 left-3.5 right-3.5 h-0.5 bg-[#5825da] rounded-full" />
                )}
              </a>
            );
          })}
        </div>

        {/* Right CTA */}
        <a
          href="#contact"
          onClick={(e) => handleLinkClick(e, 'home', '#contact')}
          className="hidden lg:inline-flex items-center gap-2 bg-[#5825da] hover:bg-[#461bc2] text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-all hover:scale-105"
        >
          <Calendar className="w-4 h-4" /> Book Free Counselling
        </a>

        {/* Mobile Hamburger */}
        <button onClick={() => setOpen(!open)} className="lg:hidden text-slate-700 p-2" aria-label="Menu">
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden bg-white border-t border-slate-100 overflow-hidden transition-all duration-300 ${open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="px-4 py-4 space-y-1">
          {links.map((l) => {
            const isActive = (l.page === 'about' && currentPage === 'about') || (l.page === 'home' && currentPage === 'home' && l.label === 'Home');
            return (
              <a
                key={l.label}
                href={l.href}
                onClick={(e) => handleLinkClick(e, l.page, l.href)}
                className={`block px-4 py-2.5 rounded-xl text-sm font-medium ${
                  isActive ? 'bg-[#5825da]/10 text-[#5825da] font-bold' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {l.label}
              </a>
            );
          })}
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, 'home', '#contact')}
            className="block bg-[#5825da] text-white text-center py-3 rounded-xl text-sm font-semibold mt-3"
          >
            Book Free Counselling
          </a>
        </div>
      </div>
    </nav>
  );
}
