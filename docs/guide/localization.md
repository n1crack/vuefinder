---
outline: deep
---

# Localization

VueFinder supports multiple languages and provides easy ways to customize translations. This guide covers how to implement and customize localization.

## Built-in Languages

VueFinder comes with 18 built-in language packs:

- **English (en)** - Default language
- **Turkish (tr)** - Türkçe
- **Russian (ru)** - Русский
- **German (de)** - Deutsch
- **Spanish (es)** - Español
- **French (fr)** - Français
- **Italian (it)** - Italiano
- **Japanese (ja)** - 日本語
- **Dutch (nl)** - Nederlands
- **Polish (pl)** - Polski
- **Portuguese (pt)** - Português
- **Swedish (sv)** - Svenska
- **Arabic (ar)** - العربية
- **Persian (fa)** - فارسی
- **Hebrew (he)** - עברית
- **Hindi (hi)** - हिन्दी
- **Chinese Simplified (zhCN)** - 简体中文
- **Chinese Traditional (zhTW)** - 繁體中文

## Basic Setup

### Using Default Language

By default, VueFinder uses English. No additional setup is required:

```vue
<template>
  <vue-finder id="my_manager" :driver="driver" locale="en" />
</template>
```

### Adding Multiple Languages

Import and register multiple language packs:

```js
import { createApp } from 'vue';
import App from './App.vue';

import 'vuefinder/dist/style.css';
import VueFinder from 'vuefinder';

// Import language packs
import en from 'vuefinder/dist/locales/en.js';
import tr from 'vuefinder/dist/locales/tr.js';
import ru from 'vuefinder/dist/locales/ru.js';
import de from 'vuefinder/dist/locales/de.js';

const app = createApp(App);

app.use(VueFinder, {
  i18n: { en, tr, ru, de },
});

app.mount('#app');
```

### Async Language Loading

For better performance, load languages asynchronously:

```js
import { createApp } from 'vue';
import App from './App.vue';

import 'vuefinder/dist/style.css';
import VueFinder from 'vuefinder';

const app = createApp(App);

app.use(VueFinder, {
  i18n: {
    en: async () => await import('vuefinder/dist/locales/en.js'),
    tr: async () => await import('vuefinder/dist/locales/tr.js'),
    ru: async () => await import('vuefinder/dist/locales/ru.js'),
    de: async () => await import('vuefinder/dist/locales/de.js'),
    fr: async () => await import('vuefinder/dist/locales/fr.js'),
    es: async () => await import('vuefinder/dist/locales/es.js'),
    it: async () => await import('vuefinder/dist/locales/it.js'),
    pt: async () => await import('vuefinder/dist/locales/pt.js'),
    ja: async () => await import('vuefinder/dist/locales/ja.js'),
    nl: async () => await import('vuefinder/dist/locales/nl.js'),
    pl: async () => await import('vuefinder/dist/locales/pl.js'),
    sv: async () => await import('vuefinder/dist/locales/sv.js'),
    ar: async () => await import('vuefinder/dist/locales/ar.js'),
    fa: async () => await import('vuefinder/dist/locales/fa.js'),
    he: async () => await import('vuefinder/dist/locales/he.js'),
    hi: async () => await import('vuefinder/dist/locales/hi.js'),
    zhCN: async () => await import('vuefinder/dist/locales/zhCN.js'),
    zhTW: async () => await import('vuefinder/dist/locales/zhTW.js'),
  },
});

app.mount('#app');
```

## Dynamic Language Switching

VueFinder uses a reactive i18n system powered by `nanostores` that automatically manages language state and caching. The locale is stored globally and persists across page reloads.

### Language Selector Component

Create a language selector to switch between languages using VueFinder's nanostore-based locale system. The locale is automatically synced with VueFinder's global state:

```vue
<template>
  <div class="multilang-file-manager">
    <div class="language-selector">
      <label for="language-select">Language:</label>
      <select id="language-select" v-model="selectedLocale">
        <option value="en">English</option>
        <option value="tr">Türkçe</option>
        <option value="ru">Русский</option>
        <option value="de">Deutsch</option>
        <option value="es">Español</option>
        <option value="fr">Français</option>
        <option value="it">Italiano</option>
        <option value="ja">日本語</option>
      </select>
    </div>

    <vue-finder id="multilang_manager" :driver="driver" :locale="selectedLocale" :config="config" :features="features" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useStore } from '@nanostores/vue';
import { createLocaleAtom } from 'vuefinder';

// Use the same global locale atom as VueFinder (automatically reads from localStorage)
const localeAtom = createLocaleAtom('vuefinder_locale', 'en');
const reactiveLocale = useStore(localeAtom);

// Computed property for v-model binding - always returns string, fallback to 'en'
const selectedLocale = computed({
  get: () => String(reactiveLocale.value || 'en'),
  set: (value: string) => localeAtom.set(value || 'en'),
});
</script>
```

**Key Points:**

- Uses the same global locale atom as VueFinder, ensuring perfect synchronization
- Automatically reads from and writes to localStorage via `persistentAtom`
- No manual localStorage handling needed - nanostore handles persistence
- Changes are immediately reactive and shared across all VueFinder instances

### How It Works

1. **Global State Management**: VueFinder uses `nanostores` with `persistentAtom` to manage locale state globally across all instances
2. **Automatic Persistence**: The selected locale is automatically saved to `localStorage` under the key `vuefinder_locale` (stored as JSON)
3. **Shared Atom**: By using `createLocaleAtom('vuefinder_locale', 'en')`, you get the same atom instance that VueFinder uses internally, ensuring perfect synchronization
4. **Translation Caching**: Loaded translations are cached in `localStorage` under `vuefinder_translations` for better performance
5. **Reactive Updates**: When the locale atom changes, the interface updates reactively without page reload - no manual event handling needed
6. **Priority Order**: Locale priority is: `locale` prop > cached locale (from atom) > default 'en'
7. **Format Support**: The atom automatically handles both JSON and string formats in localStorage, with 'en' as the fallback

### Locale Prop Priority

The `locale` prop takes precedence over cached settings:

```vue
<template>
  <!-- This will override any cached locale -->
  <vue-finder id="manager" :driver="driver" locale="tr" />
</template>
```

## Custom Translations

### Creating Custom Language Pack

You can create custom translations by extending or overriding the default language packs. **Translation keys are always in English** - they serve as identifiers. The values are the translated text for each language:

```js
// custom-locales/custom-en.js
import uppyLocaleEn from '@uppy/locales/lib/en_US.js';

export default {
  // Override specific translations
  'Upload Files': 'Upload Your Files',
  'New Folder': 'Create Folder',
  'Delete': 'Remove',
  'Rename': 'Change Name',
  
  // Override messages
  'Files deleted.': 'Files have been successfully removed.',
  '%s item(s) selected.': 'You have selected %s item(s).',
  
  // Add custom translations (if needed for custom features)
  'Custom Action': 'Custom Action',
  
  // Don't forget to include uppy locale if you're using file upload
  uppy: uppyLocaleEn,
};
```

### Using Custom Translations

Merge your custom translations with the default language pack:

```js
import { createApp } from 'vue';
import App from './App.vue';

import 'vuefinder/dist/style.css';
import VueFinder from 'vuefinder';

// Import default and custom translations
import en from 'vuefinder/dist/locales/en.js';
import customEn from './custom-locales/custom-en.js';

const app = createApp(App);

app.use(VueFinder, {
  i18n: {
    en: { ...en, ...customEn }, // Custom translations override defaults
  },
});

app.mount('#app');
```

### Translation Key Structure

VueFinder uses a flat key structure where **keys are always in English** (they serve as identifiers), and values are the translated text:

**English locale (en.js):**
```js
export default {
  'Upload Files': 'Upload Files',  // Key and value are the same in English
  'Delete': 'Delete',
  'New Folder': 'New Folder',
};
```

**Turkish locale (tr.js):**
```js
export default {
  'Upload Files': 'Dosyaları Yükle',  // Same key, Turkish value
  'Delete': 'Sil',
  'New Folder': 'Yeni Klasör',
};
```

**Key Types:**
- **Simple keys**: `'Upload'`, `'Delete'`, `'Rename'` - Always in English
- **Keys with spaces**: `'Upload Files'`, `'New Folder'`, `'File Name'` - Always in English
- **Message keys**: `'Files deleted.'`, `'Files moved.'`, `'Updated.'` - Always in English
- **Parameterized keys**: `'%s item(s) selected.'`, `'%s is renamed.'` - Use `%s` for parameter substitution
- **Uppy integration**: `uppy: uppyLocaleEn` - Required for file upload functionality (locale-specific)

### Plural Forms

Keys that take a count (`'%s items'`, `'%s item(s) selected.'`) accept either a plain string or an object of plural forms. VueFinder picks the form with [`Intl.PluralRules`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/PluralRules) for the active locale, so each language can use its own categories (`zero`, `one`, `two`, `few`, `many`, `other`). `other` is required and is used whenever a category is missing:

```js
export default {
  '%s items': { one: '%s item', other: '%s items' }, // status bar: "1 item", "2 items"
};

// Russian needs three forms
export default {
  '%s items': { one: '%s элемент', few: '%s элемента', many: '%s элементов', other: '%s элемента' },
};
```

::: tip Upgrading from 4.9 or earlier
The status bar used to render the count next to a separate `items` key. It now uses `'%s items'`, so rename an `items` override in a custom language pack to `'%s items'`.
:::

To see all available translation keys, check the default English locale file at `vuefinder/dist/locales/en.js`.

## Advanced Features

### Global Locale Cache

VueFinder automatically caches the locale and translations globally using nanostores:

- **Locale Cache**: Stored in `localStorage` as `vuefinder_locale` (JSON format via `persistentAtom`)
- **Translations Cache**: Stored in `localStorage` as `vuefinder_translations` (JSON object with locale keys, stamped with the VueFinder version so an upgrade discards stale entries)
- **Shared Across Instances**: All VueFinder instances share the same locale atom, ensuring consistent state
- **Automatic Sync**: Using `createLocaleAtom('vuefinder_locale', 'en')` in your components automatically syncs with VueFinder's internal state

### Clearing Cache

To reset language settings, you can clear the cache:

```js
// Clear locale cache
localStorage.removeItem('vuefinder_locale');

// Clear translations cache
localStorage.removeItem('vuefinder_translations');

// Or clear both
localStorage.removeItem('vuefinder_locale');
localStorage.removeItem('vuefinder_translations');
```

The Settings modal in VueFinder also provides a "Reset Settings" button that clears all caches including language settings.

### Reactive Locale Updates

The locale system is fully reactive. When you change the `locale` prop, the interface updates immediately:

```vue
<template>
  <div>
    <button @click="switchToTurkish">Switch to Turkish</button>
    <button @click="switchToEnglish">Switch to English</button>
    
    <vue-finder id="manager" :driver="driver" :locale="currentLocale" />
  </div>
</template>

<script setup>
import { ref } from 'vue';

const currentLocale = ref('en');

const switchToTurkish = () => {
  currentLocale.value = 'tr'; // Interface updates immediately
};

const switchToEnglish = () => {
  currentLocale.value = 'en'; // Interface updates immediately
};
</script>
```

## Best Practices

1. **Use async loading** for better performance when supporting many languages
2. **Leverage automatic caching** - VueFinder handles translation caching automatically
3. **Use nanostore for synchronization** - When creating custom language selectors, use `createLocaleAtom('vuefinder_locale', 'en')` to ensure perfect sync with VueFinder's internal state
4. **Use locale prop for dynamic switching** - The prop is reactive and updates the UI immediately
5. **Provide fallbacks** for missing translations (VueFinder uses the key as fallback)
6. **Test RTL languages** (Arabic, Hebrew) if you plan to support them
7. **Clear cache when needed** - Use the Settings modal or manually clear localStorage keys

For more information on available languages and how to contribute translations, visit the [GitHub repository](https://github.com/n1crack/vuefinder).
