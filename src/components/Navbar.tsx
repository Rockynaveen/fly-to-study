import { useState, useEffect } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';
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
    { label: 'Process', page: 'home' as const, href: '#process' },
    { label: 'Countries', page: 'home' as const, href: '#destinations' },
    { label: 'Contact Us', page: 'contact' as const, href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-xl border-b border-slate-200/80 shadow-md py-1'
          : 'bg-white/70 backdrop-blur-md border-b border-slate-100/50 py-2'
      }`}
    >
      <div className="w-full max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between h-16 sm:h-20">
        
        {/* Logo */}
        <button 
          onClick={(e) => handleLinkClick(e, 'home', '#home')} 
          className="flex items-center shrink-0 h-full p-0 m-0 cursor-pointer hover:opacity-90 transition-opacity"
        >
          <Logo />
        </button>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1.5 bg-slate-100/70 p-1.5 rounded-full border border-slate-200/50 backdrop-blur-md">
          {links.map((l) => {
            const isActive = (l.page === 'about' && currentPage === 'about') || (l.page === 'home' && currentPage === 'home' && l.label === 'Home');
            return (
              <a
                key={l.label}
                href={l.href}
                onClick={(e) => handleLinkClick(e, l.page, l.href)}
                className={`px-4 py-2 text-xs font-extrabold rounded-full transition-all duration-300 relative ${
                  isActive
                    ? 'bg-[#5825da] text-white shadow-md shadow-[#5825da]/30'
                    : 'text-slate-700 hover:text-[#5825da] hover:bg-white/80'
                }`}
              >
                {l.label}
              </a>
            );
          })}
        </div>

        {/* Right CTA */}
        <a
          href="#contact"
          onClick={(e) => handleLinkClick(e, 'home', '#contact')}
          className="hidden lg:inline-flex items-center gap-2 bg-gradient-to-r from-[#5825da] via-[#6c3ce9] to-[#4319b8] hover:opacity-95 text-white text-xs font-extrabold px-5 py-2.5 rounded-full transition-all hover:scale-105 shadow-md shadow-[#5825da]/25"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span>Book Free Counselling</span>
        </a>

        {/* Mobile Hamburger */}
        <button onClick={() => setOpen(!open)} className="lg:hidden text-slate-700 p-2 rounded-xl bg-slate-100" aria-label="Menu">
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden bg-white/95 backdrop-blur-xl border-t border-slate-100 overflow-hidden transition-all duration-300 ${open ? 'max-h-96 opacity-100 shadow-xl' : 'max-h-0 opacity-0'}`}>
        <div className="px-4 py-4 space-y-1.5">
          {links.map((l) => {
            const isActive = (l.page === 'about' && currentPage === 'about') || (l.page === 'home' && currentPage === 'home' && l.label === 'Home');
            return (
              <a
                key={l.label}
                href={l.href}
                onClick={(e) => handleLinkClick(e, l.page, l.href)}
                className={`block px-4 py-2.5 rounded-xl text-xs font-bold ${
                  isActive ? 'bg-[#5825da] text-white' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {l.label}
              </a>
            );
          })}
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, 'home', '#contact')}
            className="block bg-[#5825da] text-white text-center py-3 rounded-xl text-xs font-bold mt-3 shadow-md"
          >
            Book Free Counselling
          </a>
        </div>
      </div>
    </nav>
  );
}
