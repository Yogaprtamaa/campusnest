# Color Palette — CampusNest (Paramadina Blue)

Dokumentasi palet warna berdasarkan desain antarmuka **CampusNest — Universitas Paramadina Kampus Cipayung**.

Seluruh warna berada dalam satu keluarga rona biru-abu sejuk (*cool slate-blue*, hue `202°–210°`), menghasilkan tampilan yang bersih, tenang, dan mudah dipindai untuk kebutuhan pencarian ruang dan navigasi kampus.

---

## 1. Palet Utama (Diekstrak dari Desain)

### Brand & Aksen

| Token | Hex | RGB | HSL | Pemakaian di UI |
| :--- | :--- | :--- | :--- | :--- |
| `brand-600` *(Primary)* | `#126395` | `rgb(18, 99, 149)` | `hsl(203, 78%, 33%)` | Latar hero banner, badge logo, teks & ikon menu aktif (`Beranda`), ikon kategori, huruf badge gedung (`A`, `C`, `D`), tautan `Lihat peta`, ikon lokasi topbar, ikon info di kartu catatan |
| `brand-100` *(Soft Tint)* | `#EAF3F9` | `rgb(234, 243, 249)` | `hsl(204, 56%, 95%)` | Latar pil menu sidebar aktif, wadah ikon kategori (`Ruang kelas`, `Ruang dosen`, `Laboratorium`), wadah badge gedung (`A`, `C`, `D`) |
| `on-brand-soft` | `#D9EDF9` | `rgb(217, 237, 249)` | `hsl(202, 73%, 91%)` | Subjudul terang di atas hero banner (`3 gedung, satu peta kampus`) |
| `on-brand-muted` | `#C7E3F5` | `rgb(199, 227, 245)` | `hsl(203, 70%, 87%)` | Eyebrow & keterangan sekunder di atas hero banner (`KAMPUS CIPAYUNG`, `Denah ilustratif · Belum diverifikasi`) |

### Permukaan & Latar (*Surfaces*)

| Token | Hex | RGB | HSL | Pemakaian di UI |
| :--- | :--- | :--- | :--- | :--- |
| `surface` | `#FFFFFF` | `rgb(255, 255, 255)` | `hsl(0, 0%, 100%)` | Sidebar, topbar, kartu kategori, kartu gedung, teks utama & CTA di atas hero banner |
| `canvas` | `#F6F8FA` | `rgb(246, 248, 250)` | `hsl(210, 29%, 97%)` | Latar utama area konten halaman |
| `surface-input` | `#F5F8FA` | `rgb(245, 248, 250)` | `hsl(204, 33%, 97%)` | Latar kolom pencarian di topbar |
| `surface-muted` | `#F4F7FA` | `rgb(244, 247, 250)` | `hsl(210, 37%, 97%)` | Latar kartu catatan `Denah ilustratif` di bawah sidebar |

### Garis & Pembatas (*Borders*)

| Token | Hex | RGB | HSL | Pemakaian di UI |
| :--- | :--- | :--- | :--- | :--- |
| `border` | `#E1E9EF` | `rgb(225, 233, 239)` | `hsl(206, 30%, 91%)` | Garis pemisah kanan sidebar, garis bawah topbar, garis pembatas footer |

### Teks & Ikon (*Ink*)

| Token | Hex | RGB | HSL | Pemakaian di UI |
| :--- | :--- | :--- | :--- | :--- |
| `ink-900` *(Primary)* | `#142F40` | `rgb(20, 47, 64)` | `hsl(203, 52%, 16%)` | Wordmark `CAMPUSNEST`, judul halaman (`Temukan ruangan kampusmu`), judul seksi (`Cari berdasarkan kategori`, `Jelajahi gedung`), judul kartu, lokasi `Kampus Cipayung`, judul kartu info |
| `ink-600` *(Secondary)* | `#657887` | `rgb(101, 120, 135)` | `hsl(206, 14%, 46%)` | Label & ikon menu sidebar nonaktif, label seksi `MENU UTAMA`, ikon kaca pembesar, ikon chevron kartu |
| `ink-500` *(Muted)* | `#778895` | `rgb(119, 136, 149)` | `hsl(206, 12%, 53%)` | Subjudul halaman, placeholder pencarian, metadata kartu gedung (`Gedung A · 8 lantai`), teks contoh kode (`Contoh kode: A2-3 · C2-3 · D2-3`), isi kartu catatan, teks footer |

---

## 2. Pemetaan Elemen UI

| Area / Komponen | Latar | Teks / Ikon | Garis / Catatan |
| :--- | :--- | :--- | :--- |
| **Sidebar** | `#FFFFFF` | Aktif `#126395` di atas `#EAF3F9`; nonaktif `#657887` | Border kanan `1px solid #E1E9EF` |
| **Kartu Info Sidebar** | `#F4F7FA` | Ikon `#126395`, judul `#142F40`, isi `#778895` | Sudut membulat lembut, tanpa border keras |
| **Topbar & Search** | Topbar `#FFFFFF`, input `#F5F8FA` | Ikon `#657887`, placeholder `#778895`, lokasi `#142F40` + pin `#126395` | Border bawah `1px solid #E1E9EF` |
| **Hero Banner** | `#126395` (solid) | Judul & CTA `#FFFFFF`, subjudul `#D9EDF9`, keterangan `#C7E3F5` | Radius besar (`16px–20px`) |
| **Kartu Kategori & Gedung** | `#FFFFFF` | Wadah ikon/badge `#EAF3F9`, ikon/huruf `#126395`, judul `#142F40`, subjudul `#778895` | Kontras lembut terhadap canvas `#F6F8FA` |
| **Footer** | `#F6F8FA` | `#778895` | Garis atas `1px solid #E1E9EF` |

---

## 3. Warna Turunan & State Interaktif (Rekomendasi)

Token berikut bukan diambil langsung dari piksel gambar statis, tetapi diturunkan dari hue yang sama (`203°`) untuk kebutuhan state interaktif saat implementasi:

| Token | Hex | Kegunaan |
| :--- | :--- | :--- |
| `brand-700` | `#0E517A` | State `:hover` tombol/tautan primer dan hero banner interaktif |
| `brand-800` | `#0A3E5E` | State `:active` elemen primer |
| `brand-200` | `#D1E5F3` | State `:hover` untuk chip/pil berlatar `#EAF3F9` atau border kartu saat hover |
| `focus-ring` | `#126395` | Outline fokus keyboard (`2px solid #126395`, `outline-offset: 2px`) |

---

## 4. Kontras & Aksesibilitas (WCAG 2.1)

| Kombinasi (Teks / Latar) | Rasio Kontras | Status WCAG |
| :--- | :---: | :--- |
| `#142F40` di atas `#FFFFFF` | **13.90 : 1** | AAA |
| `#142F40` di atas `#F6F8FA` | **13.06 : 1** | AAA |
| `#142F40` di atas `#F4F7FA` | **12.93 : 1** | AAA |
| `#126395` di atas `#FFFFFF` | **6.47 : 1** | AA |
| `#FFFFFF` di atas `#126395` | **6.47 : 1** | AA |
| `#126395` di atas `#F6F8FA` | **6.08 : 1** | AA |
| `#126395` di atas `#EAF3F9` | **5.76 : 1** | AA |
| `#D9EDF9` di atas `#126395` | **5.37 : 1** | AA |
| `#C7E3F5` di atas `#126395` | **4.85 : 1** | AA |
| `#657887` di atas `#FFFFFF` | **4.58 : 1** | AA |
| `#657887` di atas `#F6F8FA` | **4.30 : 1** | AA Large *(sedikit di bawah 4.5:1 untuk teks kecil)* |
| `#778895` di atas `#FFFFFF` / `#F6F8FA` | **3.66 : 1** / **3.44 : 1** | AA Large *(gunakan hanya untuk metadata/caption sekunder; jika butuh AA teks kecil ≥4.5:1, gelapkan ke `#586B7A`)* |

---

## 5. Kode Siap Pakai

### CSS Custom Properties

```css
:root {
  /* Brand */
  --color-brand-600: #126395;
  --color-brand-700: #0e517a;
  --color-brand-800: #0a3e5e;
  --color-brand-200: #d1e5f3;
  --color-brand-100: #eaf3f9;
  --color-on-brand-soft: #d9edf9;
  --color-on-brand-muted: #c7e3f5;

  /* Surfaces */
  --color-surface: #ffffff;
  --color-canvas: #f6f8fa;
  --color-surface-input: #f5f8fa;
  --color-surface-muted: #f4f7fa;

  /* Borders */
  --color-border: #e1e9ef;

  /* Ink / Typography */
  --color-ink-900: #142f40;
  --color-ink-600: #657887;
  --color-ink-500: #778895;
}
```

### Tailwind CSS v4 (`@theme`)

```css
@theme {
  --color-brand-600: #126395;
  --color-brand-700: #0e517a;
  --color-brand-800: #0a3e5e;
  --color-brand-200: #d1e5f3;
  --color-brand-100: #eaf3f9;
  --color-on-brand-soft: #d9edf9;
  --color-on-brand-muted: #c7e3f5;

  --color-surface: #ffffff;
  --color-canvas: #f6f8fa;
  --color-surface-input: #f5f8fa;
  --color-surface-muted: #f4f7fa;

  --color-border: #e1e9ef;

  --color-ink-900: #142f40;
  --color-ink-600: #657887;
  --color-ink-500: #778895;
}
```
