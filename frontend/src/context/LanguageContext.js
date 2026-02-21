import React, { createContext, useContext, useState } from "react";
import translations from "../data/translations";

const LanguageContext = createContext();

const langLabels = {
  en: "EN",
  es: "ES",
  ca: "CA",
};

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState("en");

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
