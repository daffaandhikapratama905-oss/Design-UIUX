# Development Task Breakdown: Anime Bento Music Player

**Lokasi Monorepo:** `design-uiux/music-player/tasks.md`  
**Acuan:** `requirements.md` & `design.md`

---

## Phase 1: Inisialisasi Proyek & Struktur Monorepo
- [ ] **1.1 Setup Folder Utama:** Pastikan struktur `music-player/client/` dan `music-player/server/` terpisah rapi di dalam monorepo `design-uiux`.
- [ ] **1.2 Setup Frontend (`client/`):**
  - Inisialisasi proyek Vite + React + TypeScript.
  - Konfigurasi Tailwind CSS dan tambahkan font `Plus Jakarta Sans` & `Inter`.
  - Install dependensi: `lucide-react`, `music-metadata`, `idb-keyval`.
  - Siapkan folder `public/characters/` dan salin aset PNG karakter anime/manga lokal (non-AI) untuk pengetesan awal.
- [ ] **1.3 Setup Backend (`server/`):**
  - Buat *virtual environment* Python (`python -m venv venv`) dan file `requirements.txt`.
  - Install dependensi: `fastapi`, `uvicorn`, `python-multipart`, `librosa`, `pillow`, `deep-translator`.

---

## Phase 2: Backend Modular (`music-player/server/`)
- [ ] **2.1 Skema Data (`schemas/response.py`):**
  - Buat model Pydantic `AudioAnalysisResponse` (`bpm`, `energy`, `mood`, `primary_color`, `accent_color`).
  - Buat model `TranslateRequest` & `TranslateResponse` untuk penerjemahan lirik secara *batch*.
- [ ] **2.2 Layanan Analisis Audio (`services/audio_service.py`):**
  - Implementasi ekstraksi tempo (BPM) dan *RMS energy* menggunakan `librosa` (dibatasi 30 detik pertama untuk kecepatan proses).
  - Buat logika klasifikasi *mood* (`chill`, `hype`, `sad`, `energetic`) berdasarkan kombinasi BPM dan energi.
- [ ] **2.3 Layanan Ekstraksi Warna (`services/color_service.py`):**
  - Implementasi ekstraksi warna dominan dari *cover art* (atau gambar fallback) menggunakan `Pillow`.
- [ ] **2.4 Layanan Penerjemah Lirik (`services/translate_service.py`):**
  - Implementasi terjemahan *batch* baris lirik (`EN` $\leftrightarrow$ `ID`) yang mendukung bahasa gaul (*slang*) menggunakan `deep-translator`.
- [ ] **2.5 Routing & Entry Point (`routers/` & `main.py`):**
  - Buat endpoint `POST /analyze` di `routers/analyze.py` (menerima upload file audio & opsional cover art).
  - Buat endpoint `POST /translate` di `routers/translate.py`.
  - Gabungkan router dan konfigurasi CORS di `main.py`.

---

## Phase 3: Core Frontend — Storage, Audio & Lyrics (`music-player/client/`)
- [ ] **3.1 Tipe Data & IndexedDB (`types/` & `utils/storage.ts`):**
  - Definisikan interface sesuai ERD (`Track`, `AudioAnalysis`, `LyricLine`, `PlaylistItem`).
  - Buat helper penyimpanan dan pengambilan file audio/cover dari IndexedDB menggunakan `idb-keyval`.
- [ ] **3.2 Ekstraksi Metadata & LRC Parser (`utils/metadata.ts` & `utils/lrcParser.ts`):**
  - Baca tag ID3 (judul, artis, durasi, cover art) saat file audio di-drop menggunakan `music-metadata`.
  - Buat parser file `.lrc` manual dan fetcher lirik sinkron otomatis dari API publik **LRCLIB**.
- [ ] **3.3 Custom Hooks (`hooks/`):**
  - `useAudioPlayer`: Kontrol `<audio>` HTML5, manajemen *queue* (next, prev, shuffle, repeat), *Blob URL*, dan **Media Session API**.
  - `useLyricsSync`: Sinkronisasi indeks lirik aktif dengan `currentTime` audio serta fungsi *click-to-seek*.
  - `useKeyboardShortcuts`: Pintasan `Spasi` (Play/Pause), `ArrowLeft`/`ArrowRight` ($\pm 5$ detik), dan `M` (Mute).

---

## Phase 4: UI Bento Grid, Theme Dinamis & Dwi-Bahasa
- [ ] **4.1 Sistem Tema Dinamis (`contexts/ThemeContext.tsx` & `index.css`):**
  - Definisikan CSS Variables (`--bg-canvas`, `--bg-card`, `--accent-primary`, `--accent-soft`, `--text-main`).
  - Buat fungsi konversi warna HSL untuk mengkalibrasi warna dari backend agar tetap pastel lembut dan bertransisi halus (`700ms`).
- [ ] **4.2 Sistem Dwi-Bahasa (`contexts/LanguageContext.tsx` & `utils/i18n.ts`):**
  - Buat kamus teks UI statis (`ID` & `EN`) + tombol *toggle switch*.
  - Hubungkan mode `ID` dengan endpoint `POST /translate` Python dan simpan hasil terjemahan ke *cache* IndexedDB.
- [ ] **4.3 Komponen Bento Grid (`components/`):**
  - `TopBar.tsx`: Navigasi *pill*, tombol *toggle* bahasa `ID / EN`, tombol `+` (buka modal dropzone), dan *search bar*.
  - `MoodBpmCard.tsx`: Kartu kiri atas penampil angka BPM, energi, dan *mood badge*.
  - `PlayerCard.tsx`: Kartu kiri tengah bergaya widget pastel dengan tombol Play berdenyut sesuai BPM.
  - `LyricsHero.tsx`: Panel lirik utama dengan *gradient mask*, auto-scroll halus, dan sub-baris terjemahan.
  - `CharacterDisplay.tsx`: Render karakter anime/manga lokal di sisi kanan + tombol *shuffle* karakter.
  - `QueueSection.tsx`: Kartu antrean lagu horizontal di baris bawah & kartu tag metadata.
  - `DropzoneModal.tsx`: Area *drag-and-drop* multi-file (`.mp3`/`.wav`/`.flac` + `.lrc`) serta global *drag overlay*.

---

## Phase 5: Integrasi Akhir & Pengujian
- [ ] **5.1 Koneksi Asinkron Client-Server:** Pastikan lagu langsung berputar (`0 ms`) di frontend sementara analisis BPM/warna dari FastAPI memperbarui UI secara otomatis di latar belakang.
- [ ] **5.2 Penyesuaian Responsif:** Uji tampilan di layar Desktop ($\ge 1024\text{px}$), Tablet, dan Mobile ($< 768\text{px}$).
- [ ] **5.3 Uji Coba Skenario:**
  - *Drop* 3+ lagu sekaligus dan uji transisi antar lagu serta perubahan tema *mood*.
  - Uji fallback saat backend Python mati (pemutar musik, lirik LRCLIB, dan tema default tetap berjalan normal).