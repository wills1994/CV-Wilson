import React, { createContext, useContext, useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import translations from "../data/translations";

const LanguageContext = createContext();

const langLabels = {
  en: "EN",
  es: "ES",
  ca: "CA",
};

const pathToLang = {
  "/en": "en",
  "/es": "es",
  "/ca": "ca",
  "/cat": "ca",
  "/": "ca",
};

const langToPath = {
  en: "/en",
  es: "/es",
  ca: "/cat",
};

export const LanguageProvider = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const getLangFromPath = () => {
    const path = location.pathname.toLowerCase();
    return pathToLang[path] || "ca";
  };

  const [lang, setLangState] = useState(getLangFromPath);

  useEffect(() => {
    const path = location.pathname.toLowerCase();
    const detected = pathToLang[path] || "ca";
    if (detected !== lang) {
      setLangState(detected);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  const setLang = (code) => {
    setLangState(code);
    navigate(langToPath[code] || "/cat");
  };

  const t = (path) => {
    const keys = path.split(".");
    let result = translations[lang];
    for (const key of keys) {
      result = result?.[key];
    }
    return result || path;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, langLabels }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
