import { Phone, Mail, MapPin, AtSign, Share2, Link as LinkIcon, Play } from 'lucide-react';
import logoImg from '../assets/logo.png';

interface FooterProps {
  onNavigate?: (page: 'home' | 'about' | 'contact') => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleNav = (e: React.MouseEvent, page: 'home' | 'about' | 'contact') => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#0e072b] text-white py-10 border-t border-white/10">
      <div className="w-full max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Col 1 */}
          <div className="lg:col-span-1 space-y-4">
            <a 
              href="#home" 
              onClick={(e) => handleNav(e, 'home')}
              className="inline-block bg-white p-3 sm:p-3.5 rounded-2xl shadow-md border border-white/20 hover:scale-105 transition-transform overflow-hidden"
            >
              <img
                src={logoImg}
                alt="Videsh Consultz Logo"
                className="h-16 sm:h-20 w-auto object-contain scale-110 origin-left"
              />
            </a>
            <p className="text-slate-400 text-xs leading-relaxed">
              India's trusted overseas education consultancy helping students achieve their dreams of studying abroad.
            </p>
            <div className="flex gap-2 pt-2">
              {[AtSign, Share2, LinkIcon, Play].map((Icon, i) => (
                <a key={i} href="#" className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/20 transition-all">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2 */}
          <div>
            <h4 className="font-bold text-sm mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <a href="#about" onClick={(e) => handleNav(e, 'about')} className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#home" onClick={(e) => handleNav(e, 'home')} className="hover:text-white transition-colors">
                  Study Abroad
                </a>
              </li>
              <li>
                <a href="#home" onClick={(e) => handleNav(e, 'home')} className="hover:text-white transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#home" onClick={(e) => handleNav(e, 'home')} className="hover:text-white transition-colors">
                  Countries
                </a>
              </li>
              <li>
                <a href="#contact" onClick={(e) => handleNav(e, 'contact')} className="hover:text-white transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h4 className="font-bold text-sm mb-4 text-white">Popular Destinations</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              {['Study in USA', 'Study in Canada', 'Study in UK', 'Study in Australia', 'Study in Germany'].map(c => (
                <li key={c}><a href="#" className="hover:text-white transition-colors">{c}</a></li>
              ))}
            </ul>
          </div>

          {/* Col 4 */}
          <div>
            <h4 className="font-bold text-sm mb-4 text-white">Resources</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              {['Blogs', 'Scholarships', 'Visa Guide', 'University Rankings', 'FAQs'].map(r => (
                <li key={r}><a href="#" className="hover:text-white transition-colors">{r}</a></li>
              ))}
            </ul>
          </div>

          {/* Col 5 */}
          <div>
            <h4 className="font-bold text-sm mb-4 text-white">Contact Us</h4>
            <ul className="space-y-3 text-xs text-slate-400">
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#5825da]" /> +91 90682 68888
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#5825da]" /> info@videshconsultz.com
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#5825da] shrink-0 mt-0.5" /> Hyderabad, Telangana, India 500081
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2024 Videsh Consultz. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-slate-400 transition-colors">Terms & Conditions</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Privacy Policy</a>
            <a
              href="#home"
              className="w-8 h-8 rounded-full bg-[#5825da] text-white flex items-center justify-center hover:bg-[#461bc2] transition-colors"
              aria-label="Back to top"
            >
              ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
