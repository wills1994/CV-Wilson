import React from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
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

const Portfolio = () => (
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
);

function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <Routes>
          <Route path="/" element={<Portfolio />} />
          <Route path="/en" element={<Portfolio />} />
          <Route path="/es" element={<Portfolio />} />
          <Route path="/ca" element={<Portfolio />} />
          <Route path="/cat" element={<Portfolio />} />
        </Routes>
      </LanguageProvider>
    </BrowserRouter>
  );
}

export default App;
