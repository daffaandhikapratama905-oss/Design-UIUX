import { useState } from 'react';
import { CharacterCarousel } from './components/CharacterCarousel';
import { CharacterDetail } from './components/CharacterDetail';
import { TopBar } from './components/TopBar';
import { useCharacterState } from './hooks/useCharacterState';
import type { LanguageCode } from './types/character';

export function App() {
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [viewMode, setViewMode] = useState<'carousel' | 'detail'>('carousel');
  const { characters, activeIndex, activeCharacter, selectCharacter } = useCharacterState();

  const safeCharacters = characters ?? [];
  const currentCharacter = activeCharacter ?? safeCharacters[0];

  const handleSelectCharacter = (index: number) => {
    selectCharacter(index);
    setViewMode('detail');
  };

  if (!currentCharacter) {
    return null;
  }

  return (
    <div className="app-shell">
      <TopBar
        language={language}
        onToggleLanguage={() => setLanguage((prev) => (prev === 'en' ? 'id' : 'en'))}
        characterName={currentCharacter.name}
        codeName={currentCharacter.codeName}
      />

      <main className="app-main">
        {viewMode === 'carousel' ? (
          <CharacterCarousel
            characters={safeCharacters}
            activeIndex={activeIndex}
            onSelect={handleSelectCharacter}
            language={language}
          />
        ) : (
          <CharacterDetail
            character={currentCharacter}
            language={language}
            onBack={() => setViewMode('carousel')}
          />
        )}
      </main>
    </div>
  );
}

export default App;