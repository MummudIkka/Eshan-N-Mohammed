import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { HyeonSpotlight } from './components/HyeonSpotlight';
import { ResearchSection } from './components/ResearchSection';
import { FocusAreasSection } from './components/FocusAreasSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#060911] text-[#F8FAFC]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-cyan-400 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#060911]"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection />
        <HyeonSpotlight />
        <ResearchSection />
        <FocusAreasSection />
      </main>

      <Footer />
    </div>
  );
}
