import type { CSSProperties } from 'react';
import type { CharacterItem, CharacterThemeId } from '../types/character';

export function applyTheme(themeId: CharacterThemeId): void {
  const root = document.documentElement;
  if (themeId === 'default') {
    root.removeAttribute('data-theme');
    return;
  }
  root.setAttribute('data-theme', themeId);
}

export function getCharacterVars(char: CharacterItem): CSSProperties {
  return {
    '--char-theme': char.stripThemeColor ?? 'var(--text-primary)',
    '--char-accent': char.stripAccentColor ?? 'var(--accent-color)',
  } as CSSProperties;
}