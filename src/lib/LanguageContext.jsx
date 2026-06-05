"use client";

import { createContext, useContext, useEffect, useState } from "react";

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState("id"); // Default to ID (Indonesian)

  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedLang = localStorage.getItem("lang");
      if (savedLang === "en" || savedLang === "id") {
        setLangState(savedLang);
      } else {
        const browserLang = navigator.language.startsWith("id") ? "id" : "en";
        setLangState(browserLang);
      }
    }
  }, []);

  const setLang = (newLang) => {
    if (newLang === "en" || newLang === "id") {
      setLangState(newLang);
      localStorage.setItem("lang", newLang);

      // Update HTML lang attribute for SEO best practice
      document.documentElement.lang = newLang;
    }
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
