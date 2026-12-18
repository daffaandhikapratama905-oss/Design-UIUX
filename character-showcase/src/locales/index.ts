import type { LanguageCode, TranslationDictionary } from '../types/i18n';
import { en } from './en';
import { id } from './id';

export const locales: Record<LanguageCode, TranslationDictionary> = {
  en,
  id,
};

export { en, id };