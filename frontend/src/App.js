import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import Seo from "./components/Seo";
import { LanguageProvider } from "./context/LanguageContext";
import {
  SkillsSection,
  ExperienceSection,
  CertificationsSection,
  ContactSection,
  Footer,
} from "./components/Portfolio";

const ROUTES = ["/", "/en", "/es", "/ca", "/cat"];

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
        <Seo />
        <Routes>
          {ROUTES.map((path) => (
            <Route key={path} path={path} element={<Portfolio />} />
          ))}
        </Routes>
      </LanguageProvider>
    </BrowserRouter>
  );
}

export default App;
