import { useEffect, useState } from 'react';
import { DUMMY_CHARACTERS } from '../data/dummyCharacters';
import type { CharacterItem, CharacterThemeId } from '../types/character';
import { applyTheme } from '../utils/themeHelpers';

interface UseCharacterStateResult {
  characters: CharacterItem[];
  activeIndex: number;
  activeCharacter: CharacterItem;
  activeThemeId: CharacterThemeId;
  selectCharacter: (index: number) => void;
}

export function useCharacterState(): UseCharacterStateResult {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const activeCharacter = DUMMY_CHARACTERS[activeIndex] ?? DUMMY_CHARACTERS[0];
  const activeThemeId: CharacterThemeId = activeCharacter?.themeId ?? 'default';

  useEffect(() => {
    applyTheme(activeThemeId);
  }, [activeThemeId]);

  function selectCharacter(index: number): void {
    if (index < 0 || index >= DUMMY_CHARACTERS.length) return;
    setActiveIndex(index);
  }

  return {
    characters: DUMMY_CHARACTERS,
    activeIndex,
    activeCharacter,
    activeThemeId,
    selectCharacter,
  };
}