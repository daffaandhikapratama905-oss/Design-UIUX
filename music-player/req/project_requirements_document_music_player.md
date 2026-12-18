# Project Requirements Document: Anime Bento Music Player

**Lokasi Monorepo:** `design-uiux/music-player/`  
**Status:** Perencanaan & Spesifikasi Arsitektur  

---

## 1. Ringkasan Proyek
Aplikasi *music player* berbasis web bergaya **Bento Grid pastel lembut** dengan sentuhan karakter anime/manga (non-AI) yang terinspirasi dari estetika dashboard modern minimalis. Aplikasi ini berfokus pada pemutaran audio lokal berbasis browser (*zero-latency*), sinkronisasi lirik real-time di layar utama, serta pemrosesan cerdas di sisi server (Python) untuk analisis *mood*, deteksi BPM, ekstraksi warna dominan *cover art*, dan penerjemahan lirik berbasis bahasa gaul (*slang-friendly*).

---

## 2. Arsitektur & Struktur Folder
Proyek dipisahkan secara modular di dalam folder `music-player/` menjadi dua bagian utama:

```text
music-player/
├── requirements.md              # Dokumen spesifikasi ini
├── client/                      # Frontend (React + TypeScript + Vite + Tailwind CSS)
│   ├── public/
│   │   └── characters/          # Aset gambar karakter anime/manga lokal (PNG transparan)
│   └── src/
│       ├── components/          # TopBar, PlayerCard, LyricsHero, DropzoneModal, QueueCard, VisualizerCard
│       ├── contexts/            # LanguageContext (ID/EN), ThemeContext (Dynamic Mood Colors)
│       ├── hooks/               # useAudioPlayer, useLyricsSync, useKeyboardShortcuts
│       ├── types/               # Interface Track, LyricLine, AudioAnalysis, i18n
│       └── utils/               # IndexedDB storage (idb-keyval), LRCLIB fetcher, ID3 parser
└── server/                      # Backend (Python FastAPI - Modular)
    ├── main.py                  # Entry point FastAPI & konfigurasi CORS
    ├── routers/
    │   ├── analyze.py           # Endpoint POST /analyze (BPM, mood, warna cover)
    │   └── translate.py         # Endpoint POST /translate (terjemahan lirik per baris)
    ├── services/
    │   ├── audio_service.py     # Logika librosa (ekstrak BPM, energy, & klasifikasi mood)
    │   ├── color_service.py     # Logika Pillow (ekstrak palet warna dominan cover art)
    │   └── translate_service.py # Logika deep-translator (slang-friendly ID <-> EN)
    ├── schemas/
    │   └── response.py          # Model validasi JSON (Pydantic)
    └── requirements.txt         # Daftar dependensi Python
```

---

## 3. Kebutuhan Fungsional (Functional Requirements)

### A. Frontend (`client/`)
1. **Multi-File Dropzone & Local Storage:**
   - Pengguna dapat menyeret (*drag-and-drop*) atau memilih satu/banyak file audio (`.mp3`, `.wav`, `.flac`, `.ogg`) sekaligus.
   - Mendukung unggah file lirik manual (`.lrc`) bersamaan dengan file audio.
   - Ekstraksi metadata otomatis (Judul, Artis, Album, Durasi, *Cover Art*) menggunakan `music-metadata`.
   - Penyimpanan file audio dan metadata ke **IndexedDB** (`idb-keyval`) agar daftar lagu tetap tersimpan saat halaman di-refresh.
2. **Pemutar Audio & Antrean (*Queue*):**
   - Pemutaran instan menggunakan elemen `<audio>` HTML5 melalui *Blob URL*.
   - Manajemen antrean lagu (*auto-play next*, *previous*, *shuffle*, *repeat*).
   - Integrasi **Media Session API** untuk kontrol pemutaran lewat tombol media hardware atau *lock screen* perangkat.
   - **Keyboard Shortcuts:** `Spasi` (Play/Pause), `ArrowLeft` / `ArrowRight` (Seek $\pm 5$ detik), `M` (Mute/Unmute).
3. **Synced Lyrics (Hero Panel):**
   - Pencarian lirik sinkron otomatis dari API publik **LRCLIB** tanpa backend.
   - Fitur **Click-to-Seek**: Klik pada baris lirik mana pun akan melompatkan durasi lagu ke *timestamp* baris tersebut.
   - Auto-scroll halus mengikuti baris lirik yang sedang aktif.
4. **Dukungan Dwi-Bahasa (ID / EN):**
   - Tombol *toggle switch* `ID / EN` pada Top Bar untuk mengganti bahasa seluruh antarmuka UI secara instan (`0 ms`).
   - Saat mode `ID` aktif pada lagu berbahasa asing, aplikasi meminta terjemahan lirik ke backend Python dan menampilkannya tepat di bawah lirik asli.
5. **Dynamic Mood Theme & Karakter Anime:**
   - Transisi warna antarmuka berbasis **CSS Variables** yang berubah lembut menyesuaikan *mood* lagu dan warna dominan sampul album.
   - Menampilkan ilustrasi karakter anime/manga lokal dari `public/characters/` pada sisi kanan dashboard (dengan opsi acak saat berganti lagu).

### B. Backend (`server/` - Python FastAPI)
1. **Audio Mood & BPM Analyzer (`POST /analyze`):**
   - Menganalisis 30 detik pertama file audio menggunakan `librosa` untuk mendapatkan nilai tempo (**BPM**) dan tingkat energi.
   - Mengklasifikasikan *mood* lagu ke dalam kategori: `chill`, `hype`, `sad`, atau `energetic`.
2. **Cover Art Color Extractor (`POST /analyze`):**
   - Mengekstrak warna dominan dan aksen dari gambar sampul album menggunakan `Pillow` (dikalibrasi agar tetap harmonis dengan tema pastel dashboard).
3. **Slang-Friendly Lyric Translator (`POST /translate`):**
   - Menerjemahkan larik lirik secara massal (*batch*) menggunakan `deep-translator` agar idiom dan bahasa gaul lagu tetap natural tanpa memerlukan API key berbayar.

---

## 4. Kebutuhan Non-Fungsional (Non-Functional Requirements)
- **Performa & Responsivitas (`Zero-Latency UX`):** Pemutaran lagu, pergantian bahasa UI, dan pencarian lirik LRCLIB tidak boleh terblokir oleh proses analisis Python. Pemrosesan server berjalan secara asinkron di latar belakang.
- **Modularitas Kode:** Setiap file layanan di `server/services/` dan komponen di `client/src/components/` dijaga tetap ringkas (tanggung jawab tunggal) agar mudah dikelola di dalam monorepo.
- **Kompatibilitas Estetika:** Palet warna dinamis dari backend wajib melewati penyesuaian saturasi/kecerahan di frontend agar teks tetap terbaca jelas (*high contrast*) di atas kartu Bento.

---

## 5. Desain Struktur Data (Client-Side ERD)
Seluruh data persisten disimpan secara lokal di IndexedDB browser dengan skema relasional berikut:

```mermaid
erDiagram
    TRACK ||--o| AUDIO_ANALYSIS : "memiliki (1:1)"
    TRACK ||--o{ LYRIC_LINE : "memiliki (1:N)"
    PLAYLIST ||--o{ PLAYLIST_ITEM : "berisi (1:N)"
    TRACK ||--o{ PLAYLIST_ITEM : "masuk ke (1:N)"

    TRACK {
        string id PK "UUID"
        string title
        string artist
        string album
        float duration "detik"
        blob audio_blob "file audio di IndexedDB"
        blob cover_blob "gambar cover art"
        datetime created_at
    }

    AUDIO_ANALYSIS {
        string track_id PK, FK
        float bpm "dari librosa"
        float energy "0.0 - 1.0"
        string mood "chill | hype | sad | energetic"
        string primary_color "hex dominan (Pillow)"
        string accent_color "hex aksen"
    }

    LYRIC_LINE {
        string id PK
        string track_id FK
        int line_order "urutan baris"
        float start_time "detik timestamp LRC"
        string text_original "lirik asli"
        string text_translated_id "hasil deep-translator (cache)"
    }

    PLAYLIST {
        string id PK
        string name "Queue / Favorites"
        datetime updated_at
    }

    PLAYLIST_ITEM {
        string id PK
        string playlist_id FK
        string track_id FK
        int position "urutan putar"
    }
```

---

## 6. Pemetaan Tata Letak UI (Bento Grid Reference)
- **Top Bar:** Navigasi halaman, tombol *Toggle Switch* bahasa (`ID / EN`), tombol `+` untuk membuka modal *Dropzone*, dan kolom pencarian cepat (*Search Queue*).
- **Kolom Kiri (Bento Cards):**
  - *Kartu Atas:* Indikator **BPM**, **Energy**, dan **Mood Badge** hasil analisis Python.
  - *Kartu Tengah:* **Main Player Widget** (Cover art, judul lagu, artis, tombol Prev/Play/Next, dan *interactive progress bar*).
- **Area Tengah (Hero Focus):** Panel **Synced Lyrics** berukuran besar sebagai fokus utama dengan *highlight* baris aktif dan terjemahan dwi-bahasa.
- **Sisi Kanan:** Render karakter anime/manga lokal beresolusi tinggi yang menyatu dengan latar dashboard.
- **Baris Bawah (Bento Cards):** Kartu **Queue / Playlist** (daftar lagu tersimpan) dan kartu **Mini Visualizer / Audio Controls** (pengaturan volume & *playback mode*).

---

## 7. Tech Stack & Dependensi
- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS, `lucide-react`, `music-metadata`, `idb-keyval`.
- **Backend:** Python 3.10+, `fastapi`, `uvicorn`, `python-multipart`, `librosa`, `pillow`, `deep-translator`.