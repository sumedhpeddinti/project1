import React, { useState } from 'react';
import Header from './components/Header';
import AnimatedBackground from './components/AnimatedBackground';
import AnnouncementBanner from './components/AnnouncementBanner';
import HeroSection from './components/HeroSection';
import ChatInterface from './components/ChatInterface';
import CompanyLogos from './components/CompanyLogos';
import MagicSection from './components/MagicSection';
import BuildSoftwareSection from './components/BuildSoftwareSection';
import FinalCTASection from './components/FinalCTASection';
import Footer from './components/Footer';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-x-hidden">
      <AnimatedBackground />
      <Header mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />
      
      <main className="relative z-10">
        <AnnouncementBanner />
        <HeroSection />
        <ChatInterface />
        <CompanyLogos />
        <MagicSection />
        <BuildSoftwareSection />
        <FinalCTASection />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;