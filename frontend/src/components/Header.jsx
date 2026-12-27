import React, { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "./ui/button";
import { useLanguage } from "../context/LanguageContext";
import LanguageFlag from "./LanguageFlag";
import { flagFor } from "../data/locales";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langMenuRef = useRef(null);
  const { lang, setLang, t, langLabels } = useLanguage();

  const navLinks = [
    { label: t("nav.skills"), href: "#skills" },
    { label: t("nav.experience"), href: "#experience" },
    { label: t("nav.certifications"), href: "#certifications" },
    { label: t("nav.contact"), href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!langOpen) return undefined;
    const handlePointer = (event) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target)) {
        setLangOpen(false);
      }
    };
    const handleKey = (event) => {
      if (event.key === "Escape") setLangOpen(false);
    };
    document.addEventListener("mousedown", handlePointer);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handlePointer);
      document.removeEventListener("keydown", handleKey);
    };
  }, [langOpen]);

  const handleNav = (href) => {
    setMobileOpen(false);
    setLangOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#09090b] border-b border-[#27272a]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between gap-4">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="font-mono text-lg font-bold text-emerald-400 tracking-tight hover:text-emerald-300 transition-colors duration-200"
        >
          W. Pinto Dsouza
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNav(link.href)}
              className="px-3 py-2 text-sm text-zinc-400 hover:text-white transition-colors duration-200 rounded-md hover:bg-white/5"
            >
              {link.label}
            </button>
          ))}
          <Button
            onClick={() => handleNav("#contact")}
            className="ml-3 bg-emerald-600 hover:bg-emerald-500 text-white text-sm px-5 h-9"
          >
            {t("nav.getInTouch")}
          </Button>
          {/* Language switcher */}
          <div className="relative ml-2" ref={langMenuRef}>
            <button
              onClick={() => setLangOpen(!langOpen)}
              aria-expanded={langOpen}
              className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-mono text-zinc-400 hover:text-white border border-zinc-800 rounded-md hover:border-zinc-600 transition-colors"
            >
              <LanguageFlag flag={flagFor(lang)} />
              {langLabels[lang]}
            </button>
            {langOpen && (
              <div className="absolute right-0 mt-1.5 bg-[#111113] border border-zinc-800 rounded-md shadow-xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                {Object.entries(langLabels).map(([code, label]) => (
                  <button
                    key={code}
                    onClick={() => { setLang(code); setLangOpen(false); }}
                    className={`flex w-full items-center gap-2 px-4 py-2 text-xs font-mono text-left transition-colors ${
                      lang === code
                        ? "text-emerald-400 bg-emerald-500/10"
                        : "text-zinc-400 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <LanguageFlag flag={flagFor(code)} />
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Mobile toggle */}
        <button
          className="md:hidden -mr-2 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md text-zinc-300 hover:bg-white/5 hover:text-white transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={t("nav.toggleMenu")}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <div className="md:hidden max-h-[calc(100dvh-4rem)] overflow-y-auto bg-[#09090b]/95 backdrop-blur-md border-b border-[#27272a] animate-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col px-4 sm:px-6 py-4 gap-1">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className="-mx-3 px-3 py-3 text-sm text-zinc-400 hover:text-white transition-colors text-left rounded-md hover:bg-white/5"
              >
                {link.label}
              </button>
            ))}
            <Button
              onClick={() => handleNav("#contact")}
              className="mt-2 w-full h-10 bg-emerald-600 hover:bg-emerald-500 text-white text-sm"
            >
              {t("nav.getInTouch")}
            </Button>
            <div className="flex flex-wrap gap-2 mt-2">
              {Object.entries(langLabels).map(([code, label]) => (
                <button
                  key={code}
                  onClick={() => {
                    setLang(code);
                    setMobileOpen(false);
                    setLangOpen(false);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono rounded-md transition-colors ${
                    lang === code
                      ? "text-emerald-400 bg-emerald-500/10 border border-emerald-500/30"
                      : "text-zinc-500 hover:text-white border border-zinc-800"
                  }`}
                >
                  <LanguageFlag flag={flagFor(code)} />
                  {label}
                </button>
              ))}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
