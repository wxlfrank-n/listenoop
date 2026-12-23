import {createContext, useContext} from 'react';
import type {LocaleId} from './i18n';
import type {ThemeId} from './themes';

export const DEFAULT_CONFIG = {
  clipReplayMode: 'current',
  playbackSpeed: 1,
  skipSeconds: 10,
  showTimeRuler: true,
  minClipLength: 0.3,
  repetitions: 3,
  theme: 'listenoop' as ThemeId,
  language: 'en' as LocaleId,
} as const;

export const Settings = createContext(DEFAULT_CONFIG);

export function useConfig() {
  return {config: useContext(Settings)};
}
