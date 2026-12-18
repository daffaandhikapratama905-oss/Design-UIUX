import type { TranslationDictionary } from '../types/i18n';

export const en: TranslationDictionary = {
  brandTitle: 'CHARACTER ARCHIVE',
  stageTitle: 'Anime Characters',
  backButton: 'Back to Roster',
  unitPrefix: 'UNIT',
  emptyCategory: 'No characters in this category.',
  categories: {
    All: 'All',
    Vanguard: 'Vanguard',
    Tactician: 'Tactician',
    Arcane: 'Arcane',
  },
  detail: {
    overviewTab: 'Overview',
    specsTab: 'Specs',
    presetLabel: 'Styling & Look Preset',
    genderLabel: 'Gender',
    genresLabel: 'Genres',
    themesLabel: 'Themes',
    statusLabel: 'Status',
    sourceLabel: 'Source',
    creatorLabel: 'Original Creator',
    publisherLabel: 'Publisher',
    japaneseTitleLabel: 'Japanese',
    synonymsLabel: 'Synonyms',
    synopsisLabel: 'Series Synopsis',
    referenceLinkLabel: 'View on MyAnimeList',
    inspectAria: 'Inspect character',
  },
  characters: {
    'char-01': {
      role: 'Childhood Friend • Makeup Muse',
      gender: 'Male (Otokonoko)',
      lore: 'Childhood friend of Kenshirou Midou who becomes Kenshirou’s makeup model and discovers a genuine fondness for cosmetics, fashion, and presenting femininely.',
      animeSynopsis:
        'Kenshirou Midou asks his childhood friend Hiura Mihate to let him practice applying makeup. Hiura’s feminine transformation deepens their bond as romance and style take center stage.',
      status: 'Not yet aired (TV Anime)',
      source: 'Web manga',
      studio: 'TBA',
      presets: {
        'natural-boy': {
          label: 'Natural Boy',
          detail: 'Unstyled everyday look as Kenshirou Midou’s childhood friend.',
        },
        'cosmetic-muse': {
          label: 'Cosmetic Muse',
          detail: 'Full cosmetic styling and feminine coordinate curated by Kenshirou.',
        },
        'school-uniform': {
          label: 'School Uniform',
          detail: 'School uniform paired with subtle lip tint and neat hair styling.',
        },
      },
    },
    'char-02': {
      role: 'Field Strategist',
      gender: 'Female',
      lore: 'Tactical commander mapping battlefields in real time to coordinate precision mid-range assaults.',
      animeSynopsis:
        'Valkyrie intelligence units track covert operations across orbital sectors before a major conflict erupts.',
      presets: {
        'natural-boy': {
          label: 'Natural Boy',
          detail: 'Tactical Visor + Dual Rail-Pistols',
        },
        'cosmetic-muse': {
          label: 'Cosmetic Muse',
          detail: 'Holographic Drone Array + Pulse Rifle',
        },
        'school-uniform': {
          label: 'School Uniform',
          detail: 'Officer Dress Uniform + Recon Monocle',
        },
      },
    },
    'char-03': {
      role: 'Aether Weaver',
      gender: 'Female',
      lore: 'Astral energy controller manipulating local gravity to lock opponents mid-air.',
      animeSynopsis:
        'When the obsidian spire emits gravity anomalies, aether weavers strive to stabilize the night sky balance.',
      presets: {
        'natural-boy': {
          label: 'Natural Boy',
          detail: 'Astral Grimoire + Gravity Ring',
        },
        'cosmetic-muse': {
          label: 'Cosmetic Muse',
          detail: 'Void Catalyst + Starlight Robes',
        },
        'school-uniform': {
          label: 'School Uniform',
          detail: 'Initiate Tunic + Barrier Sigil',
        },
      },
    },
    'char-04': {
      role: 'Heavy Bruiser',
      gender: 'Male',
      lore: 'Close-quarters brawler equipped with hydraulic gauntlets capable of crushing thick armor in one blow.',
      animeSynopsis:
        'Across an industrial frontier filled with giant machines, mechanics and exosuit fighters defend district autonomy.',
      presets: {
        'natural-boy': {
          label: 'Natural Boy',
          detail: 'Hydraulic Gauntlets + Reinforced Vest',
        },
        'cosmetic-muse': {
          label: 'Cosmetic Muse',
          detail: 'Piston Pilebunker + Blast Shield',
        },
        'school-uniform': {
          label: 'School Uniform',
          detail: 'Industrial Academy Jacket + Striker Knuckles',
        },
      },
    },
  },
};