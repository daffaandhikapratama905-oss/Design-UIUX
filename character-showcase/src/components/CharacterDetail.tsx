import { useEffect, useState, type CSSProperties } from 'react';
import type { CharacterItem, LanguageCode } from '../types/character';
import '../styles/detail.css';

interface CharacterDetailProps {
  character: CharacterItem;
  language: LanguageCode;
  onBack: () => void;
}

type DetailTab = 'overview' | 'specs';

const UI_COPY: Record<
  LanguageCode,
  {
    back: string;
    overview: string;
    specs: string;
    gender: string;
    genresThemes: string;
    creator: string;
    publisher: string;
    status: string;
    source: string;
    presetsTitle: string;
    malReference: string;
  }
> = {
  en: {
    back: 'Back',
    overview: 'Overview',
    specs: 'Specs',
    gender: 'Gender',
    genresThemes: 'Genre & Themes',
    creator: 'Creator',
    publisher: 'Publisher',
    status: 'Status',
    source: 'Source',
    presetsTitle: 'Styling & Look Preset',
    malReference: 'MyAnimeList Entry',
  },
  id: {
    back: 'Kembali',
    overview: 'Overview',
    specs: 'Specs',
    gender: 'Gender',
    genresThemes: 'Genre & Tema',
    creator: 'Kreator',
    publisher: 'Penerbit',
    status: 'Status',
    source: 'Sumber',
    presetsTitle: 'Styling & Look Preset',
    malReference: 'Halaman MyAnimeList',
  },
};

export function CharacterDetail({ character, language, onBack }: CharacterDetailProps) {
  const [activeTab, setActiveTab] = useState<DetailTab>('overview');
  const [selectedPresetId, setSelectedPresetId] = useState<string>(
    character.stylingPresets?.[0]?.id ?? ''
  );

  useEffect(() => {
    setActiveTab('overview');
    setSelectedPresetId(character.stylingPresets?.[0]?.id ?? '');
  }, [character.id]);

  const copy = UI_COPY[language];
  const presets = character.stylingPresets ?? [];
  const activePreset =
    presets.find((preset) => preset.id === selectedPresetId) ?? presets[0];

  const coverSrc = character.animeInfo?.image ?? character.animeImage ?? character.image;
  const synopsisText =
    character.animeInfo?.synopsis?.[language] ??
    character.animeSynopsis ??
    character.lore[language];

  const combinedTags = [...(character.genres ?? []), ...(character.themes ?? [])];

  return (
    <section
      className="detail-viewport"
      aria-label={character.name}
      style={{ '--accent-color': character.stripAccentColor } as CSSProperties}
    >
      {/* Left: Layered Editorial Stage */}
      <div className="detail-stage">
        <img
          key={`backdrop-${character.id}`}
          src={coverSrc}
          alt=""
          aria-hidden="true"
          className="detail-stage-backdrop"
        />

        <div
          key={`${character.id}-${activeTab}`}
          className={`detail-foreground-layer ${
            activeTab === 'overview' ? 'is-overview' : 'is-specs'
          }`}
        >
          {activeTab === 'overview' ? (
            <img
              src={character.image}
              alt={character.name}
              className="detail-character-render"
            />
          ) : (
            <img
              src={coverSrc}
              alt={character.anime}
              className="detail-cover-render"
            />
          )}
        </div>
      </div>

      {/* Right: Editorial Info Column */}
      <div className="detail-info" key={`info-${character.id}`}>
        <div className="detail-controls-row reveal-line" style={{ '--stagger': 0 } as CSSProperties}>
          <button type="button" className="detail-back-btn" onClick={onBack}>
            <span aria-hidden="true">←</span>
            <span>{copy.back}</span>
          </button>

          <div className="detail-tabs" role="tablist" aria-label="Character view mode">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'overview'}
              className="detail-tab-btn"
              onClick={() => setActiveTab('overview')}
            >
              {copy.overview}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'specs'}
              className="detail-tab-btn"
              onClick={() => setActiveTab('specs')}
            >
              {copy.specs}
            </button>
            <span
              aria-hidden="true"
              className={`detail-tab-glide ${activeTab === 'specs' ? 'is-specs' : ''}`}
            />
          </div>
        </div>

        <h1 className="detail-name reveal-line" style={{ '--stagger': 1 } as CSSProperties}>
          {character.name}
        </h1>

        <div className="detail-tags-line reveal-line" style={{ '--stagger': 2 } as CSSProperties}>
          <span>{character.gender[language]}</span>
          {combinedTags.length > 0 && (
            <>
              <span className="detail-tag-dot" aria-hidden="true">•</span>
              <span>{combinedTags.join(' · ')}</span>
            </>
          )}
        </div>

        <p className="detail-synopsis reveal-line" style={{ '--stagger': 3 } as CSSProperties}>
          {activeTab === 'overview' ? character.lore[language] : synopsisText}
        </p>

        <dl className="detail-meta-grid reveal-line" style={{ '--stagger': 4 } as CSSProperties}>
          <div className="detail-meta-item">
            <dt className="detail-meta-label">{copy.creator}</dt>
            <dd className="detail-meta-value">
              {character.creatorUrl ? (
                <a
                  href={character.creatorUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="magnetic-link"
                >
                  {character.creator}
                </a>
              ) : (
                character.creator
              )}
            </dd>
          </div>

          <div className="detail-meta-item">
            <dt className="detail-meta-label">{copy.publisher}</dt>
            <dd className="detail-meta-value">{character.publisher}</dd>
          </div>

          {activeTab === 'specs' && (
            <>
              <div className="detail-meta-item">
                <dt className="detail-meta-label">{copy.status}</dt>
                <dd className="detail-meta-value">{character.status}</dd>
              </div>

              <div className="detail-meta-item">
                <dt className="detail-meta-label">{copy.source}</dt>
                <dd className="detail-meta-value">
                  <a
                    href={character.referenceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="magnetic-link"
                  >
                    {copy.malReference}
                  </a>
                </dd>
              </div>
            </>
          )}
        </dl>

        {presets.length > 0 && (
          <div
            className="detail-presets-block reveal-line"
            style={{ '--stagger': 5 } as CSSProperties}
          >
            <span className="detail-presets-title">{copy.presetsTitle}</span>
            <div className="detail-preset-list" role="group" aria-label={copy.presetsTitle}>
              {presets.map((preset) => {
                const isSelected = preset.id === activePreset?.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    aria-pressed={isSelected}
                    className="preset-pill-btn"
                    onClick={() => setSelectedPresetId(preset.id)}
                  >
                    {preset.label[language]}
                  </button>
                );
              })}
            </div>
            {activePreset && (
              <p className="detail-preset-note">{activePreset.detail[language]}</p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}