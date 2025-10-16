// Main exports - React Context approach
export { TranslationProvider, useTranslation } from './TranslationProvider';

// Direct import approach
export { 
  t, 
  setLanguage, 
  getCurrentLanguage, 
  setPath,
  getSupportedLanguages,
  getLoadedLanguages 
} from './translate';