import React from "react";
import "@/App.css";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import { LanguageProvider } from "./context/LanguageContext";
import {
  SkillsSection,
  ExperienceSection,
  CertificationsSection,
  ContactSection,
  Footer,
} from "./components/Portfolio";

function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-[#09090b] text-zinc-100">
        <Header />
        <main>
          <HeroSection />
          <SkillsSection />
          <ExperienceSection />
          <CertificationsSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}

export default App;
