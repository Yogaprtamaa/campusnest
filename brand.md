# Brand — CampusNest

Versi 0.4 (30 Nov 2026). Sumber kebenaran token: `src/app/globals.css` dan
referensi palet di `color-palette.md`. Semua komponen memakai token, bukan hex
langsung.

## Arah visual

Di v0.4 palet diperbarui ke **Paramadina Blue** (satu keluarga biru-abu sejuk
pada hue `202°–210°`): latar kanvas abu-biru terang (`#F6F8FA`), kartu putih
bersih (`#FFFFFF`) dengan border halus (`#E1E9EF`), warna brand biru utama
(`#126395`) dengan aksen biru lembut (`#EAF3F9`), dan tipografi slate gelap
(`#142F40`).

Yang tetap dijaga: status ruangan selalu punya ikon/pola, teks isi minimal 16px,
tidak ada teks di bawah 12px, fokus keyboard jelas (`#126395`), kontras teks AA.

## Warna

Referensi lengkap (RGB, HSL, rasio kontras WCAG, dan pemetaan UI) ada di
`color-palette.md`.

| Token | Hex | Pemakaian |
| --- | --- | --- |
| `brand-600` | `#126395` | Warna brand primer, hero banner, logo badge, tombol primer, menu aktif, ikon, tautan |
| `brand-700` | `#0E517A` | Hover tombol/tautan primer, eyebrow & teks aksen kontras tinggi |
| `brand-800` / `brand-900` | `#0A3E5E` | Active state primer, teks biru gelap di atas chip terang |
| `brand-500` | `#1B7BB3` | Aksen medium, progress bar, garis fokus dekoratif |
| `brand-200` | `#D1E5F3` | Hover border kartu & chip |
| `brand-100` | `#EAF3F9` | Latar menu aktif, wadah ikon kategori & badge gedung, latar status kosong |
| `on-brand-soft` | `#D9EDF9` | Subjudul terang di atas latar `brand-600` |
| `on-brand-muted` | `#C7E3F5` | Eyebrow & keterangan di atas latar `brand-600` |
| `surface` | `#FFFFFF` | Sidebar, topbar, kartu, panel |
| `canvas` (`cream-50`) | `#F6F8FA` | Latar utama halaman |
| `surface-input` / `surface-soft` | `#F5F8FA` | Latar kolom pencarian & tile dalam kartu |
| `surface-muted` (`mist-50`) | `#F4F7FA` | Latar kartu info, header tabel, baris tabel |
| `border` (`line`) | `#E1E9EF` | Garis pemisah sidebar, topbar, kartu, dan footer |
| `ink-900` | `#142F40` | Judul dan teks utama |
| `ink-700` | `#2B4557` | Teks isi |
| `ink-600` / `ink-500` | `#657887` | Teks sekunder, label menu nonaktif, ikon |
| `ink-muted` | `#778895` | Metadata, placeholder, caption, footer |
| `action` | `#C53030` | Status terisi/ditolak/error, tombol destruktif (putih di atasnya 5,4:1) |
| `action-hover` | `#9B2226` | Hover destruktif, teks error di atas latar terang |
| `peach-100` | `#FDECEC` | Latar error/overdue/banner bentrok |
| `sun-100` | `#FEF5D4` | Latar chip pending/peringatan |
| `status-pending` | `#D99A08` | Border/aksen status pending |
| `status-off` | `#778895` | Status nonaktif |

**Status ruangan tidak boleh bergantung pada warna saja.**

| Status | Warna | Pola/ikon |
| --- | --- | --- |
| Kosong | `brand-600` + `brand-100` | Ikon centang |
| Pending | `status-pending` + `sun-100` | Pola titik + ikon jam |
| Terisi | `action` + `peach-100` | Arsir diagonal + ikon silang |
| Nonaktif | `status-off` + `surface-muted` | Garis putus + ikon minus |
| Dipilih | outline `brand-600` 3px | Label "dipilih" |

Catatan kontras: `brand-600` (`#126395`) di atas `#FFFFFF` adalah 6,47:1 (AA)
dan di atas `brand-100` (`#EAF3F9`) adalah 5,76:1 (AA). Chip "Terisi" memakai
`bg-action text-white` (5,4:1).

## Tipografi

| Peran | Font | Catatan |
| --- | --- | --- |
| Display | Bricolage Grotesque (700–800) | Headline landing, tracking rapat |
| UI/isi | Plus Jakarta Sans (400–600) | Teks Indonesia, mudah dibaca |
| Angka/kode | Plus Jakarta Sans `tabular-nums` | Kolom jam dan kode rata |

Skala (lihat `.type-*` di `globals.css`):

| Token | Ukuran / line-height |
| --- | --- |
| `type-display` | clamp 36 → 56 / 1.05 |
| `type-h1` | clamp 30 → 40 / 1.1 |
| `type-h2` | clamp 24 → 28 / 1.2 |
| `type-h3` | 20 / 1.4 |
| `type-body` | 16 / 1.625 |
| `type-small` | 14 / 1.43 |
| `type-eyebrow` | 12 / 1.3, uppercase, tracking 0.14em |

Aturan: body minimal 16px, tidak ada teks di bawah 12px, lebar baris maksimal
±70 karakter.

## Spacing, radius, elevasi

- Spacing 4px: 4, 8, 12, 16, 24, 32, 48, 64, 96 (skala Tailwind default).
- Radius: `sm` 8, `md` 14, `lg` 20, `xl` 24, `pill` 999.
- Elevasi: `card-soft` = putih (`#FFFFFF`) + border `#E1E9EF` +
  `shadow-card` (`0 4px 16px -8px rgba(20,47,64,.08)`). `shadow-soft` untuk
  panel besar, `shadow-float` untuk elemen mengambang (chip, kartu melayang).
- Latar: `.bg-aurora` = kanvas bersih `#F6F8FA` (`var(--color-canvas)`).
- Container maks 1200px (`max-w-6xl`), mobile-first dari 360px.

## Komponen

- **Tombol:** primer `brand-600` (`#126395`) + teks putih, hover `brand-700`
  (`#0E517A`), pill, tinggi 48px; sekunder outline `brand-600` 2px; ghost teks
  `brand-600`; `light` untuk di atas latar brand (`bg-surface text-brand-600`);
  destruktif `action` (`#C53030`). State wajib: hover, focus, active, disabled,
  loading.
- **Input:** label selalu terlihat, tinggi 48px, border `line` 2px, radius `md`.
  Error: border `action` + ikon + pesan spesifik yang terhubung `aria-describedby`.
- **Kartu ruangan:** nama + kode, lantai, kapasitas, maks 3 chip fasilitas, chip
  status (ikon + teks).
- **Floor plan:** tiap ruangan `role="button"`, `tabindex="0"`, `aria-label`
  lengkap, Enter memilih, Esc menutup. Selalu ada legenda dan alternatif daftar.
- **Shell aplikasi:** sidebar rail 88px (`md+`), topbar putih, bottom nav 4 item
  di mobile. Konten `max-w-6xl` dengan padding 16/32px.
- **Feedback:** toast untuk aksi ringan; banner inline untuk error bentrok dengan
  slot alternatif yang bisa diklik.

## Modul prototipe (v0.3)

Prototipe kini mencakup portal mahasiswa, sementara CampusNest (peta dan booking
ruangan) tetap menjadi fitur utama:

- **Dashboard:** ringkasan ruangan, booking, IPK, SKS, tugas, dan tagihan.
- **Akademik:** hub, KRS interaktif (SKS, prasyarat, bentrok jadwal), KHS per
  semester, dan transkrip.
- **Kelas LMS:** daftar kelas, detail kelas dengan tab Ringkasan, Materi, Tugas,
  Presensi, Diskusi, dan Nilai.
- **Jadwal:** jadwal mingguan yang menaut ke detail kelas dan peta ruangan.
- **Keuangan:** tagihan, riwayat, dan mock payment tanpa transaksi nyata.
- **Profil:** data pribadi, akademik, dan akses cepat.
- **Ruang & Booking:** peta Labtek V dan pengajuan booking tetap seperti v0.2.

Semua data berasal dari `src/lib/pilot-data.ts` dan `src/lib/student-data.ts`.
Aksi interaktif (KRS, pembayaran, diskusi, pengumpulan tugas) hanya menyimpan
state di browser dan tidak mengirim data ke server. Role yang dibangun baru
mahasiswa; dosen, admin, dan PMB menyusul.

## Motion

Durasi 150–250 ms, easing standar, hanya untuk transisi state dan buka/tutup
panel. Hormati `prefers-reduced-motion`. Tidak ada animasi yang menghalangi tugas.

## Suara dan copy

Spesifik dan terukur. Sebut ruangan, waktu, atau aksi. Hindari "seamless",
"unlock", "next-level", "smart" tanpa bukti, triad kosong ("Cepat. Mudah.
Cerdas."), dan salam kosong.

| Generik | Spesifik |
| --- | --- |
| "Temukan ruangan dengan mudah" | "Cari Ruang 3.02, lihat posisinya di lantai 3" |
| "Booking tanpa ribet" | "Jadwal bentrok ditolak otomatis, kamu dapat slot kosong terdekat" |
| "Terjadi kesalahan" | "Ruang 3.02 sudah dipesan 10.00–12.00. Slot kosong: 12.00–14.00" |

## Anti-AI checklist

- [ ] Semua warna dan spacing dari token, tidak ada hex literal di komponen.
- [ ] Tidak ada teks kontras di bawah 4,5:1.
- [ ] Semua status punya ikon/pola, bukan warna saja.
- [ ] Semua alur bisa dikerjakan dengan keyboard.
- [ ] Ada state loading, kosong, error, dan sukses.
- [ ] Copy menyebut ruangan, waktu, atau aksi spesifik.
- [ ] Tidak ada elemen dekoratif di area kerja selain latar aurora dan bayangan kartu.
- [ ] Diuji di lebar 360px tanpa overflow horizontal.

## Pengungkapan AI

Claude, Gemini, dan DeepSeek dipakai sebagai asisten. Setiap keputusan desain dan
kode harus bisa dijelaskan anggota tim saat sesi tanya jawab juri.
