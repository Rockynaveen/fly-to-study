import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Destinations } from './components/Destinations';
import { ServicesAndTestimonials } from './components/ServicesAndTestimonials';
import { WhyChooseUsBanner } from './components/WhyChooseUsBanner';
import { Testimonials } from './components/Testimonials';
import { UniversityPartners } from './components/UniversityPartners';
import { ContactBanner } from './components/ContactBanner';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { AboutUsPage } from './components/AboutUsPage';
import { ContactUsPage } from './components/ContactUsPage';
import { Gallery } from './components/Gallery';
import { ProcessSection } from './components/ProcessSection';
import { FAQ } from './components/FAQ';
import { InteractiveBackground } from './components/ui/InteractiveBackground';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'about' | 'contact'>('home');

  const handleNavigate = (page: 'home' | 'about' | 'contact') => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#f8f9fe] relative overflow-x-hidden">
      <InteractiveBackground />
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      {currentPage === 'home' ? (
        <>
          <Hero />
          <Destinations />
          <ServicesAndTestimonials />
          <ProcessSection />
          <WhyChooseUsBanner />

          <Testimonials />
          <FAQ />
          <Gallery />
          <UniversityPartners />
          <ContactBanner />
        </>
      ) : currentPage === 'about' ? (
        <AboutUsPage onNavigateHome={() => handleNavigate('home')} />
      ) : (
        <ContactUsPage onNavigateHome={() => handleNavigate('home')} />
      )}

      <Footer onNavigate={handleNavigate} />
      <WhatsAppButton />
    </div>
  );
}
