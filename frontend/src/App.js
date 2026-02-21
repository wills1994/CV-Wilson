import React from "react";
import "@/App.css";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import {
  AboutSection,
  SkillsSection,
  ExperienceSection,
  CertificationsSection,
  EducationSection,
  LanguagesSection,
  ContactSection,
  Footer,
} from "./components/Portfolio";

function App() {
  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <CertificationsSection />
        <EducationSection />
        <LanguagesSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
