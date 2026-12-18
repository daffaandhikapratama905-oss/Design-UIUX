import type { CharacterCategory } from './character';

export type LanguageCode = 'en' | 'id';

export interface PresetTranslation {
  label: string;
  detail: string;
}

export interface CharacterTranslation {
  role: string;
  gender: string;
  lore: string;
  animeSynopsis: string;
  status?: string;
  source?: string;
  studio?: string;
  presets: Record<string, PresetTranslation>;
}

export interface TranslationDictionary {
  brandTitle: string;
  stageTitle: string;
  backButton: string;
  unitPrefix: string;
  emptyCategory: string;
  categories: Record<CharacterCategory, string>;
  detail: {
    overviewTab: string;
    specsTab: string;
    presetLabel: string;
    genderLabel: string;
    genresLabel: string;
    themesLabel: string;
    statusLabel: string;
    sourceLabel: string;
    creatorLabel: string;
    publisherLabel: string;
    japaneseTitleLabel: string;
    synonymsLabel: string;
    synopsisLabel: string;
    referenceLinkLabel: string;
    inspectAria: string;
  };
  characters: Record<string, CharacterTranslation>;
}