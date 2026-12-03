'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { Language, Translations, translations } from '@/lib/i18n';

export type Theme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'biokey_theme';
export const LANG_STORAGE_KEY = 'biokey_lang';

interface ThemeContextValue {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  mounted: boolean;
}

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: Translations;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);
const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

function applyThemeToDocument(nextTheme: Theme) {
  const root = document.documentElement;
  if (nextTheme === 'dark') {
    root.classList.add('dark');
    root.style.colorScheme = 'dark';
  } else {
    root.classList.remove('dark');
    root.style.colorScheme = 'light';
  }
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('dark');
  const [language, setLanguageState] = useState<Language>('es');
  const [mounted, setMounted] = useState(false);

  // Sincronizar preferencias iniciales guardadas en localStorage sin causar parpadeo
  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
      if (savedTheme === 'light' || savedTheme === 'dark') {
        setThemeState(savedTheme);
        applyThemeToDocument(savedTheme);
      } else {
        const isDarkActive = document.documentElement.classList.contains('dark');
        const initialTheme: Theme = isDarkActive ? 'dark' : 'light';
        setThemeState(initialTheme);
        applyThemeToDocument(initialTheme);
      }

      const savedLang = localStorage.getItem(LANG_STORAGE_KEY);
      if (savedLang === 'es' || savedLang === 'en') {
        setLanguageState(savedLang);
        document.documentElement.lang = savedLang;
        document.title = translations[savedLang].meta.title;
      }
    } catch {
      // Fallback seguro si localStorage está restringido
    }
    setMounted(true);
  }, []);

  const setTheme = useCallback((nextTheme: Theme) => {
    setThemeState(nextTheme);
    applyThemeToDocument(nextTheme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // Ignorar errores de almacenamiento
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next: Theme = prev === 'dark' ? 'light' : 'dark';
      applyThemeToDocument(next);
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Ignorar errores de almacenamiento
      }
      return next;
    });
  }, []);

  const setLanguage = useCallback((nextLang: Language) => {
    setLanguageState(nextLang);
    document.documentElement.lang = nextLang;
    document.title = translations[nextLang].meta.title;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, nextLang);
    } catch {
      // Ignorar errores de almacenamiento
    }
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguageState((prev) => {
      const next: Language = prev === 'es' ? 'en' : 'es';
      document.documentElement.lang = next;
      document.title = translations[next].meta.title;
      try {
        localStorage.setItem(LANG_STORAGE_KEY, next);
      } catch {
        // Ignorar errores de almacenamiento
      }
      return next;
    });
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme, mounted }}>
      <LanguageContext.Provider
        value={{
          language,
          setLanguage,
          toggleLanguage,
          t: translations[language],
        }}
      >
        {children}
      </LanguageContext.Provider>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within Providers');
  }
  return ctx;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within Providers');
  }
  return ctx;
}
