import { createContext, useContext, useState } from 'react';
import { LANGUAGES, UI_TEXT } from '../data/programData';

const STORAGE_KEY = 'program_lang';
const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved && LANGUAGES[saved] ? saved : null;
  });

  const selectLanguage = (code) => {
    if (!LANGUAGES[code]) return;
    localStorage.setItem(STORAGE_KEY, code);
    setLanguage(code);
  };

  const toggleLanguage = () => {
    const codes = Object.keys(LANGUAGES);
    const next = codes.find((c) => c !== language) || codes[0];
    selectLanguage(next);
  };

  const t = (field) => {
    if (!field) return '';
    if (typeof field === 'string') return field;
    return field[language] || field.en || '';
  };

  const ui = UI_TEXT[language] || UI_TEXT.en;

  return (
    <LanguageContext.Provider
      value={{ language, selectLanguage, toggleLanguage, t, ui }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used inside a LanguageProvider');
  }
  return context;
}