// Direct translation function for standalone usage
// This allows: import { t, setPath } from 'react-easy-translate'

interface Translations {
  [key: string]: string | Translations;
}

// Global state
let globalTranslations: Record<string, Translations> = {};
let globalCurrentLanguage = 'en';
let customPaths: string[] = [];

// Translation function
export const t = (key: string, params?: Record<string, string | number>): string => {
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
    for (const [paramKey, paramValue] of Object.entries(params)) {
      result = result.replace(new RegExp(`{{${paramKey}}}`, 'g'), String(paramValue));
    }
  }
  
  return result;
};

// Language setter for direct usage
export const setLanguage = (language: string): void => {
  globalCurrentLanguage = language;
  loadTranslations(language);
};

// Get current language
export const getCurrentLanguage = (): string => {
  return globalCurrentLanguage;
};

// Get list of supported languages by detecting available translation files
export const getSupportedLanguages = async (): Promise<string[]> => {
  const commonLanguages = [
    // Major International Languages
    'en', 'es', 'fr', 'de', 'it', 'pt', 'ru', 'ja', 'ko', 'zh', 
    'ar', 'tr', 'pl', 'nl', 'sv', 'da', 'no', 'fi', 'cs', 'hu', 
    'ro', 'bg', 'hr', 'sk', 'sl', 'et', 'lv', 'lt', 'mt', 'el', 
    'cy', 'ga', 'eu', 'ca', 'gl',
    
    // Indian Languages (22 Official Languages + Regional)
    'hi', 'bn', 'te', 'mr', 'ta', 'ur', 'gu', 'kn', 'ml', 'or', 
    'pa', 'as', 'mai', 'bh', 'ne', 'sa', 'ks', 'sd', 'kok', 'mni', 
    'sit', 'doi', 'bpy', 'raj', 'bho', 'awa', 'mag', 'braj', 'hne',
    'gom', 'tcy', 'new', 'bft', 'lep', 'lim', 'khb', 'mjz', 'gbm'
  ];
  
  const supportedLanguages: string[] = [];
  const basePaths = customPaths.length > 0 ? customPaths : [
    '/translations',
    '/locales', 
    '/i18n',
    '/lang'
  ];
  
  for (const language of commonLanguages) {
    const allPaths = getAllPaths(language);
    
    for (const path of allPaths) {
      try {
        const response = await fetch(path, { method: 'HEAD' });
        if (response.ok) {
          supportedLanguages.push(language);
          break; // Found this language, move to next
        }
      } catch (error) {
        // Continue to next path
      }
    }
  }
  
  return supportedLanguages;
};

// Get loaded languages (languages that have been successfully loaded)
export const getLoadedLanguages = (): string[] => {
  return Object.keys(globalTranslations);
};

// Set custom translation paths
export const setPath = (path: string | string[]): void => {
  if (Array.isArray(path)) {
    customPaths = path;
  } else {
    customPaths = [path];
  }
  
  // Clear existing translations to force reload with new paths
  globalTranslations = {};
  
  // Reload current language with new paths
  loadTranslations(globalCurrentLanguage);
};

// Get all possible paths for a language
const getAllPaths = (language: string): string[] => {
  const paths = [...customPaths];
  
  // Add default paths if no custom paths set
  if (customPaths.length === 0) {
    paths.push(
      `/translations/${language}.json`,
      `/locales/${language}.json`,
      `/i18n/${language}.json`,
      `/lang/${language}.json`
    );
  } else {
    // Add language to custom paths
    paths.forEach((path, index) => {
      if (!path.includes(language)) {
        paths[index] = `${path}/${language}.json`;
      }
    });
  }
  
  return paths;
};

// Auto-load translations
const loadTranslations = async (language: string): Promise<void> => {
  if (globalTranslations[language]) return;
  
  const allPaths = getAllPaths(language);
  
  for (const path of allPaths) {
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
  console.warn(`Tried paths:`, allPaths);
};

// Initialize default language
loadTranslations(globalCurrentLanguage);

// Sync with main provider (if used together)
if (typeof window !== 'undefined') {
  (window as any).__reactEasyTranslate = {
    globalTranslations,
    globalCurrentLanguage,
    setLanguage,
    t
  };
}