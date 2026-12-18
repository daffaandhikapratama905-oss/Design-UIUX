export type LanguageCode = 'en' | 'id';
export type CharacterThemeId = 'default' | 'hiura';

export interface LocalizedText {
  en: string;
  id: string;
}

export interface CharacterStats {
  power: string;
  agility: string;
  origin: string;
}

export interface StylingPreset {
  id: string;
  label: LocalizedText;
  detail: LocalizedText;
}

export interface AnimeInfo {
  title: string;
  japaneseTitle: string;
  synonyms: string[];
  image: string;
  synopsis: LocalizedText;
  genres: string[];
  themes: string[];
  status: string;
  source: string;
  studio: string;
  creator: string;
  creatorUrl?: string;
  publisher: string;
  releaseYear: string;
  referenceUrl: string;
}

export interface CharacterItem {
  id: string;
  slug: string;
  themeId: CharacterThemeId;
  stripThemeColor: string;
  stripAccentColor: string;
  name: string;
  gender: LocalizedText;
  anime: string;
  japaneseTitle: string;
  synonyms: string[];
  animeImage?: string;
  animeSynopsis?: string;
  genres: string[];
  themes: string[];
  status: string;
  source: string;
  creator: string;
  creatorUrl?: string;
  publisher: string;
  referenceUrl: string;
  role: LocalizedText;
  category: string;
  codeName: string;
  image: string;
  lore: LocalizedText;
  animeInfo?: AnimeInfo;
  stats: CharacterStats;
  stylingPresets: StylingPreset[];
}