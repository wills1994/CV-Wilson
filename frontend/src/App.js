import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import Seo from "./components/Seo";
import { LanguageProvider } from "./context/LanguageContext";
import { localeRoutes } from "./data/locales";
import {
  SkillsSection,
  ExperienceSection,
  CertificationsSection,
  ContactSection,
  Footer,
} from "./components/Portfolio";

const ROUTES = localeRoutes();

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
          <Route path="*" element={<Navigate to="/en" replace />} />
        </Routes>
        <Analytics />
        <SpeedInsights />
      </LanguageProvider>
    </BrowserRouter>
  );
}

export default App;
