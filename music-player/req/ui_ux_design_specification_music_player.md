# UI/UX Design Specification: Anime Bento Music Player

**Lokasi Monorepo:** `design-uiux/music-player/design.md`  
**Referensi Visual:** Soft Pastel Bento Grid + Anime Character Render (Non-AI)

---

## 1. Filosofi Visual & Estetika

Antarmuka mengusung konsep **"Kawaii-Minimalist Bento Dashboard"**: perpaduan kartu-kartu modular (*Bento Grid*) bersudut membulat lembut dengan palet warna pastel hangat dan ruang kosong (*whitespace*) yang lega agar lirik lagu dan ilustrasi karakter menjadi fokus utama tanpa terasa sesak.

* **Prinsip Utama:** *Zero-clutter*, tipografi bersih dengan kontras terjaga, dan transisi warna latar yang merespons emosi (*mood*) lagu secara halus.
* **Keseimbangan Layer:**
  1. **Base Layer:** Latar belakang pastel lembut dengan pola titik (*dot grid*) atau tanda tambah (`+`) halus beropasitas rendah.
  2. **Character Layer:** Ilustrasi karakter anime/manga lokal (PNG transparan) di sisi kanan yang berbaur secara natural di belakang kartu mengambang.
  3. **Bento Card Layer:** Kartu putih semi-transparan (`backdrop-blur`) dengan border tipis dan bayangan (*drop shadow*) sangat lembut.

---

## 2. Sistem Warna Dinamis (Dynamic Mood Palette)

Aplikasi menggunakan **CSS Variables** pada level `:root` yang bertransisi selama `700ms ease-in-out` setiap kali lagu baru selesai dianalisis oleh backend Python (`librosa` + `Pillow`).

### A. Palet Default & Preset Mood

| Token CSS Variable | Default (Soft Pink) | Chill / Calm (Sage Lavender) | Hype / Energetic (Warm Coral) | Sad / Melancholy (Muted Ice) |
| :--- | :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#FFF6F8` | `#F4F6FA` | `#FFF5F2` | `#F1F5F9` |
| `--bg-card` | `rgba(255, 255, 255, 0.85)` | `rgba(255, 255, 255, 0.85)` | `rgba(255, 255, 255, 0.88)` | `rgba(255, 255, 255, 0.82)` |
| `--accent-primary` | `#F4729B` | `#8B8DF2` | `#FB7185` | `#6488EA` |
| `--accent-soft` | `#FDE8EF` | `#EAEAFF` | `#FFE4E6` | `#E0E7FF` |
| `--text-main` | `#33292E` | `#262938` | `#382628` | `#1E293B` |
| `--text-muted` | `#8C7A82` | `#737894` | `#947377` | `#64748B` |
| `--border-subtle` | `#F8DCE4` | `#E0E2F5` | `#FAD4D8` | `#CBD5E1` |

### B. Kalibrasi Warna Cover Art (`Pillow`)
Jika backend mengirimkan warna dominan sampul album (`primary_color`), frontend akan mengonversinya ke ruang warna **HSL** dan membatasi nilai:
* **Saturation ($S$):** Dikunci pada rentang $45\% - 75\%$ agar tetap bernuansa pastel.
* **Lightness ($L$):** `--bg-canvas` dikunci pada $95\% - 97\%$, sedangkan `--accent-primary` pada $62\% - 70\%$ agar keterbacaan teks tetap memenuhi standar kontras.

---

## 3. Tipografi & Hierarki Teks

Menggunakan kombinasi font sans-serif modern yang bulat dan ramah (*friendly geometric*):
* **Primary Font:** `Plus Jakarta Sans` atau `Quicksand` (untuk judul lagu, lirik utama, dan angka statistik).
* **Secondary / UI Font:** `Inter` (untuk label kecil, metadata, dan kontrol waktu).

### Skala Tipografi
* **Active Lyric Line (Hero):** `1.75rem` (`28px`) – `2.25rem` (`36px`), `font-weight: 700`, warna `--accent-primary`.
* **Inactive Lyric Line:** `1.125rem` (`18px`) – `1.25rem` (`20px`), `font-weight: 500`, warna `--text-muted` dengan `opacity: 0.6`.
* **Translated Lyric Sub-line (ID):** `0.95rem` (`15px`), `font-weight: 500`, warna `--text-main` (`opacity: 0.8`).
* **Song Title (Player Card):** `1.125rem` (`18px`), `font-weight: 700`, *truncate* 1 baris.
* **BPM / Hero Metric:** `2rem` (`32px`), `font-weight: 800`, warna `--accent-primary`.

---

## 4. Arsitektur Tata Letak (Bento Grid Layout)

Mengadopsi struktur visual referensi dengan **12-Column Responsive Grid** pada layar desktop (`max-width: 1440px`, `padding: 24px`, `gap: 20px`):

```text
+-----------------------------------------------------------------------------------+
| [App Icon]  [Home] [Queue] [Lyrics]     (Avatar)   [ID | EN]  [+ Add]  [Search]   |  <- Top Bar (Pill)
+-----------------------+-----------------------------------+-----------------------+
|  MOOD & BPM CARD      |                                   |                       |
|  128 BPM | Energetic  |       SYNCED LYRICS (HERO)        |    ANIME CHARACTER    |
|  [Energy Bar 84%]     |                                   |        RENDER         |
+-----------------------+   ♪ Previous lyric line faded     |     (Transparent PNG  |
|  MAIN PLAYER CARD     |   ► ACTIVE LYRIC HIGHLIGHTED      |      from local       |
|  [  Square Cover   ]  |     Terjemahan bahasa gaul (ID)   |      public/ folder)  |
|  Moshi Moshi          |   ♪ Next upcoming lyric line      |                       |
|  by Sasane            |                                   |      [Floating Social |
|  [|<]  [ Play ]  [>|] |   (Click any line to seek)        |       / Shuffle Btn]  |
|  [====o---------]     |                                   |                       |
+-----------------------+-----------------------------------+-----------------------+
| [Mini Nav] | TRACK INFO / TAGS  |      QUEUE / PLAYLIST (Horizontal Cards)        |  <- Bottom Row
| [Home]     | Album, Format,     |  [Cover 1]  [Cover 2]  [Cover 3]  [+ Drop Here] |
| [Heart]    | Mood & Color Pills |  Song A     Song B     Song C                   |
+------------+--------------------+-------------------------------------------------+
```

### Rincian Komponen Utama

1. **Top Bar (`height: 64px`, `border-radius: 9999px`):**
   * **Kiri:** Tab navigasi bergaya *pill* dengan latar `--accent-soft` pada tab aktif.
   * **Kanan:**
     * **Language Toggle Switch (`ID / EN`):** Kapsul interaktif dengan indikator geser untuk mengganti bahasa antarmuka dan mengaktifkan sub-lirik terjemahan.
     * **Tombol `+` (Add Music):** Lingkaran solid `--accent-primary` berwarna putih di tengah untuk memicu modal/drawer *Dropzone*.
     * **Quick Search Input:** Kolom pencarian berbentuk *pill* untuk memfilter lagu di antrean.

2. **Kolom Kiri — Bento Widgets (`width: ~280px - 320px`):**
   * **Mood & BPM Card:** Menampilkan angka BPM besar di sisi kiri dan *pill badges* (`Mood`, `Energy %`) di sisi kanan, lengkap dengan *mini progress indicator* di bagian bawah.
   * **Main Player Card:**
     * *Cover Art* persegi (`aspect-square`, `border-radius: 20px`) dengan bayangan lembut.
     * Judul lagu rata tengah, nama artis di bawahnya, dan ikon hati (*favorite*).
     * Kontrol **Prev**, **Play/Pause** (tombol lingkaran utama `--accent-primary`), dan **Next**.
     * *Seek bar* tipis dengan *thumb* bulat.

3. **Area Tengah — Synced Lyrics Hero:**
   * Tanpa kotak *card* penuh yang kaku—teks lirik melayang bersih di atas kanvas pastel agar terasa lega seperti tipografi *"let's be friends"* pada referensi.
   * Menggunakan efek **CSS `mask-image`** (*linear-gradient* memudar di bagian atas dan bawah) agar daftar lirik yang di-*scroll* tampak menyatu halus dengan latar belakang.
   * **Global Drag-and-Drop Overlay:** Jika pengguna menyeret file `.mp3`/`.lrc` ke mana saja di layar, area tengah memunculkan bingkai garis putus-putus (`border-dashed`) pastel dengan ikon unggah.

4. **Sisi Kanan — Anime/Manga Character Showcase:**
   * Menampilkan ilustrasi karakter PNG transparan dari `public/characters/` dengan posisi `object-contain` di sisi kanan layar.
   * Dilengkapi 2 tombol aksi mengambang (*floating square buttons* `border-radius: 14px`) di tepi kanan untuk **Ganti Karakter Acak** dan **Toggle Tampilan Karakter** (sembunyikan/tampilkan).

5. **Baris Bawah — Queue & Metadata:**
   * **Vertical Mini Pill:** Strip vertikal kecil untuk pintasan cepat (Home, Favorites, Visualizer, Settings).
   * **Metadata & Mood Tags Card:** Menampilkan info teknis file (durasi, format audio) serta tag *mood* dan kode warna dominan berbentuk *pill* pastel.
   * **Queue Card (Pengganti Kartu "Media"):** Menampilkan 3–4 kartu lagu berikutnya secara horizontal dengan *cover art* vertikal (`aspect-[3/4]`, `border-radius: 16px`) yang dapat diklik untuk langsung memutar lagu tersebut.

---

## 5. Spesifikasi Komponen Khusus

### A. Dropzone Modal & Global Drag State
* **Tampilan:** Kartu putih membulat (`border-radius: 28px`) dengan area dalam berbingkai garis putus-putus `2px dashed var(--accent-primary)` dan latar `--accent-soft`.
* **Dukungan File:** Menerima multi-file audio (`.mp3`, `.wav`, `.flac`, `.ogg`) dan file lirik (`.lrc`) secara bersamaan, lengkap dengan indikator status ekstraksi metadata.

### B. Micro-Interactions & Animasi
* **Card Hover:** Kartu Bento terangkat halus (`translateY(-2px)`) dengan transisi `200ms ease`.
* **Play Button Pulse:** Saat audio berputar, tombol Play memancarkan efek *ring glow* lembut berdenyut mengikuti tempo **BPM** lagu (`animation-duration: calc(60s / var(--bpm))`).
* **Lyric Scroll:** Perpindahan baris aktif menggunakan `scrollIntoView({ behavior: 'smooth', block: 'center' })` dengan transisi skala `scale(1.03)` pada baris yang sedang dinyanyikan.

---

## 6. Responsivitas (Desktop & Mobile)

* **Desktop ($\ge 1024\text{px}$):** Tata letak 3 kolom penuh (Bento Kiri, Lirik Tengah, Karakter Kanan) + Baris Bawah.
* **Tablet ($768\text{px} - 1023\text{px}$):** Karakter anime bergeser menjadi watermark halus di latar kanan bawah; Bento Kiri dan Lirik Tengah berdampingan (2 kolom).
* **Mobile ($< 768\text{px}$):** Susunan vertikal 1 kolom — Top Bar ringkas, Player Card di atas, Panel Lirik di tengah, dan Queue di bagian bawah (ilustrasi karakter disembunyikan otomatis agar fokus pada kontrol dan lirik).