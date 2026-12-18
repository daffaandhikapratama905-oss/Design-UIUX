import { useEffect, useRef, useState } from 'react';
import { LoaderPinwheel } from 'lucide-react';
import type { CSSProperties } from 'react';
import type { LanguageCode, TranslationDictionary } from '../types/i18n';

type CharacterCategory = 'All' | 'Vanguard' | 'Tactician' | 'Arcane';

interface TopBarProps {
  category: CharacterCategory;
  onSelectCategory: (cat: CharacterCategory) => void;
  isInspected: boolean;
  onBack: () => void;
  lang: LanguageCode;
  onToggleLang: (lang: LanguageCode) => void;
  t?: TranslationDictionary;
}

const CATEGORIES: CharacterCategory[] = ['All', 'Vanguard', 'Tactician', 'Arcane'];
const LANGS: LanguageCode[] = ['en', 'id'];

export function TopBar({
  category,
  onSelectCategory,
  isInspected,
  onBack,
  lang,
  onToggleLang,
  t,
}: TopBarProps) {
  const activeCatIndex = Math.max(0, CATEGORIES.indexOf(category));
  const activeLangIndex = Math.max(0, LANGS.indexOf(lang));
  const [stretchKey, setStretchKey] = useState(0);
  const isFirstRender = useRef(true);
  const brandLabel = t?.brandTitle ?? 'CHARACTER ARCHIVE';

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    setStretchKey((prev) => prev + 1);
  }, [category]);

  const handleToggleLang = () => {
    onToggleLang(lang === 'en' ? 'id' : 'en');
  };

  return (
    <header data-topbar>
      <a
        href="#top"
        data-brand
        onClick={(e) => {
          e.preventDefault();
          onBack();
        }}
      >
        <LoaderPinwheel size={18} strokeWidth={1.75} aria-hidden="true" />
        <span data-brand-viewport>
          <span data-brand-reel>
            <strong>{brandLabel}</strong>
            <strong aria-hidden="true">{brandLabel}</strong>
          </span>
        </span>
      </a>

      <div data-topbar-right>
        {!isInspected && (
          <nav
            data-cat-nav
            aria-label="Character roles"
            style={
              {
                '--tab-index': activeCatIndex,
                '--tab-count': CATEGORIES.length,
              } as CSSProperties
            }
          >
            <span
              key={stretchKey}
              data-tab-glider
              data-stretching={stretchKey > 0}
              aria-hidden="true"
            />
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                data-nav-tab
                data-active={category === cat}
                onClick={() => onSelectCategory(cat)}
              >
                {t?.categories[cat] ?? cat}
              </button>
            ))}
          </nav>
        )}

        <button
          type="button"
          data-lang-slot
          aria-label={`Switch language (current: ${lang.toUpperCase()})`}
          onClick={handleToggleLang}
        >
          <span
            data-slot-viewport
            style={{ '--lang-index': activeLangIndex } as CSSProperties}
          >
            <span data-slot-reel>
              {LANGS.map((code) => (
                <span key={code}>{code.toUpperCase()}</span>
              ))}
            </span>
          </span>
        </button>
      </div>
    </header>
  );
}