import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// Types
interface Translations {
  [key: string]: string | Translations;
}

interface TranslationContextType {
  t: (key: string, params?: Record<string, string | number>) => string;
  setLanguage: (language: string) => void;
  currentLanguage: string;
  getSupportedLanguages: () => Promise<string[]>;
  getLoadedLanguages: () => string[];
}

// Global state for translations
let globalTranslations: Record<string, Translations> = {};
let globalCurrentLanguage = 'en';
let contextUpdaters: Array<(language: string) => void> = [];

// Translation function
const translate = (key: string, params?: Record<string, string | number>): string => {
  const translations = globalTranslations[globalCurrentLanguage] || {};
  
  // Navigate nested keys using dot notation
  const keys = key.split('.');
  let value: any = translations;
  
  for (const k of keys) {
    if (value && typeof value === 'object' && k in value) {
      value = value[k];
    } else {
      return key; // Return original key if translation not found
    }
  }
  
  let result = typeof value === 'string' ? value : key;
  
  // Replace parameters in format {{paramName}}
  if (params && typeof result === 'string') {
    Object.keys(params).forEach((paramKey) => {
      const paramValue = params[paramKey];
      result = result.replace(new RegExp(`{{${paramKey}}}`, 'g'), String(paramValue));
    });
  }
  
  return result;
};

// Auto-load translations from common paths
const loadTranslations = async (language: string): Promise<void> => {
  if (globalTranslations[language]) return;
  
  const commonPaths = [
    `/translations/${language}.json`,
    `/locales/${language}.json`,
    `/i18n/${language}.json`,
    `/lang/${language}.json`
  ];
  
  for (const path of commonPaths) {
    try {
      const response = await fetch(path);
      if (response.ok) {
        globalTranslations[language] = await response.json();
        console.log(`✅ Loaded translations: ${path}`);
        return;
      }
    } catch (error) {
      // Continue to next path
    }
  }
  
  console.warn(`⚠️ No translations found for language: ${language}`);
};

// Get supported languages by detecting available files
const getSupportedLanguages = async (): Promise<string[]> => {
  const commonLanguages = [
    // Major International Languages
    'en', 'es', 'fr', 'de', 'it', 'pt', 'ru', 'ja', 'ko', 'zh', 
    'ar', 'tr', 'pl', 'nl', 'sv', 'da', 'no', 'fi', 'cs', 'hu',
    
    // Indian Languages (22 Official + Regional)
    'hi', 'bn', 'te', 'mr', 'ta', 'ur', 'gu', 'kn', 'ml', 'or', 
    'pa', 'as', 'mai', 'bh', 'ne', 'sa', 'ks', 'sd', 'kok', 'mni', 
    'sit', 'doi', 'bpy', 'raj', 'bho', 'awa', 'mag', 'braj', 'hne',
    'gom', 'tcy', 'new', 'bft', 'lep', 'lim', 'khb', 'mjz', 'gbm'
  ];
  
  const supportedLanguages: string[] = [];
  
  for (const language of commonLanguages) {
    const commonPaths = [
      `/translations/${language}.json`,
      `/locales/${language}.json`,
      `/i18n/${language}.json`,
      `/lang/${language}.json`
    ];
    
    for (const path of commonPaths) {
      try {
        const response = await fetch(path, { method: 'HEAD' });
        if (response.ok) {
          supportedLanguages.push(language);
          break;
        }
      } catch (error) {
        // Continue
      }
    }
  }
  
  return supportedLanguages;
};

// Get loaded languages
const getLoadedLanguages = (): string[] => {
  return Object.keys(globalTranslations);
};

// Initialize default language on first import
loadTranslations(globalCurrentLanguage);

// Global language change handler
const changeLanguage = (language: string) => {
  globalCurrentLanguage = language;
  loadTranslations(language);
  contextUpdaters.forEach(updater => updater(language));
};

// React Context
const TranslationContext = createContext<TranslationContextType | null>(null);

// Translation Provider Component
export const TranslationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState(globalCurrentLanguage);
  
  useEffect(() => {
    const updater = (language: string) => setCurrentLanguage(language);
    contextUpdaters.push(updater);
    loadTranslations(currentLanguage);
    
    return () => {
      const index = contextUpdaters.indexOf(updater);
      if (index > -1) contextUpdaters.splice(index, 1);
    };
  }, []);
  
  const contextValue: TranslationContextType = {
    t: translate,
    setLanguage: changeLanguage,
    currentLanguage,
    getSupportedLanguages,
    getLoadedLanguages
  };
  
  return (
    <TranslationContext.Provider value={contextValue}>
      {children}
    </TranslationContext.Provider>
  );
};

// Translation Hook
export const useTranslation = () => {
  const context = useContext(TranslationContext);
  if (!context) {
    throw new Error('useTranslation must be used within TranslationProvider');
  }
  return context;
};

// Standalone translation function (for use outside components)
export const t = translate;