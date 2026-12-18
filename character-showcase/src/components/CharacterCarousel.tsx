import { useRef, useState, useEffect, useCallback } from 'react';
import { Plus, ChevronLeft, ChevronRight } from 'lucide-react';
import type { CSSProperties, MouseEvent } from 'react';
import type { CharacterItem } from '../types/character';
import type { LanguageCode, TranslationDictionary } from '../types/i18n';
import { getCharacterVars } from '../utils/themeHelpers';
import { useCarouselGesture } from '../hooks/useCarouselGesture';

interface CharacterCarouselProps {
  characters: CharacterItem[];
  activeId: string | null;
  onHoverChange: (id: string | null) => void;
  onInspect: (id: string) => void;
  lang?: LanguageCode;
  t?: TranslationDictionary;
}

function resolveText(value: unknown, lang: LanguageCode): string {
  if (typeof value === 'string') return value;
  if (value && typeof value === 'object') {
    const rec = value as Record<string, unknown>;
    const picked = rec[lang] ?? rec.en ?? rec.id;
    if (typeof picked === 'string') return picked;
  }
  return '';
}

export function CharacterCarousel({
  characters,
  activeId,
  onHoverChange,
  onInspect,
  lang = 'en',
  t,
}: CharacterCarouselProps) {
  const stageRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const sliceRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [trackOffsetX, setTrackOffsetX] = useState(0);

  const activeIndex = Math.max(
    0,
    characters.findIndex((c) => c.id === activeId)
  );

  const stepCharacter = useCallback(
    (dir: -1 | 1) => {
      if (characters.length === 0) return;
      const nextIdx = Math.min(
        characters.length - 1,
        Math.max(0, activeIndex + dir)
      );
      if (nextIdx !== activeIndex) {
        onHoverChange(characters[nextIdx]?.id ?? null);
      }
    },
    [activeIndex, characters, onHoverChange]
  );

  const handleNext = useCallback(() => stepCharacter(1), [stepCharacter]);
  const handlePrev = useCallback(() => stepCharacter(-1), [stepCharacter]);

  const { dragOffsetX, isDragging, handleTouchGesture } = useCarouselGesture(
    stageRef,
    {
      onNext: handleNext,
      onPrev: handlePrev,
      wheelCooldownMs: 350,
    }
  );

  const updateTrackPosition = useCallback(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const activeSlice = sliceRefs.current[activeIndex];
    if (!viewport || !track || !activeSlice) {
      setTrackOffsetX(0);
      return;
    }

    const maxOverflow = Math.max(0, track.scrollWidth - viewport.clientWidth);
    if (maxOverflow <= 0) {
      setTrackOffsetX(0);
      return;
    }

    const idealCenterOffset =
      (viewport.clientWidth - activeSlice.offsetWidth) / 2 - activeSlice.offsetLeft;
    const clampedOffset = Math.min(0, Math.max(-maxOverflow, idealCenterOffset));
    setTrackOffsetX(clampedOffset);
  }, [activeIndex]);

  useEffect(() => {
    updateTrackPosition();
    window.addEventListener('resize', updateTrackPosition);
    return () => window.removeEventListener('resize', updateTrackPosition);
  }, [updateTrackPosition, characters]);

  const handleMagneticMove = (e: MouseEvent<HTMLButtonElement>) => {
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const offsetX = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
    const offsetY = ((e.clientY - rect.top) / rect.height - 0.5) * 6;
    btn.style.setProperty('--mag-x', `${offsetX.toFixed(1)}px`);
    btn.style.setProperty('--mag-y', `${offsetY.toFixed(1)}px`);
  };

  const handleMagneticLeave = (e: MouseEvent<HTMLButtonElement>) => {
    const btn = e.currentTarget;
    btn.style.setProperty('--mag-x', '0px');
    btn.style.setProperty('--mag-y', '0px');
  };

  return (
    <section
      ref={stageRef}
      data-stage="carousel"
      aria-label="Anime character showcase"
      {...handleTouchGesture}
    >
      <header data-stage-head>
        <h1>{t?.stageTitle ?? 'Anime Characters'}</h1>
      </header>

      {characters.length === 0 ? (
        <p data-empty-state>
          {t?.emptyCategory ??
            (lang === 'id'
              ? 'Belum ada karakter di kategori ini.'
              : 'No characters in this category.')}
        </p>
      ) : (
        <div ref={viewportRef} data-track-viewport>
          <ol
            ref={trackRef}
            data-track
            data-dragging={isDragging}
            style={
              {
                '--track-offset-x': `${trackOffsetX}px`,
                '--drag-offset-x': `${dragOffsetX}px`,
              } as CSSProperties
            }
          >
            {characters.map((char, idx) => {
              const isActive = idx === activeIndex;
              const charName = resolveText(char.name, lang);
              return (
                <li
                  key={char.id}
                  ref={(node) => {
                    sliceRefs.current[idx] = node;
                  }}
                  data-slice
                  data-active={isActive}
                  style={getCharacterVars(char)}
                  onMouseEnter={() => onHoverChange(char.id)}
                  onClick={() => onInspect(char.id)}
                >
                  <div data-slice-backdrop aria-hidden="true" />

                  <header data-slice-top>
                    <h2>{charName}</h2>
                  </header>

                  <figure data-portrait>
                    <img
                      src={char.image}
                      alt={charName}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        const fallback = e.currentTarget
                          .nextElementSibling as HTMLElement | null;
                        if (fallback) fallback.style.display = 'flex';
                      }}
                    />
                    <figcaption data-placeholder style={{ display: 'none' }}>
                      <span>{char.codeName}</span>
                      <small>{charName}</small>
                    </figcaption>
                  </figure>

                  <footer data-slice-bottom>
                    <div>
                      <small>{char.codeName}</small>
                      <p>{resolveText(char.anime, lang)}</p>
                    </div>
                    <button
                      type="button"
                      data-plus-btn
                      aria-label={`${t?.detail.inspectAria ?? 'Inspect'} ${charName}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onInspect(char.id);
                      }}
                    >
                      <Plus size={18} strokeWidth={1.75} aria-hidden="true" />
                    </button>
                  </footer>
                </li>
              );
            })}
          </ol>
        </div>
      )}

      <nav data-carousel-controls aria-label="Scroll roster">
        <button
          type="button"
          data-arrow-btn
          aria-label="Previous character"
          disabled={activeIndex <= 0}
          onMouseMove={handleMagneticMove}
          onMouseLeave={handleMagneticLeave}
          onClick={handlePrev}
        >
          <ChevronLeft size={18} strokeWidth={1.75} aria-hidden="true" />
        </button>
        <button
          type="button"
          data-arrow-btn
          aria-label="Next character"
          disabled={activeIndex >= characters.length - 1}
          onMouseMove={handleMagneticMove}
          onMouseLeave={handleMagneticLeave}
          onClick={handleNext}
        >
          <ChevronRight size={18} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </nav>
    </section>
  );
}