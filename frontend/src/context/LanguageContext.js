import React, { createContext, useContext } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import translations from "../data/translations";
import { LOCALES, localeFromPath, localeFor } from "../data/locales";

const LanguageContext = createContext();

const langLabels = Object.fromEntries(
  LOCALES.map(({ code, label }) => [code, label])
);

export const LanguageProvider = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const lang = localeFromPath(location.pathname).code;

  const setLang = (code) => {
    const target = localeFor(code);
    navigate(target.path);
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
