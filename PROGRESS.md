# Progres — CampusNest vs Studi EdLink & SEVIMA

Diperbarui: 28 November 2026
Basis studi: `studi-edlink-sevima-campus-management-system.md` (University Management System)
Commit terakhir: `06a3178` — *Initial commit from Create Next App*
Branch: `main`

Dokumen ini menjawab satu pertanyaan: **dari rancangan UMS di dokumen studi, bagian mana
yang sudah jadi di prototipe ini, bagian mana yang belum, dan apa yang masuk akal
dikerjakan berikutnya.**

Catatan penting di awal: dokumen studi merancang **UMS lengkap** (SIAKAD + LMS + PMB +
keuangan + kemahasiswaan + tugas akhir + CBT + kepegawaian + PDDIKTI). CampusNest adalah
**prototipe hackathon STACK 2026 (GDGoC ITB, Case 1)**, jadi yang dibangun adalah irisan
yang bisa didemokan, bukan seluruh 9 modul. Persentase di bawah mengukur kesiapan
terhadap dokumen studi, bukan kualitas produk.

---

## 1. Ringkasan satu paragraf

Yang sudah berjalan: portal mahasiswa lengkap secara tampilan (dashboard, akademik,
KRS, KHS, transkrip, jadwal, kelas LMS dengan 6 tab, keuangan dengan mock payment,
profil), plus peta ruangan Labtek V 3 lantai dan daftar booking. Yang belum ada sama
sekali: autentikasi nyata, database, RBAC, sisi dosen, sisi admin (komponennya ada,
halamannya belum), PMB, dan seluruh modul lanjutan. Semua data berasal dari
`src/lib/*.ts`, dan semua aksi hanya menyimpan state di browser.

---

## 2. Posisi teknis saat ini

| Aspek | Kondisi |
| --- | --- |
| Stack | Next.js 16.4.6 (App Router), React 19, Tailwind v4, TypeScript |
| Route | 15 halaman (`/`, `/masuk`, `/dashboard`, `/akademik/*`, `/kelas/*`, `/jadwal`, `/keuangan`, `/profil`, `/peta`, `/booking-saya`) |
| Komponen | 48 file di `src`, 11 di antaranya client component |
| Data | 3 file sintetis: `student-data.ts`, `pilot-data.ts`, `admin-data.ts` |
| Database | Belum ada. Tidak ada `.env`, tidak ada Supabase client |
| Auth / sesi | Belum ada. `/masuk` hanya memvalidasi domain `@itb.ac.id` lalu menampilkan pesan bahwa Supabase belum dikonfigurasi |
| Server logic | Tidak ada server action, route handler, atau API |
| Persistensi aksi | Hanya `useState` di browser; hilang saat halaman ditutup |
| Role yang dibangun | Mahasiswa saja (hard-coded "Raya Putri") |
| Verifikasi | `pnpm lint` lolos, `pnpm build` lolos (28 Nov 2026) |
| Test | Belum ada test apa pun |

---

## 3. Peta modul dokumen studi → implementasi

### 3.1 LMS (EdLink-style)

| Modul studi | Status | Bukti / catatan |
| --- | --- | --- |
| Kelas | ✅ tampilan | `/kelas`, `/kelas/[slug]`, 7 mata kuliah dari `currentCourses` |
| Sesi kuliah | ⚠️ sebagian | "Sesi berikutnya" + 14 topik pekan di tab Presensi; belum ada entitas sesi, tanggal, atau agenda tersimpan |
| Materi | ⚠️ tampilan | 5 berkas contoh (PDF/video/DOCX); tombol "Unduh" hanya penanda |
| Tugas | ⚠️ simulasi | Status pending/submitted/graded, tombol "Kumpulkan" mengubah state lokal; tidak ada upload file |
| Kuis | ❌ | Tidak ada modul kuis; hanya disebut sebagai judul tugas |
| Presensi | ⚠️ rekap | Grid H/I/A per pekan; belum per sesi, belum QR, belum input dosen |
| Diskusi | ⚠️ simulasi | Buat thread tersimpan di `useState`, belum ada balasan/mention |
| Video conference | ❌ | Belum ada tautan meeting atau rekaman |
| Nilai | ⚠️ tampilan | Tabel komponen + bobot + kontribusi untuk satu kelas; UAS kosong, tidak bisa diinput |
| Notifikasi | ⚠️ statis | Pengumuman hard-coded di data; tidak ada pengingat atau push |
| Progres belajar | ✅ ringkas | Persentase materi, presensi, tugas selesai per kelas |
| Integrasi ke SIAKAD | ❌ | Kelas LMS masih daftar terpisah, belum terhubung ke `CourseOffering` |

### 3.2 SIAKAD (SEVIMA-style)

| Modul studi | Status | Bukti / catatan |
| --- | --- | --- |
| Mahasiswa | ⚠️ baca saja | 12 mahasiswa di `admin-data.ts`; tanpa CRUD, tanpa riwayat studi |
| Dosen | ⚠️ nama saja | Dosen muncul sebagai string di kelas/jadwal; tidak ada profil atau penugasan |
| Fakultas & prodi | ❌ | Hanya nama prodi sebagai string; tidak ada struktur organisasi |
| Kurikulum & mata kuliah | ⚠️ katalog | 20 mata kuliah dengan SKS, kategori, prasyarat; belum ada kurikulum per angkatan |
| Prasyarat | ✅ simulasi | Dicek di `krs-planner.tsx` terhadap `completedCourseCodes` |
| Ekuivalensi | ❌ | Belum ada |
| Kelas kuliah | ⚠️ tampilan | 12 kelas di `admin-data.ts` (kapasitas, terisi, status) |
| Jadwal | ✅ tampilan | `/jadwal` mingguan, 7 sesi, tautan ke kelas |
| Presensi | ⚠️ rekap | Sama seperti LMS; belum ada jurnal perkuliahan |
| Penilaian | ⚠️ tampilan | Komponen nilai per kelas; belum ada input nilai dosen |
| KRS | ✅ simulasi | Tambah/hapus MK, batas SKS, prasyarat, bentrok, kuota, ajukan ke PA, terkunci |
| KHS | ✅ tampilan | 4 semester, IPS per semester, pilih semester |
| Transkrip | ✅ hitung | IPK dihitung dari `gradePoints`, predikat kelulusan |
| Sertifikat | ✅ tampilan | `/akademik/sertifikat`, 6 dokumen (kompetensi, pelatihan, prestasi, organisasi), status verifikasi |
| Kartu ujian | ❌ | Belum ada |

### 3.3 Modul lain di dokumen studi

| Modul | Status | Catatan |
| --- | --- | --- |
| PMB (penerimaan) | ❌ 0% | Tidak ada landing, form, upload, seleksi, atau daftar ulang |
| Keuangan mahasiswa | ⚠️ 55% | Tagihan, riwayat, 3 metode, mock payment; belum ada tarif, denda, beasiswa, VA nyata, rekonsiliasi |
| Kemahasiswaan | ⚠️ 15% | Sertifikat & prestasi tercatat di `/akademik/sertifikat`; belum ada aktivitas, cuti, SKPI resmi, surat |
| Tugas akhir & kelulusan | ❌ | Hanya muncul sebagai mata kuliah "Tugas Akhir I" |
| CBT | ❌ | Belum ada |
| Kepegawaian & dosen | ❌ | Belum ada |
| Integrasi PDDIKTI | ❌ | Belum ada |
| SPMI, career center, helpdesk, persuratan | ❌ | Belum ada |

### 3.4 Fitur inti CampusNest (di luar dokumen studi)

| Fitur | Status | Catatan |
| --- | --- | --- |
| Peta ruangan | ✅ | 3 lantai, 30 ruangan dalam denah bersudut ala direktori, konteks luar gedung (jalan akses, trotoar, penyeberangan, jalur pejalan kaki, parkiran mobil/motor), legenda fasilitas, SVG interaktif |
| Pencarian & filter | ✅ | Kode/nama ruangan, kapasitas minimum, per lantai |
| Status ruangan | ✅ | Kosong/pending/terisi/nonaktif, selalu dengan ikon + pola, bukan warna saja |
| Form booking | ❌ | Belum ada form pengajuan. Yang ada: kartu contoh penolakan bentrok (statis) |
| Booking saya | ⚠️ simulasi | Daftar + pembatalan state lokal; klaim "ditolak constraint `bookings_no_overlap`" belum benar-benar berlaku |
| Dashboard admin | ⚠️ 20% | `AdminSidebar`, `AdminStatus`, dan `admin-data.ts` sudah ada, tapi **belum ada route `/admin/*`** sehingga belum bisa diakses |

---

## 4. Peta ke roadmap 5 tahap dokumen studi

| Tahap | Item | Status |
| --- | --- | --- |
| **1 — Core** | Login & autentikasi | ❌ form demo, tanpa sesi |
| | RBAC | ❌ role tunggal hard-coded |
| | Dashboard per role | ⚠️ mahasiswa saja |
| | Fakultas & prodi | ❌ |
| | Manajemen dosen & mahasiswa | ⚠️ data baca saja |
| | Tahun akademik & semester | ⚠️ label hard-coded |
| | Mata kuliah & kurikulum | ⚠️ katalog tanpa kurikulum |
| | Kelas & jadwal | ✅ tampilan |
| **2 — Akademik** | KRS mahasiswa | ✅ simulasi client |
| | Validasi dosen PA | ❌ belum ada sisi dosen |
| | Presensi | ⚠️ rekap, bukan input |
| | Input nilai | ❌ |
| | KHS | ✅ |
| | IPS & IPK | ✅ dihitung |
| | Transkrip | ✅ |
| **3 — LMS** | Kelas pembelajaran | ✅ |
| | Sesi pertemuan | ⚠️ |
| | Materi | ⚠️ tampilan |
| | Tugas & upload file | ⚠️ status lokal, tanpa file |
| | Kuis | ❌ |
| | Diskusi | ⚠️ lokal |
| | Penilaian tugas | ⚠️ tampilan |
| | Rekap aktivitas | ✅ ringkas |
| **4 — PMB & Keuangan** | Landing PMB, form, upload, seleksi, pengumuman, daftar ulang | ❌ |
| | Tagihan | ✅ tampilan |
| | Pembayaran simulasi | ✅ |
| | Validasi akses KRS berdasarkan pembayaran | ⚠️ indikator "Ditahan/Terbuka" belum menegakkan aturan |
| **5 — Advanced** | Tugas akhir, CBT, PDDIKTI, SPMI, career center, notifikasi real-time, audit log, analitik | ❌ semua |

**Skor kasar terhadap roadmap:** tahap 1 ±30%, tahap 2 ±45%, tahap 3 ±50%, tahap 4 ±20%,
tahap 5 ±0%.

---

## 5. Aturan bisnis dokumen studi (§10) — mana yang sudah ditegakkan

| # | Aturan | Status |
| --- | --- | --- |
| 1 | KRS hanya pada periode yang dibuka | ⚠️ label "Periode dibuka", tanpa penegakan |
| 2 | Prasyarat dan batas SKS | ✅ di client (`krs-planner.tsx`) |
| 3 | Persetujuan dosen PA | ⚠️ berhenti di status "Menunggu validasi" |
| 4 | Cegah bentrok dosen, mahasiswa, ruang | ⚠️ hanya bentrok jadwal antar-MK mahasiswa; booking belum dicek |
| 5 | Presensi terikat kelas dan sesi | ⚠️ terikat kelas, belum sesi |
| 6 | Tugas/kuis punya tenggat dan status | ⚠️ tugas saja |
| 7 | Nilai akhir dari komponen & bobot | ✅ tampilan, tanpa input |
| 8 | IPS/IPK sesuai aturan kampus | ✅ dihitung dari data |
| 9 | Status pembayaran memengaruhi layanan | ⚠️ hanya indikator visual |
| 10 | Pembayaran idempoten / aman callback | ❌ tidak ada backend |
| 11 | Audit log untuk nilai, pembayaran, status | ❌ |
| 12 | Batas akses per role dan unit | ❌ |

---

## 6. Selisih dengan rekomendasi arsitektur (§8)

| Layer | Dokumen studi | Project ini | Konsekuensi |
| --- | --- | --- | --- |
| Frontend | Next.js App Router + TS | ✅ sama | — |
| UI | Tailwind + shadcn/ui | Tailwind v4 + komponen sendiri | Tidak masalah; konsisten dengan `brand.md` |
| Backend | Laravel API | ❌ tidak ada | Semua aturan bisnis ada di browser |
| Database | PostgreSQL | ❌ belum ada | Tidak ada sumber kebenaran data |
| Auth | Laravel Sanctum | ❌ | Tidak ada identitas pengguna |
| Storage | S3-compatible | ❌ | Tidak ada upload |
| Payment | Mock gateway | ✅ mock di browser | Aman untuk demo, belum ada transaksi |
| Deploy | Vercel + VPS + managed PG | ❌ | Repo belum punya remote |

**Rekomendasi:** jangan pindah ke Laravel untuk prototipe ini. Untuk kebutuhan demo dan
tenggat hackathon, satu aplikasi Next.js + Postgres (Supabase, sesuai rencana awal
`README.md`) sudah cukup dan tetap memenuhi semangat dokumen studi: satu sumber data
akademik, RBAC, dan pemisahan `Course` vs `CourseOffering`. Laravel baru masuk akal kalau
produk ini benar-benar dikembangkan menjadi UMS penuh dengan modul keuangan dan PDDIKTI.

---

## 7. Temuan yang perlu dibereskan

1. **Shell admin yatim.** `admin-sidebar.tsx`, `admin-status.tsx`, dan `admin-data.ts`
   sudah siap, tetapi tidak ada route `/admin`, `/admin/krs`, `/admin/mahasiswa`,
   `/admin/kelas`, atau `/admin/keuangan`. Semua tautannya 404.
2. **Klaim di landing page belum benar.** `page.tsx` menyebut "Form booking dengan kuota
   pending" dan "Constraint anti-bentrok (rencana Supabase)" sebagai sudah ada, padahal
   form booking belum dibangun dan constraint belum ada di database mana pun.
   `booking-demo-card.tsx` juga menyatakan penolakan dilakukan "di PostgreSQL, bukan
   validasi di browser".
3. **Data demo tidak konsisten antar file.** `IF4102` adalah "Jaringan Komputer Lanjut"
   di `student-data.ts`, tetapi "Pemrograman Berorientasi Objek" di `admin-data.ts`.
   Kode MK dan nama dosen juga berbeda antara KRS mahasiswa dan daftar kelas admin.
4. **Tidak ada satu pun test**, dan tidak ada pemeriksaan bahwa dua jalur data
   (mahasiswa vs admin) menunjuk ke mata kuliah yang sama.

---

## 8. Prioritas berikutnya (urutan yang disarankan)

1. **Satukan sumber data** — satu file/skema untuk mata kuliah, kelas, dan dosen, dipakai
   portal mahasiswa dan admin. Ini prasyarat semua langkah lain.
2. **Hidupkan `/admin`** — pakai komponen yang sudah ada: verifikasi KRS, daftar
   mahasiswa, kelas & jadwal, verifikasi pembayaran. Ini melengkapi Tahap 1–2 dan
   membuat alur "mahasiswa ajukan → admin/dosen PA validasi" bisa didemokan utuh.
3. **Form booking + penolakan bentrok** — satu form di `/peta`, validasi bentrok di satu
   tempat, lalu perbaiki klaim di landing page.
4. **Auth + database** — Supabase Auth domain `@itb.ac.id`, tabel inti
   (`users`, `courses`, `course_offerings`, `enrollments`, `bookings`), RLS dasar.
5. **PMB minimal** — landing + form + upload + pengumuman, hanya kalau waktu tersisa;
   ini modul terbesar yang belum disentuh sama sekali.

---

## 9. Status repo & pembaruan setelah push

Kondisi saat dokumen ini ditulis:

- Repo baru punya **1 commit** (`06a3178 Initial commit from Create Next App`).
- **Belum ada remote** (`git remote -v` kosong), jadi belum ada yang di-push.
- Seluruh pekerjaan prototipe masih **uncommitted**: `README.md`, `brand.md`,
  `package.json`, `pnpm-lock.yaml`, `src/app/globals.css`, `src/app/layout.tsx`,
  `src/app/page.tsx`, plus folder baru `src/app/(app)/`, `src/app/masuk/`,
  `src/components/`, `src/lib/`, dan `src/app/icon.svg`.

Checklist yang harus diisi **setelah** commit dan push benar-benar dilakukan:

- [ ] Tanggal push dan nama branch
- [ ] Hash commit yang di-push
- [ ] URL remote (GitHub/GitLab) dan apakah repo publik
- [ ] Status CI (kalau ada) dan hasil `pnpm build` di mesin/CI bersih
- [ ] Perubahan status modul yang ikut ter-push (perbarui tabel §3 dan §4)
- [ ] Deployment (Vercel) beserta URL preview, kalau sudah ada

Sampai item di atas terisi, anggap semua status di dokumen ini sebagai **kondisi lokal
pra-push**, bukan kondisi rilis.
