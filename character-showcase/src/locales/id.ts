import type { TranslationDictionary } from '../types/i18n';

export const id: TranslationDictionary = {
  brandTitle: 'CHARACTER ARCHIVE',
  stageTitle: 'Karakter Anime',
  backButton: 'Kembali ke Daftar',
  unitPrefix: 'UNIT',
  emptyCategory: 'Belum ada karakter di kategori ini.',
  categories: {
    All: 'Semua',
    Vanguard: 'Garda Depan',
    Tactician: 'Ahli Taktik',
    Arcane: 'Arkana',
  },
  detail: {
    overviewTab: 'Ringkasan',
    specsTab: 'Spesifikasi',
    presetLabel: 'Styling & Look Preset',
    genderLabel: 'Gender',
    genresLabel: 'Genre',
    themesLabel: 'Tema',
    statusLabel: 'Status',
    sourceLabel: 'Sumber',
    creatorLabel: 'Kreator Asli',
    publisherLabel: 'Penerbit',
    japaneseTitleLabel: 'Judul Jepang',
    synonymsLabel: 'Sinonim',
    synopsisLabel: 'Sinopsis Seri',
    referenceLinkLabel: 'Lihat di MyAnimeList',
    inspectAria: 'Lihat detail karakter',
  },
  characters: {
    'char-01': {
      role: 'Sahabat Masa Kecil • Model Riasan',
      gender: 'Laki-laki (Otokonoko)',
      lore: 'Sahabat masa kecil Kenshirou Midou yang menjadi model riasan wajah Kenshirou dan mulai menyukai kosmetik, fesyen, serta penampilan feminin.',
      animeSynopsis:
        'Kenshirou Midou meminta sahabat masa kecilnya, Hiura Mihate, menjadi model latihan rias wajah. Transformasi feminin Hiura mempererat ikatan mereka saat romansa dan gaya menjadi sorotan.',
      status: 'Belum tayang (TV Anime)',
      source: 'Web manga',
      studio: 'TBA',
      presets: {
        'natural-boy': {
          label: 'Gaya Alami',
          detail: 'Penampilan kasual sehari-hari sebagai sahabat masa kecil Kenshirou Midou.',
        },
        'cosmetic-muse': {
          label: 'Model Riasan',
          detail: 'Riasan lengkap dan padu padan fesyen feminin hasil tata rias Kenshirou.',
        },
        'school-uniform': {
          label: 'Seragam Sekolah',
          detail: 'Seragam sekolah dengan sentuhan lip tint lembut dan tatanan rambut rapi.',
        },
      },
    },
    'char-02': {
      role: 'Ahli Strategi Lapangan',
      gender: 'Perempuan',
      lore: 'Komandan taktis yang memetakan medan tempur secara real-time untuk mengoordinasikan serangan presisi jarak menengah.',
      animeSynopsis:
        'Unit intelijen Valkyrie melacak operasi rahasia lintas sektor orbital sebelum konflik besar meledak.',
      presets: {
        'natural-boy': {
          label: 'Gaya Alami',
          detail: 'Visor Taktis + Pistol Rel Ganda',
        },
        'cosmetic-muse': {
          label: 'Model Riasan',
          detail: 'Susunan Drone Hologram + Senapan Pulsa',
        },
        'school-uniform': {
          label: 'Seragam Sekolah',
          detail: 'Seragam Resmi Perwira + Monokel Intai',
        },
      },
    },
    'char-03': {
      role: 'Penenun Aether',
      gender: 'Perempuan',
      lore: 'Pengendali energi astral yang memanipulasi gravitasi lokal untuk mengunci pergerakan lawan di udara.',
      animeSynopsis:
        'Ketika menara obsidian memancarkan anomali gravitasi, para penenun aether menjaga keseimbangan langit malam.',
      presets: {
        'natural-boy': {
          label: 'Gaya Alami',
          detail: 'Grimoire Astral + Cincin Gravitasi',
        },
        'cosmetic-muse': {
          label: 'Model Riasan',
          detail: 'Katalis Void + Jubah Cahaya Bintang',
        },
        'school-uniform': {
          label: 'Seragam Sekolah',
          detail: 'Tunik Inisiat + Segel Perisai',
        },
      },
    },
    'char-04': {
      role: 'Petarung Berat',
      gender: 'Laki-laki',
      lore: 'Petarung jarak dekat dengan gauntlet hidrolik yang mampu menghancurkan lapisan baja dalam satu hantaman.',
      animeSynopsis:
        'Di wilayah industri penuh mesin raksasa, kru mekanik dan petarung eksoskeleton mempertahankan otonomi distrik.',
      presets: {
        'natural-boy': {
          label: 'Gaya Alami',
          detail: 'Gauntlet Hidrolik + Rompi Diperkuat',
        },
        'cosmetic-muse': {
          label: 'Model Riasan',
          detail: 'Pilebunker Piston + Perisai Ledakan',
        },
        'school-uniform': {
          label: 'Seragam Sekolah',
          detail: 'Jaket Akademi Industri + Buku Jari Baja',
        },
      },
    },
  },
};