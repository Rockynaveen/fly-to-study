import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { Destinations } from './components/Destinations';
import { VisaProcess } from './components/VisaProcess';
import { Scholarships } from './components/Scholarships';
import { Stories } from './components/Stories';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-bg-deep text-cream font-body selection:bg-gold selection:text-bg-deep antialiased">
      <Nav />
      <main>
        <Hero />
        <Destinations />
        <VisaProcess />
        <Scholarships />
        <Stories />
      </main>
      <Footer />
    </div>
  );
}
