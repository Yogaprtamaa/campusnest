# Brand — CampusNest

Versi 0.3 (28 Nov 2026). Sumber kebenaran token: `src/app/globals.css`.
Semua komponen memakai token, bukan hex langsung.

## Arah visual

DNA awal dari PRD: hijau tua pekat, krim hangat, aksen oranye, headline tebal,
bentuk blob, maskot. Di v0.2 arah itu dicampur dengan referensi dashboard pastel
yang diminta pengguna: latar lavender–mint lembut, kartu putih membulat, bayangan
halus, sidebar rail ikon, ilustrasi flat, sapaan personal ("Hai, Raya 👋").

Yang diambil: palet hangat + pastel, kartu putih besar beradius, gradien aurora
tipis di latar, ikon garis, ilustrasi flat sederhana.

Yang tetap dijaga: status ruangan selalu punya ikon/pola, teks isi minimal 16px,
tidak ada teks di bawah 12px, fokus keyboard jelas, kontras teks AA.

### Tradeoff terhadap aturan PRD

PRD v0.1 melarang soft shadow dan dekorasi di area kerja. Permintaan pengguna
secara eksplisit menginginkan gaya dashboard pastel dengan kartu berbayang, jadi
aturan itu dilonggarkan **hanya untuk elevasi kartu dan latar aurora**. Yang tidak
dilonggarkan: kontras, status berbasis ikon, ukuran teks, dan fokus keyboard.
Dekorasi blob/maskot tetap hanya di landing, empty state, dan onboarding.

## Warna

| Token | Hex | Pemakaian |
| --- | --- | --- |
| `brand-900` | `#083D2B` | Hero, footer, judul di atas krim |
| `brand-700` | `#0E5C40` | Warna brand, navbar |
| `brand-500` | `#1F8A5F` | Status kosong, ikon, nomor langkah |
| `brand-100` | `#D9F0E4` | Latar status kosong, chip |
| `cream-50` | `#FFFBEA` | Latar halaman |
| `cream-100` | `#FFF3C4` | Latar section, kartu sekunder |
| `action` | `#D93A10` | Tombol primer (putih di atasnya ±4,6:1) |
| `action-hover` | `#B32E0B` | Hover tombol, teks error di atas krim |
| `action-bright` | `#FF4A1C` | Dekorasi/blok besar saja, bukan teks kecil |
| `accent-yellow` | `#FFD60A` | Aksen, status pending, focus ring di latar gelap |
| `accent-mint` | `#8EDCCB` | Aksen sekunder |
| `indigo-900` | `#1B1464` | Focus ring, outline ruangan terpilih |
| `ink-900` | `#17172B` | Judul dan teks utama |
| `ink-700` | `#2E2E3F` | Teks isi |
| `ink-500` | `#5B5B70` | Teks sekunder |
| `line` | `#E4DCB8` | Border di atas krim |
| `surface` | `#FFFFFF` | Kartu, panel, header |
| `surface-soft` | `#FBFAFF` | Latar dalam kartu |
| `mist-50` | `#F6F4FF` | Latar section pastel, baris tabel |
| `mist-100` | `#ECE9FF` | Latar aurora, chip |
| `mist-200` | `#DCD6FF` | Gradien aurora |
| `mint-50` | `#EFFAF4` | Latar section pastel |
| `mint-100` | `#DDF6EA` | Latar aurora, chip |
| `mint-200` | `#C3EEDD` | Gradien aurora |
| `lilac-500` | `#8B7CF6` | Aksen ikon, garis detail |
| `lilac-600` | `#6D5AE6` | Aksen teks/ikon di latar terang |
| `peach-100` | `#FFE9DE` | Latar error/banner |
| `sun-100` | `#FFF4CC` | Latar chip pending |
| `status-off` | `#9A9AA8` | Status nonaktif |

**Status ruangan tidak boleh bergantung pada warna saja.**

| Status | Warna | Pola/ikon |
| --- | --- | --- |
| Kosong | `brand-500` | Ikon centang |
| Pending | `accent-yellow` | Pola titik + ikon jam |
| Terisi | `action` | Arsir diagonal + ikon silang |
| Nonaktif | `status-off` | Garis putus + ikon minus |
| Dipilih | outline `indigo-900` 3px | Label "dipilih" |

Catatan kontras: `action` di atas krim hanya 4,44:1, jadi teks oranye memakai
`action-hover` (`#B32E0B`). Chip "Terisi" memakai `bg-action text-white` (4,60:1).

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
- Radius: `sm` 8, `md` 16, `lg` 28, `xl` 36, `pill` 999.
- Elevasi: `card-soft` = putih + border tipis `rgba(27,20,100,.06)` +
  `shadow-card` (`0 12px 32px -20px rgba(27,20,100,.24)`). `shadow-soft` untuk
  panel besar, `shadow-float` untuk elemen mengambang (chip, header).
- Latar: `.bg-aurora` = krim + tiga radial gradient (`mist-200` kiri atas,
  `mint-200` kanan atas, `mist-100` kiri bawah). Tanpa `background-attachment:
  fixed` agar tidak janky di mobile.
- Container maks 1200px (`max-w-6xl`), mobile-first dari 360px.

## Komponen

- **Tombol:** primer `action` + teks putih, pill, tinggi 48px; sekunder outline
  `brand-700` 2px; ghost teks `brand-700`; `light` untuk di atas latar gelap
  (`bg-surface text-brand-900`); destruktif `ink-700`. State wajib: hover, focus,
  active, disabled, loading.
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
