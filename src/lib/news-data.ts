export type NewsCategory =
  | "Akademik"
  | "Beasiswa"
  | "Kemahasiswaan"
  | "Fasilitas"
  | "Prestasi";

export type NewsArticle = {
  slug: string;
  title: string;
  excerpt: string;
  category: NewsCategory;
  source: string;
  author: string;
  date: string;
  dateLabel: string;
  readMinutes: number;
  featured?: boolean;
  pinned?: boolean;
  location?: string;
  relatedHref?: string;
  relatedLabel?: string;
  tags: string[];
  highlights: string[];
  paragraphs: string[];
};

export const newsCategories: NewsCategory[] = [
  "Akademik",
  "Beasiswa",
  "Kemahasiswaan",
  "Fasilitas",
  "Prestasi",
];

export const newsCategoryStyles: Record<NewsCategory, string> = {
  Akademik: "bg-brand-100 text-brand-600",
  Beasiswa: "bg-mint-100 text-brand-700",
  Kemahasiswaan: "bg-mist-100 text-brand-900",
  Fasilitas: "bg-sun-100 text-ink-900",
  Prestasi: "bg-peach-100 text-action-hover",
};

export const newsArticles: NewsArticle[] = [
  {
    slug: "jadwal-uas-ganjil-2026-2027-dan-pembagian-ruang",
    title: "Jadwal UAS Ganjil 2026/2027 Dirilis, Cek Ruang Ujian per Mata Kuliah",
    excerpt:
      "Ujian Akhir Semester berlangsung 14–23 Desember 2026. Mahasiswa diminta memastikan status presensi minimal 75% dan melunasi UKT sebelum cetak kartu ujian.",
    category: "Akademik",
    source: "Direktorat Akademik",
    author: "Tim Humas Akademik",
    date: "2026-11-26",
    dateLabel: "26 Nov 2026",
    readMinutes: 3,
    featured: true,
    pinned: true,
    location: "Labtek V · Lantai 1–3",
    relatedHref: "/jadwal",
    relatedLabel: "Lihat jadwal kuliah",
    tags: ["UAS", "Kartu Ujian", "Presensi", "Ganjil 2026/2027"],
    highlights: [
      "Periode UAS: Senin, 14 Desember – Rabu, 23 Desember 2026.",
      "Syarat cetak kartu ujian: kehadiran minimal 75% dan status tagihan UKT lunas.",
      "Ruang ujian dibuka 15 menit sebelum sesi dimulai; bawa KTM fisik atau digital.",
    ],
    paragraphs: [
      "Direktorat Akademik resmi merilis jadwal Ujian Akhir Semester (UAS) Ganjil 2026/2027 untuk seluruh program studi sarjana. Pembagian ruang ujian telah disinkronkan dengan kapasitas ruangan di Labtek V agar tidak terjadi bentrok sesi antar kelas paralel.",
      "Mahasiswa dapat mengecek ruang dan jam ujian masing-masing mata kuliah melalui halaman Jadwal atau Peta Ruangan. Untuk mata kuliah praktikum dan proyek akhir, penilaian dilaksanakan sesuai jadwal presentasi dosen pengampu.",
      "Apabila terdapat bentrok jadwal ujian pada dua mata kuliah berbeda di sesi yang sama, mahasiswa wajib melapor ke tata usaha program studi paling lambat 4 Desember 2026 pukul 16.00 WIB dengan melampirkan bukti KRS aktif.",
      "Kartu peserta ujian akan terbuka otomatis pada portal setelah validasi presensi pekan ke-14 selesai dan tidak ada tunggakan administrasi keuangan yang melewati jatuh tempo.",
    ],
  },
  {
    slug: "pemeliharaan-listrik-labtek-v-lantai-2",
    title: "Pemeliharaan Panel Listrik Labtek V Lantai 2, Jumat 27 November Pukul 13.00–15.00",
    excerpt:
      "Ruang 2.01 hingga 2.06 dinonaktifkan sementara selama pemeliharaan rutin. Kelas dan rapat dialihkan ke lantai 3 yang masih kosong.",
    category: "Fasilitas",
    source: "Pengelola Gedung Labtek V",
    author: "Unit Sarana & Prasarana",
    date: "2026-11-25",
    dateLabel: "25 Nov 2026",
    readMinutes: 2,
    pinned: true,
    location: "Labtek V · Lantai 2",
    relatedHref: "/peta",
    relatedLabel: "Cek ruangan kosong di Peta",
    tags: ["Labtek V", "Pemeliharaan", "Ruangan"],
    highlights: [
      "Waktu pemeliharaan: Jumat, 27 November 2026 pukul 13.00–15.00 WIB.",
      "Ruang terdampak: Ruang 2.01, 2.02, 2.03, Lab Jaringan 2.04, dan Ruang Rapat 2.05.",
      "Pengajuan booking di slot tersebut otomatis dialihkan ke lantai 1 atau lantai 3.",
    ],
    paragraphs: [
      "Unit Sarana & Prasarana akan melaksanakan pengecekan rutin panel distribusi listrik dan kalibrasi pendingin ruangan di sayap timur dan barat Labtek V lantai 2 pada Jumat siang.",
      "Selama dua jam pekerjaan berlangsung, pasokan listrik stopkontak dan proyektor di lantai 2 dipadamkan sementara. Akses koridor dan tangga darurat tetap dibuka normal untuk mobilitas menuju lantai 3.",
      "Mahasiswa atau organisasi yang berencana mengadakan diskusi kelompok pada jam tersebut dapat memeriksa ketersediaan ruang alternatif seperti Ruang 3.01 atau Ruang 3.05 langsung melalui Peta Ruangan CampusNest.",
    ],
  },
  {
    slug: "pembukaan-beasiswa-riset-dan-pertukaran-2027",
    title: "Pendaftaran Beasiswa Riset Mahasiswa & Pertukaran Pelajar Semester Genap 2027 Dibuka",
    excerpt:
      "Tersedia dukungan dana riset hingga Rp 10 juta per tim dan kuota 25 mahasiswa untuk program pertukaran satu semester bersama kampus mitra Asia.",
    category: "Beasiswa",
    source: "Biro Kemahasiswaan & Beasiswa",
    author: "Divisi Beasiswa Kampus",
    date: "2026-11-24",
    dateLabel: "24 Nov 2026",
    readMinutes: 4,
    location: "Portal Kemahasiswaan",
    relatedHref: "/akademik/transkrip",
    relatedLabel: "Cek IPK & Transkrip",
    tags: ["Beasiswa", "Riset", "Pertukaran Pelajar", "2027"],
    highlights: [
      "Batas unggah berkas: Minggu, 20 Desember 2026 pukul 23.59 WIB.",
      "Syarat utama: mahasiswa aktif minimal semester 4 dengan IPK ≥ 3,25.",
      "Dokumen wajib: transkrip sementara, proposal ringkas 3 halaman, dan rekomendasi dosen PA.",
    ],
    paragraphs: [
      "Biro Kemahasiswaan kembali membuka dua skema pendanaan strategis untuk semester genap 2026/2027: Hibah Riset Inovasi Mahasiswa dan Beasiswa Pertukaran Pelajar Internasional.",
      "Pada skema Hibah Riset, tim beranggotakan 2–4 mahasiswa lintas prodi dapat mengajukan proposal di bidang kecerdasan buatan terapan, keberlanjutan energi, sistem kota cerdas, maupun inovasi pendidikan digital.",
      "Sementara itu, program Pertukaran Pelajar mencakup pembebasan biaya kuliah di universitas mitra di Jepang, Korea Selatan, dan Singapura, ditambah tunjangan biaya hidup bulanan selama satu semester.",
      "Mahasiswa disarankan menyiapkan transkrip nilai terbaru dan portofolio sertifikat terverifikasi sejak dini. Sesi sosialisasi dan klinik proposal akan digelar pada Rabu, 2 Desember 2026 di Auditorium Lantai 1.",
    ],
  },
  {
    slug: "tim-informatika-raih-juara-2-programming-contest-2026",
    title: "Tim Informatika Raih Peringkat 2 Programming Contest 2026, Sertifikat Otomatis Masuk SKPI",
    excerpt:
      "Menyelesaikan 7 dari 9 soal algoritma dalam 5 jam, tim mahasiswa angkatan 2023 membawa pulang medali perak dan rekognisi poin prestasi.",
    category: "Prestasi",
    source: "Program Studi Informatika",
    author: "Redaksi Kemahasiswaan",
    date: "2026-11-22",
    dateLabel: "22 Nov 2026",
    readMinutes: 3,
    relatedHref: "/akademik/sertifikat",
    relatedLabel: "Lihat halaman Sertifikat",
    tags: ["Prestasi", "Competitive Programming", "SKPI"],
    highlights: [
      "Tim berhasil memecahkan 7 soal graf, dynamic programming, dan geometri komputasi.",
      "Prestasi tingkat nasional terverifikasi prodi langsung masuk ke draf SKPI lulusan.",
      "Pendaftaran latihan rutin klub algoritma untuk semester depan dibuka mulai Januari 2027.",
    ],
    paragraphs: [
      "Delegasi mahasiswa Informatika kembali menorehkan prestasi membanggakan dengan meraih peringkat kedua pada ajang Programming Contest 2026 yang diikuti 112 tim perguruan tinggi dari seluruh Indonesia.",
      "Persiapan dilakukan secara konsisten selama empat bulan melalui sesi simulasi mingguan di Laboratorium Rekayasa Perangkat Lunak bersama dosen pembimbing dan alumni finalis ICPC.",
      "Program studi mengingatkan bahwa seluruh mahasiswa yang meraih prestasi lomba, sertifikasi kompetensi, maupun peran kepengurusan organisasi dapat mengunggah bukti sertifikat melalui portal Akademik agar diverifikasi untuk Surat Keterangan Pendamping Ijazah (SKPI).",
    ],
  },
  {
    slug: "batas-pembayaran-ukt-dan-validasi-krs-tahap-akhir",
    title: "Pengingat: Batas Pembayaran UKT & Validasi Draf KRS Jatuh Tempo 10 Desember",
    excerpt:
      "Pastikan tagihan semester aktif telah dilunasi dan draf KRS mendapat persetujuan dosen wali sebelum sistem mengunci pengisian.",
    category: "Akademik",
    source: "Biro Keuangan & Akademik",
    author: "Layanan Administrasi Mahasiswa",
    date: "2026-11-21",
    dateLabel: "21 Nov 2026",
    readMinutes: 2,
    relatedHref: "/keuangan",
    relatedLabel: "Cek status Keuangan",
    tags: ["UKT", "KRS", "Keuangan", "Dosen PA"],
    highlights: [
      "Jatuh tempo pembayaran UKT: Kamis, 10 Desember 2026.",
      "Mahasiswa penerima keringanan atau cicilan wajib mengunggah surat persetujuan di portal Keuangan.",
      "Draf KRS yang belum disetujui dosen PA setelah batas waktu tidak dihitung sebagai peserta ujian.",
    ],
    paragraphs: [
      "Menjelang akhir perkuliahan semester ganjil, Biro Keuangan dan Direktorat Akademik mengingatkan mahasiswa untuk memeriksa status tagihan UKT serta finalisasi Rencana Studi (KRS).",
      "Pembayaran dapat dilakukan melalui Virtual Account bank mitra maupun QRIS resmi kampus. Status lunas diperbarui otomatis maksimal 15 menit setelah transaksi berhasil.",
      "Bagi mahasiswa yang memerlukan penyesuaian jadwal cicilan, layanan konsultasi keuangan dibuka setiap Senin–Jumat pukul 09.00–15.00 WIB dengan membawa bukti pengajuan resmi.",
    ],
  },
  {
    slug: "rekrutmen-asisten-laboratorium-semester-genap-2027",
    title: "Open Recruitment Asisten Laboratorium Semester Genap 2026/2027",
    excerpt:
      "Laboratorium Basis Data, Jaringan, dan AI membuka 36 posisi asisten praktikum bagi mahasiswa angkatan 2023 dan 2024.",
    category: "Kemahasiswaan",
    source: "Laboratorium Informatika",
    author: "Koordinator Praktikum",
    date: "2026-11-19",
    dateLabel: "19 Nov 2026",
    readMinutes: 3,
    location: "Labtek V · Lantai 2 & 3",
    relatedHref: "/kelas",
    relatedLabel: "Lihat Kelas Saya",
    tags: ["Asisten Lab", "Praktikum", "Rekrutmen"],
    highlights: [
      "Pendaftaran dibuka 19 November – 8 Desember 2026.",
      "Syarat: lulus mata kuliah terkait minimal nilai AB dan aktif pada semester genap.",
      "Benefit: honorarium bulanan, sertifikat asisten terverifikasi SKPI, dan akses riset lab.",
    ],
    paragraphs: [
      "Tiga laboratorium utama di lingkungan Informatika membuka seleksi asisten praktikum untuk mendampingi mahasiswa tingkat satu dan dua pada semester genap mendatang.",
      "Tahapan seleksi meliputi verifikasi nilai mata kuliah prasyarat, uji keterampilan teknis selama 90 menit, serta sesi micro-teaching singkat untuk menilai kejelasan penyampaian materi.",
      "Mahasiswa yang berminat dapat menyiapkan CV satu halaman serta tautan repositori proyek atau portofolio praktikum sebelumnya sebelum mengisi formulir pendaftaran daring.",
    ],
  },
  {
    slug: "jam-layanan-perpustakaan-dan-ruang-diskusi-menjelang-uas",
    title: "Jam Operasional Perpustakaan & Ruang Diskusi Diperpanjang Hingga Pukul 21.00 WIB",
    excerpt:
      "Mulai 1 Desember 2026, ruang baca tenang dan 6 ruang diskusi kolaboratif dapat dipesan untuk sesi belajar malam persiapan UAS.",
    category: "Fasilitas",
    source: "UPT Perpustakaan & Layanan Kampus",
    author: "Tim Layanan Mahasiswa",
    date: "2026-11-17",
    dateLabel: "17 Nov 2026",
    readMinutes: 2,
    location: "Gedung Perpustakaan & Labtek V",
    relatedHref: "/booking-saya",
    relatedLabel: "Kelola Booking Saya",
    tags: ["Perpustakaan", "Ruang Diskusi", "UAS"],
    highlights: [
      "Berlaku 1–23 Desember 2026: Senin–Sabtu pukul 07.30–21.00 WIB.",
      "Kuota peminjaman ruang diskusi maksimal 2 jam per sesi, 3 pengajuan aktif per mahasiswa.",
      "Tersedia tambahan titik pengisian daya dan akses Wi-Fi berkecepatan tinggi di seluruh lantai.",
    ],
    paragraphs: [
      "Untuk mendukung persiapan Ujian Akhir Semester, UPT Perpustakaan bersama pengelola ruang kampus memperpanjang jam operasional ruang belajar dan ruang diskusi kelompok hingga pukul 21.00 WIB.",
      "Mahasiswa dapat memanfaatkan sistem booking ruangan CampusNest agar tidak perlu berkeliling mencari ruang kosong. Pastikan membatalkan pemesanan apabila batal digunakan supaya slot segera terbuka bagi mahasiswa lain.",
      "Petugas keamanan kampus akan melakukan patroli rutin setiap jam mulai pukul 18.00 WIB guna memastikan kenyamanan dan keselamatan mahasiswa selama belajar malam.",
    ],
  },
];

export function articleBySlug(slug: string) {
  return newsArticles.find((article) => article.slug === slug);
}

export function relatedArticles(current: NewsArticle, limit = 3) {
  const sameCategory = newsArticles.filter(
    (item) => item.slug !== current.slug && item.category === current.category,
  );
  const others = newsArticles.filter(
    (item) => item.slug !== current.slug && item.category !== current.category,
  );
  return [...sameCategory, ...others].slice(0, limit);
}
