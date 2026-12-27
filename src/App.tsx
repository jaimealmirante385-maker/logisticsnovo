import { AboutSection } from './components/AboutSection';
import { AudienceFormatSection } from './components/AudienceFormatSection';
import { CurriculumSection } from './components/CurriculumSection';
import { FooterSection } from './components/FooterSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { InstructorSection } from './components/InstructorSection';
import { OfferFaqSection } from './components/OfferFaqSection';

export default function App() {
  return (
    <div className="min-h-screen bg-canvas text-navy-950">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <CurriculumSection />
        <AudienceFormatSection />
        <InstructorSection />
        <OfferFaqSection />
      </main>
      <FooterSection />
    </div>
  );
}
