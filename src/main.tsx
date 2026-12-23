import {LANGUAGE_LABELS, SORTED_LOCALE_IDS} from '../../listenoop-web/src/i18n/languageOptions';
import {isLocale, type LocaleId} from '../../listenoop-web/src/i18n/translations';
import {StrictMode, useLayoutEffect, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {ListeningLoopIcon} from './components/ListeningLoopIcon';
import {I18nProvider} from './i18n/I18nProvider';
import {useT} from './i18n/useI18n';
import {applyThemeVars, THEME_IDS, type ThemeId} from './themes';
import {AboutListenoop} from './AboutListenoop';
import {DEFAULT_CONFIG, Settings} from './config';
import './base.css';
import './site.css';

type Language = LocaleId;
const nativeSettings = (window as Window & {listenoopAboutSettings?: string}).listenoopAboutSettings;
const params = new URLSearchParams(nativeSettings ?? location.search);
const keyPrefix = 'listenoop-about-';

function readSetting(name: string) {
  try {
    return params.get(name) ?? localStorage.getItem(keyPrefix + name);
  } catch {
    return params.get(name);
  }
}

function saveSetting(name: string, value: string) {
  try {
    localStorage.setItem(keyPrefix + name, value);
  } catch {
    // The selection still works when browser storage is unavailable.
  }
}

function getLanguage(): Language {
  const saved = readSetting('lang');
  if (isLocale(saved)) return saved;
  for (const locale of navigator.languages) {
    const code = locale.toLowerCase().split('-')[0];
    if (code === 'nb' || code === 'nn') return 'no';
    if (isLocale(code)) return code;
  }
  return 'en';
}

function getTheme(): ThemeId {
  const saved = readSetting('theme');
  return THEME_IDS.find((theme) => theme === saved) ?? 'listenoop';
}

function getAppUrl() {
  const value = document
    .querySelector<HTMLMetaElement>('meta[name="listenoop-app-url"]')
    ?.content.trim();
  if (!value) return undefined;
  try {
    const url = new URL(value, location.href);
    if (url.protocol === 'https:' || url.protocol === 'http:') return url.href;
  } catch {
    // Invalid URLs leave the optional player links hidden.
  }
}

function Site() {
  const [language, setLanguage] = useState(getLanguage);
  const [theme, setTheme] = useState(getTheme);
  return (
    <Settings.Provider value={{...DEFAULT_CONFIG, language, theme}}>
      <I18nProvider locale={language}>
        <Page
          language={language}
          theme={theme}
          onLanguage={setLanguage}
          onTheme={setTheme}
        />
      </I18nProvider>
    </Settings.Provider>
  );
}

function Page({
  language,
  theme,
  onLanguage,
  onTheme,
}: {
  language: Language;
  theme: ThemeId;
  onLanguage: (value: Language) => void;
  onTheme: (value: ThemeId) => void;
}) {
  const t = useT();
  useLayoutEffect(() => {
    document.documentElement.lang = language;
    applyThemeVars(theme);
  }, [language, theme]);

  return (
    <AboutListenoop
      bundled={document.documentElement.hasAttribute('data-bundled-about')}
      brand={
        <ListeningLoopIcon size={38} className="site-icon" title="Listenoop" />
      }
      appUrl={getAppUrl()}
      settings={
        <div className="site-settings">
          <select
            aria-label={t('settings.language')}
            value={language}
            onChange={(event) => {
              const next = event.target.value as Language;
              saveSetting('lang', next);
              onLanguage(next);
            }}
          >
            {SORTED_LOCALE_IDS.map((id) => (
              <option key={id} value={id}>
                {LANGUAGE_LABELS[id]}
              </option>
            ))}
          </select>
          <select
            aria-label={t('settings.theme')}
            value={theme}
            onChange={(event) => {
              const next = event.target.value as ThemeId;
              saveSetting('theme', next);
              onTheme(next);
            }}
          >
            {THEME_IDS.map((id) => (
              <option key={id} value={id}>
                {t(`themes.${id}`)}
              </option>
            ))}
          </select>
        </div>
      }
    />
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Site />
  </StrictMode>,
);
