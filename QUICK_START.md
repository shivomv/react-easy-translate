# 🚀 React Easy Translate - Quick Start

> **Created by Shivom Verma** - Zero-setup React translation library

## Zero-Setup Integration in 3 Steps

### 1️⃣ Install
```bash
npm install react-easy-translate
```

### 2️⃣ Wrap Your App
```jsx
import { TranslationProvider } from 'react-easy-translate';

// Wrap your existing app
<TranslationProvider>
  <YourApp />
</TranslationProvider>
```

### 3️⃣ Use Translations
```jsx
import { useTranslation } from 'react-easy-translate';

function MyComponent() {
  const { t, setLanguage } = useTranslation();
  
  return (
    <div>
      <h1>{t('welcome')}</h1>
      <button onClick={() => setLanguage('es')}>Español</button>
    </div>
  );
}
```

## 📁 Add Translation Files (Any Location)

Create translation files in any of these locations:
- `public/translations/en.json` (Default)
- `public/locales/en.json` (Common)
- `public/i18n/en.json` (Alternative)
- `src/translations/en.json` (Source folder)
- Or specify custom path in config

**Example: `public/translations/en.json`**
```json
{
  "welcome": "Welcome!",
  "hello": "Hello {{name}}!",
  "nav": {
    "home": "Home",
    "about": "About"
  }
}
```

**Custom Path Examples:**
```jsx
// Method 1: With Provider
<TranslationProvider config={{ translationsPath: '/locales' }}>
  <App />
</TranslationProvider>

// Method 2: Direct import (no provider needed)
import { setPath, t } from 'react-easy-translate';
setPath('/my-translations');
const text = t('welcome');
```

## 🎯 Key Features

- ✅ **Zero Configuration** - Works immediately
- ✅ **Instant Language Switching** - No page reload
- ✅ **Parameter Support** - `{{name}}` interpolation
- ✅ **Nested Keys** - `nav.home` dot notation
- ✅ **Flexible Paths** - Custom translation locations
- ✅ **Direct Import** - Use without provider
- ✅ **TypeScript Ready** - Full type support
- ✅ **Fallback Support** - Never show missing keys

## 🔧 Usage Patterns

### Pattern 1: Zero Setup (Recommended)
```jsx
import { t, setLanguage, getSupportedLanguages } from 'react-easy-translate';

// Auto-detect available languages (including Indian languages)
const languages = await getSupportedLanguages();
console.log('Available:', languages); // ['en', 'hi', 'bn', 'ta', 'te']

// Just use it - auto-detects translation files
function App() {
  return <h1>{t('welcome')}</h1>; // Shows "स्वागत है" in Hindi
}
```

### Indian Languages Example
```jsx
import { t, setLanguage } from 'react-easy-translate';

function IndianLanguageApp() {
  return (
    <div>
      <h1>{t('welcome')}</h1>
      <div>
        <button onClick={() => setLanguage('hi')}>हिन्दी</button>
        <button onClick={() => setLanguage('bn')}>বাংলা</button>
        <button onClick={() => setLanguage('ta')}>தமிழ்</button>
        <button onClick={() => setLanguage('te')}>తెలుగు</button>
        <button onClick={() => setLanguage('mr')}>मराठी</button>
        <button onClick={() => setLanguage('gu')}>ગુજરાતી</button>
        <button onClick={() => setLanguage('kn')}>ಕನ್ನಡ</button>
        <button onClick={() => setLanguage('ml')}>മലയാളം</button>
      </div>
    </div>
  );
}
```

### Pattern 2: Custom Path
```jsx
import { setPath, t, setLanguage } from 'react-easy-translate';

// Set your custom path once
setPath('/my-translations');

function App() {
  return (
    <div>
      <h1>{t('welcome')}</h1>
      <button onClick={() => setLanguage('es')}>Español</button>
    </div>
  );
}
```

### Pattern 3: With React Context
```jsx
import { TranslationProvider, useTranslation } from 'react-easy-translate';

function App() {
  return (
    <TranslationProvider>
      <MyComponent />
    </TranslationProvider>
  );
}

function MyComponent() {
  const { t, setLanguage, getSupportedLanguages } = useTranslation();
  
  // Auto-detect and show language options
  const [languages, setLanguages] = useState([]);
  useEffect(() => {
    getSupportedLanguages().then(setLanguages);
  }, []);
  
  return (
    <div>
      <h1>{t('welcome')}</h1>
      <select onChange={(e) => setLanguage(e.target.value)}>
        {languages.map(lang => (
          <option key={lang} value={lang}>{lang}</option>
        ))}
      </select>
    </div>
  );
}
```

## 🧪 Test It

```bash
npm install react-easy-translate
```

Create `public/translations/en.json` and start using `t('key')`!

## 📖 Full Documentation

See [README.md](./README.md) for complete API reference and advanced usage.

## 🔄 API Response Format

When using API integration, return this JSON structure:

```json
{
  "welcome": "Welcome",
  "hello": "Hello {{name}}!",
  "nav": {
    "home": "Home",
    "about": "About"
  }
}
```

The library fetches from: `${apiEndpoint}?lang=${language}`

## 🌍 Language Detection

The library automatically detects available languages by checking for translation files:

```javascript
import { getSupportedLanguages, getLoadedLanguages } from 'react-easy-translate';

// Get available languages (checks file existence)
const available = await getSupportedLanguages();
// Returns: ['en', 'es', 'fr'] (based on found files)

// Get loaded languages (already in memory)
const loaded = getLoadedLanguages(); 
// Returns: ['en'] (currently loaded)
```

**Supported Language Codes:**

**International:** `en`, `es`, `fr`, `de`, `it`, `pt`, `ru`, `ja`, `ko`, `zh`, `ar`, `tr`, `pl`, `nl`, `sv`, `da`, `no`, `fi`, `cs`, `hu`, `ro`, `bg`, `hr`, `sk`, `sl`, `et`, `lv`, `lt`, `mt`, `el`, `cy`, `ga`, `eu`, `ca`, `gl`

**Indian Languages (22 Official + Regional):**
- **Major:** `hi` (Hindi), `bn` (Bengali), `te` (Telugu), `mr` (Marathi), `ta` (Tamil), `ur` (Urdu), `gu` (Gujarati), `kn` (Kannada), `ml` (Malayalam), `or` (Odia), `pa` (Punjabi), `as` (Assamese)
- **Official:** `mai` (Maithili), `bh` (Bhojpuri), `ne` (Nepali), `sa` (Sanskrit), `ks` (Kashmiri), `sd` (Sindhi), `kok` (Konkani), `mni` (Manipuri), `sit` (Sikkimese), `doi` (Dogri)
- **Regional:** `bpy` (Bishnupriya), `raj` (Rajasthani), `bho` (Bhojpuri), `awa` (Awadhi), `mag` (Magahi), `braj` (Braj), `hne` (Chhattisgarhi), `gom` (Goan Konkani), `tcy` (Tulu), `new` (Newari)

## 💡 Pro Tips

1. **Auto-Detection**: Use `getSupportedLanguages()` to build dynamic language switchers
2. **File Organization**: Group related translations in nested objects
3. **Parameter Naming**: Use descriptive parameter names like `{{userName}}`
4. **Fallback Strategy**: Always provide English translations as fallback
5. **Performance**: Translations are cached and lazy-loaded
6. **Language Codes**: Use standard ISO 639-1 language codes

That's it! Your React app now supports multiple languages with automatic detection and zero setup required.