export type GradeLetter = "A" | "A-" | "B+" | "B" | "B-" | "C+" | "C" | "D" | "E";

export const gradePoints: Record<GradeLetter, number> = {
  A: 4,
  "A-": 3.7,
  "B+": 3.3,
  B: 3,
  "B-": 2.7,
  "C+": 2.3,
  C: 2,
  D: 1,
  E: 0,
};

export type CourseGrade = {
  code: string;
  name: string;
  sks: number;
  grade: GradeLetter;
};

export type SemesterRecord = {
  id: string;
  label: string;
  term: "Ganjil" | "Genap";
  sks: number;
  ips: number;
  courses: CourseGrade[];
};

export const student = {
  name: "Raya Putri",
  firstName: "Raya",
  nim: "2411523012",
  email: "raya.putri@itb.ac.id",
  phone: "+62 812-3456-7890",
  address: "Jl. Ganesha No. 10, Bandung",
  program: "Informatika",
  faculty: "Sekolah Teknik Elektro dan Informatika",
  semester: 5,
  cohort: 2024,
  status: "Aktif" as const,
  gpa: 3.64,
  totalSks: 77,
  currentSks: 18,
  maxSks: 24,
  advisor: "Dr. Aditya Pratama",
  advisorEmail: "aditya.pratama@itb.ac.id",
  scholarship: "Beasiswa Prestasi Akademik",
  period: "Ganjil 2026/2027",
  periodEnd: "5 Desember 2026",
};

export const semesterRecords: SemesterRecord[] = [
  {
    id: "2024-ganjil",
    label: "Semester 1",
    term: "Ganjil",
    sks: 20,
    ips: 3.56,
    courses: [
      { code: "MA1101", name: "Kalkulus I", sks: 3, grade: "A" },
      { code: "FI1102", name: "Fisika Dasar", sks: 3, grade: "B" },
      { code: "IF1101", name: "Pengantar Teknologi Informasi", sks: 2, grade: "A" },
      { code: "IF1102", name: "Algoritma dan Pemrograman", sks: 4, grade: "A" },
      { code: "KU1101", name: "Bahasa Inggris", sks: 2, grade: "B" },
      { code: "KU1102", name: "Pancasila", sks: 2, grade: "A" },
      { code: "IF1103", name: "Matematika Diskrit", sks: 3, grade: "B-" },
      { code: "IF1104", name: "Praktikum Algoritma", sks: 1, grade: "A" },
    ],
  },
  {
    id: "2024-genap",
    label: "Semester 2",
    term: "Genap",
    sks: 19,
    ips: 3.64,
    courses: [
      { code: "IF2101", name: "Struktur Data", sks: 4, grade: "A" },
      { code: "IF2102", name: "Basis Data", sks: 3, grade: "A-" },
      { code: "IF2103", name: "Sistem Operasi", sks: 3, grade: "B+" },
      { code: "IF2104", name: "Pemrograman Web", sks: 3, grade: "A-" },
      { code: "IF2204", name: "Statistika", sks: 3, grade: "B" },
      { code: "KU2101", name: "Kewarganegaraan", sks: 2, grade: "A" },
      { code: "IF2105", name: "Praktikum Basis Data", sks: 1, grade: "A" },
    ],
  },
  {
    id: "2025-ganjil",
    label: "Semester 3",
    term: "Ganjil",
    sks: 20,
    ips: 3.71,
    courses: [
      { code: "IF3101", name: "Pemrograman Lanjut", sks: 4, grade: "A" },
      { code: "IF3102", name: "Jaringan Komputer", sks: 3, grade: "A-" },
      { code: "IF3103", name: "Rekayasa Perangkat Lunak", sks: 3, grade: "A" },
      { code: "IF3104", name: "Interaksi Manusia Komputer", sks: 3, grade: "A" },
      { code: "IF3105", name: "Kecerdasan Buatan", sks: 3, grade: "A-" },
      { code: "KU3101", name: "Etika Profesi", sks: 2, grade: "A" },
      { code: "IF3106", name: "Praktikum Jaringan", sks: 1, grade: "A" },
    ],
  },
  {
    id: "2025-genap",
    label: "Semester 4",
    term: "Genap",
    sks: 18,
    ips: 3.67,
    courses: [
      { code: "IF4100", name: "Kompilasi", sks: 3, grade: "A-" },
      { code: "IF4201", name: "Sistem Informasi", sks: 3, grade: "B+" },
      { code: "IF4202", name: "Pemrograman Mobile", sks: 3, grade: "A" },
      { code: "IF4203", name: "Keamanan Informasi", sks: 3, grade: "B+" },
      { code: "IF4204", name: "Manajemen Proyek TI", sks: 3, grade: "A-" },
      { code: "IF4205", name: "Praktikum Mobile", sks: 1, grade: "A" },
      { code: "KU4101", name: "Technopreneurship", sks: 2, grade: "A" },
    ],
  },
];

export const completedCourseCodes = new Set(
  semesterRecords.flatMap((record) => record.courses.map((course) => course.code)),
);

export type CourseCategory = "Wajib" | "Pilihan" | "MKU";
export type Day = "Senin" | "Selasa" | "Rabu" | "Kamis" | "Jumat";

export type Course = {
  code: string;
  slug: string;
  name: string;
  sks: number;
  category: CourseCategory;
  lecturer: string;
  day: Day;
  start: string;
  end: string;
  room: string;
  quota: number;
  enrolled: number;
  prerequisites: string[];
  description: string;
  progress: number;
  attended: number;
  totalSessions: number;
  selected: boolean;
};

const selectedCourses: Course[] = [
  {
    code: "IF4101",
    slug: "if4101",
    name: "Basis Data Lanjut",
    sks: 3,
    category: "Wajib",
    lecturer: "Dr. Aditya Pratama",
    day: "Senin",
    start: "08.00",
    end: "10.00",
    room: "Lab Basis Data 2.03",
    quota: 40,
    enrolled: 36,
    prerequisites: ["IF2102"],
    description:
      "Perancangan basis data relasional lanjut, optimasi query, transaksi, dan pemodelan data untuk sistem berskala besar.",
    progress: 62,
    attended: 11,
    totalSessions: 12,
    selected: true,
  },
  {
    code: "IF4102",
    slug: "if4102",
    name: "Jaringan Komputer Lanjut",
    sks: 3,
    category: "Wajib",
    lecturer: "Ir. Sari Wulandari",
    day: "Senin",
    start: "13.00",
    end: "15.00",
    room: "Lab Jaringan 3.03",
    quota: 40,
    enrolled: 34,
    prerequisites: ["IF3102"],
    description:
      "Routing dinamis, keamanan jaringan, analisis paket, dan perancangan jaringan kampus yang andal.",
    progress: 58,
    attended: 10,
    totalSessions: 12,
    selected: true,
  },
  {
    code: "IF4103",
    slug: "if4103",
    name: "Rekayasa Perangkat Lunak Lanjut",
    sks: 3,
    category: "Wajib",
    lecturer: "Dr. Bima Nugraha",
    day: "Selasa",
    start: "10.00",
    end: "12.00",
    room: "Ruang Kuliah 3.02",
    quota: 40,
    enrolled: 38,
    prerequisites: ["IF3103"],
    description:
      "Arsitektur perangkat lunak, dokumentasi kebutuhan, pengujian otomatis, dan praktik DevOps dalam tim.",
    progress: 64,
    attended: 12,
    totalSessions: 12,
    selected: true,
  },
  {
    code: "IF4104",
    slug: "if4104",
    name: "Data Mining",
    sks: 3,
    category: "Wajib",
    lecturer: "Rina Kartika, M.Kom.",
    day: "Rabu",
    start: "08.00",
    end: "10.00",
    room: "Lab Basis Data 2.03",
    quota: 36,
    enrolled: 30,
    prerequisites: ["IF2102", "IF2204"],
    description:
      "Praproses data, klasifikasi, clustering, dan evaluasi model untuk menemukan pola pada data kampus.",
    progress: 55,
    attended: 10,
    totalSessions: 12,
    selected: true,
  },
  {
    code: "IF4105",
    slug: "if4105",
    name: "Kecerdasan Buatan Lanjut",
    sks: 3,
    category: "Wajib",
    lecturer: "Dr. Fajar Ramadhan",
    day: "Kamis",
    start: "10.00",
    end: "12.00",
    room: "Ruang Kuliah 3.01",
    quota: 40,
    enrolled: 39,
    prerequisites: ["IF3105"],
    description:
      "Pencarian heuristik, representasi pengetahuan, pembelajaran mesin dasar, dan studi kasus agen cerdas.",
    progress: 60,
    attended: 11,
    totalSessions: 12,
    selected: true,
  },
  {
    code: "KU4102",
    slug: "ku4102",
    name: "Hak Kekayaan Intelektual",
    sks: 2,
    category: "MKU",
    lecturer: "Hendra Saputra, M.T.",
    day: "Jumat",
    start: "09.00",
    end: "10.40",
    room: "Ruang Kuliah 1.02",
    quota: 60,
    enrolled: 46,
    prerequisites: [],
    description:
      "Dasar hukum HAKI, lisensi perangkat lunak, dan etika publikasi karya akademik.",
    progress: 48,
    attended: 9,
    totalSessions: 12,
    selected: true,
  },
  {
    code: "IF4106",
    slug: "if4106",
    name: "Praktikum Data Mining",
    sks: 1,
    category: "Wajib",
    lecturer: "Asisten Lab",
    day: "Rabu",
    start: "13.00",
    end: "15.00",
    room: "Lab Basis Data 2.03",
    quota: 32,
    enrolled: 28,
    prerequisites: [],
    description:
      "Praktik penggunaan pustaka analitik, penyiapan dataset, dan pelaporan hasil eksperimen.",
    progress: 70,
    attended: 11,
    totalSessions: 12,
    selected: true,
  },
];

const electiveCourses: Course[] = [
  {
    code: "IF4107",
    slug: "if4107",
    name: "Cloud Computing",
    sks: 3,
    category: "Pilihan",
    lecturer: "Ir. Sari Wulandari",
    day: "Kamis",
    start: "13.00",
    end: "15.00",
    room: "Lab Jaringan 3.03",
    quota: 35,
    enrolled: 28,
    prerequisites: ["IF3102"],
    description:
      "Model layanan cloud, container, orkestrasi, dan deployment aplikasi kampus.",
    progress: 0,
    attended: 0,
    totalSessions: 12,
    selected: false,
  },
  {
    code: "IF4108",
    slug: "if4108",
    name: "Analitik Data",
    sks: 3,
    category: "Pilihan",
    lecturer: "Dr. Fajar Ramadhan",
    day: "Selasa",
    start: "13.00",
    end: "15.00",
    room: "Lab Basis Data 2.03",
    quota: 30,
    enrolled: 25,
    prerequisites: ["IF2102", "IF2204"],
    description:
      "Pipeline analitik, dashboard metrik, dan pengambilan keputusan berbasis data.",
    progress: 0,
    attended: 0,
    totalSessions: 12,
    selected: false,
  },
  {
    code: "IF4109",
    slug: "if4109",
    name: "Desain UI/UX",
    sks: 2,
    category: "Pilihan",
    lecturer: "Rina Kartika, M.Kom.",
    day: "Jumat",
    start: "13.00",
    end: "14.40",
    room: "Ruang Diskusi 3.05",
    quota: 25,
    enrolled: 20,
    prerequisites: [],
    description:
      "Riset pengguna, wireframe, prototipe interaktif, dan evaluasi usability.",
    progress: 0,
    attended: 0,
    totalSessions: 12,
    selected: false,
  },
  {
    code: "KU4103",
    slug: "ku4103",
    name: "Kewirausahaan",
    sks: 2,
    category: "MKU",
    lecturer: "Hendra Saputra, M.T.",
    day: "Jumat",
    start: "10.40",
    end: "12.20",
    room: "Ruang Kuliah 1.02",
    quota: 60,
    enrolled: 45,
    prerequisites: [],
    description:
      "Validasi ide, model bisnis, dan penyusunan rencana usaha teknologi.",
    progress: 0,
    attended: 0,
    totalSessions: 12,
    selected: false,
  },
  {
    code: "IF4110",
    slug: "if4110",
    name: "Keamanan Aplikasi",
    sks: 3,
    category: "Pilihan",
    lecturer: "Dr. Aditya Pratama",
    day: "Kamis",
    start: "08.00",
    end: "10.00",
    room: "Lab Jaringan 3.03",
    quota: 30,
    enrolled: 22,
    prerequisites: ["IF4203"],
    description:
      "OWASP Top 10, pengujian penetrasi dasar, dan hardening aplikasi web.",
    progress: 0,
    attended: 0,
    totalSessions: 12,
    selected: false,
  },
  {
    code: "IF4111",
    slug: "if4111",
    name: "Pemrograman Game",
    sks: 3,
    category: "Pilihan",
    lecturer: "Dr. Bima Nugraha",
    day: "Selasa",
    start: "08.00",
    end: "10.00",
    room: "Lab Basis Data 2.03",
    quota: 35,
    enrolled: 30,
    prerequisites: ["IF2101"],
    description:
      "Game loop, fisika sederhana, manajemen aset, dan publikasi prototipe game.",
    progress: 0,
    attended: 0,
    totalSessions: 12,
    selected: false,
  },
  {
    code: "IF4112",
    slug: "if4112",
    name: "Sistem Terdistribusi",
    sks: 3,
    category: "Pilihan",
    lecturer: "Dr. Aditya Pratama",
    day: "Selasa",
    start: "10.00",
    end: "12.00",
    room: "Ruang Kuliah 2.01",
    quota: 30,
    enrolled: 24,
    prerequisites: ["IF2103"],
    description:
      "Konsistensi, replikasi, messaging, dan toleransi kegagalan pada sistem terdistribusi.",
    progress: 0,
    attended: 0,
    totalSessions: 12,
    selected: false,
  },
  {
    code: "IF4113",
    slug: "if4113",
    name: "Pembelajaran Mesin",
    sks: 3,
    category: "Pilihan",
    lecturer: "Dr. Fajar Ramadhan",
    day: "Selasa",
    start: "13.00",
    end: "15.00",
    room: "Lab Basis Data 2.03",
    quota: 30,
    enrolled: 18,
    prerequisites: ["IF4105"],
    description:
      "Regresi, klasifikasi, validasi model, dan penerapan pembelajaran mesin pada data nyata.",
    progress: 0,
    attended: 0,
    totalSessions: 12,
    selected: false,
  },
  {
    code: "IF4114",
    slug: "if4114",
    name: "Visi Komputer",
    sks: 3,
    category: "Pilihan",
    lecturer: "Dr. Fajar Ramadhan",
    day: "Jumat",
    start: "13.00",
    end: "15.00",
    room: "Lab Jaringan 3.03",
    quota: 30,
    enrolled: 30,
    prerequisites: ["IF3105"],
    description:
      "Pengolahan citra, deteksi objek, dan evaluasi model visi komputer.",
    progress: 0,
    attended: 0,
    totalSessions: 12,
    selected: false,
  },
];

export const krsCourses = [...selectedCourses, ...electiveCourses];
export const currentCourses = selectedCourses;

export function courseBySlug(slug: string) {
  return krsCourses.find((course) => course.slug === slug);
}

export type AssignmentStatus = "pending" | "submitted" | "graded" | "overdue";

export type Assignment = {
  id: string;
  courseCode: string;
  title: string;
  due: string;
  dueLabel: string;
  status: AssignmentStatus;
  type: "Individu" | "Kelompok";
  score?: number;
};

export const assignments: Assignment[] = [
  {
    id: "a-01",
    courseCode: "IF4101",
    title: "Normalisasi skema perpustakaan",
    due: "2026-11-29T23:59:00+07:00",
    dueLabel: "Min, 29 Nov · 23.59",
    status: "submitted",
    type: "Individu",
  },
  {
    id: "a-02",
    courseCode: "IF4104",
    title: "Visualisasi cluster data mahasiswa",
    due: "2026-11-30T23:59:00+07:00",
    dueLabel: "Sen, 30 Nov · 23.59",
    status: "submitted",
    type: "Individu",
  },
  {
    id: "a-03",
    courseCode: "IF4102",
    title: "Analisis paket dengan Wireshark",
    due: "2026-12-01T23:59:00+07:00",
    dueLabel: "Sel, 1 Des · 23.59",
    status: "pending",
    type: "Kelompok",
  },
  {
    id: "a-04",
    courseCode: "IF4103",
    title: "Dokumen SRS aplikasi kampus",
    due: "2026-12-03T23:59:00+07:00",
    dueLabel: "Kam, 3 Des · 23.59",
    status: "pending",
    type: "Kelompok",
  },
  {
    id: "a-05",
    courseCode: "KU4102",
    title: "Studi kasus pelanggaran HAKI",
    due: "2026-12-05T23:59:00+07:00",
    dueLabel: "Sab, 5 Des · 23.59",
    status: "pending",
    type: "Individu",
  },
  {
    id: "a-06",
    courseCode: "IF4105",
    title: "Laporan pencarian A*",
    due: "2026-11-28T23:59:00+07:00",
    dueLabel: "Sab, 28 Nov · 23.59",
    status: "graded",
    type: "Individu",
    score: 88,
  },
  {
    id: "a-07",
    courseCode: "IF4106",
    title: "Jurnal praktikum modul 4",
    due: "2026-11-27T23:59:00+07:00",
    dueLabel: "Jum, 27 Nov · 23.59",
    status: "graded",
    type: "Individu",
    score: 92,
  },
  {
    id: "a-08",
    courseCode: "IF4101",
    title: "Kuis normalisasi dan indexing",
    due: "2026-12-06T23:59:00+07:00",
    dueLabel: "Min, 6 Des · 23.59",
    status: "pending",
    type: "Individu",
  },
];

export const pendingAssignments = assignments.filter(
  (assignment) => assignment.status === "pending",
);

export const assignmentStatusLabels: Record<AssignmentStatus, string> = {
  pending: "Belum dikumpulkan",
  submitted: "Sudah dikumpulkan",
  graded: "Sudah dinilai",
  overdue: "Terlambat",
};

export type InvoiceStatus = "unpaid" | "paid" | "overdue";

export type Invoice = {
  id: string;
  title: string;
  period: string;
  amount: number;
  dueLabel: string;
  status: InvoiceStatus;
  paidLabel?: string;
};

export const invoices: Invoice[] = [
  {
    id: "INV-2026-0912",
    title: "UKT Semester Ganjil 2026/2027",
    period: "Ganjil 2026/2027",
    amount: 4500000,
    dueLabel: "10 Desember 2026",
    status: "unpaid",
  },
  {
    id: "INV-2026-0913",
    title: "Biaya praktikum semester ini",
    period: "Ganjil 2026/2027",
    amount: 350000,
    dueLabel: "5 Desember 2026",
    status: "unpaid",
  },
  {
    id: "INV-2026-0411",
    title: "UKT Semester Genap 2025/2026",
    period: "Genap 2025/2026",
    amount: 4500000,
    dueLabel: "10 Februari 2026",
    status: "paid",
    paidLabel: "8 Februari 2026",
  },
  {
    id: "INV-2026-0412",
    title: "Sertifikasi laboratorium",
    period: "Genap 2025/2026",
    amount: 150000,
    dueLabel: "20 Maret 2026",
    status: "paid",
    paidLabel: "18 Maret 2026",
  },
];

export const paymentMethods = [
  {
    id: "va-bni",
    label: "Virtual Account BNI",
    detail: "8808 1234 5678 9012",
  },
  {
    id: "qris",
    label: "QRIS",
    detail: "Pindai dengan aplikasi bank atau e-wallet",
  },
  {
    id: "transfer",
    label: "Transfer manual",
    detail: "Konfirmasi ke bagian keuangan setelah transfer",
  },
];

export const announcements = [
  {
    id: "n-01",
    title: "Batas pengisian KRS 5 Desember 2026",
    source: "BAAK",
    date: "26 Nov 2026",
    body: "KRS yang belum diajukan sampai batas waktu akan dianggap tidak mengambil mata kuliah semester ini.",
  },
  {
    id: "n-02",
    title: "Perubahan ruang Data Mining",
    source: "Rina Kartika, M.Kom.",
    date: "25 Nov 2026",
    body: "Mulai pekan depan, kelas Data Mining pindah ke Lab Basis Data 2.03 selama renovasi ruang 3.01.",
  },
  {
    id: "n-03",
    title: "Sesi konsultasi dosen PA dibuka",
    source: "Dr. Aditya Pratama",
    date: "24 Nov 2026",
    body: "Konsultasi KRS tersedia Senin–Rabu pukul 14.00–16.00 di Ruang 2.04. Bawa draf KRS dan transkrip.",
  },
];

export type CertificateKind =
  | "Kompetensi"
  | "Pelatihan"
  | "Prestasi"
  | "Organisasi";

export type CertificateStatus = "verified" | "pending";

export type Certificate = {
  id: string;
  title: string;
  kind: CertificateKind;
  issuer: string;
  date: string;
  dateLabel: string;
  credentialId: string;
  status: CertificateStatus;
  summary: string;
};

export const certificateKinds: CertificateKind[] = [
  "Kompetensi",
  "Pelatihan",
  "Prestasi",
  "Organisasi",
];

/** Diurutkan dari yang terbaru. */
export const certificates: Certificate[] = [
  {
    id: "cert-06",
    title: "Junior Web Developer",
    kind: "Kompetensi",
    issuer: "BNSP",
    date: "2026-11-12",
    dateLabel: "12 Nov 2026",
    credentialId: "BNSP-JWD-2026-0412",
    status: "verified",
    summary:
      "Uji kompetensi pemrograman web: HTML, CSS, JavaScript, dan aksesibilitas dasar.",
  },
  {
    id: "cert-05",
    title: "Peringkat 2 Competitive Programming",
    kind: "Prestasi",
    issuer: "ITB Programming Contest 2026",
    date: "2026-10-18",
    dateLabel: "18 Okt 2026",
    credentialId: "ITBPC-2026-014",
    status: "verified",
    summary:
      "Tim tiga orang, kategori mahasiswa. Menyelesaikan 7 dari 9 soal dalam 5 jam.",
  },
  {
    id: "cert-04",
    title: "Cloud Fundamentals",
    kind: "Pelatihan",
    issuer: "AWS Academy",
    date: "2026-08-30",
    dateLabel: "30 Agu 2026",
    credentialId: "AWS-CF-2026-7781",
    status: "verified",
    summary:
      "40 jam pelatihan daring: model layanan cloud, keamanan dasar, dan biaya.",
  },
  {
    id: "cert-03",
    title: "Anggota Aktif Himpunan Informatika",
    kind: "Organisasi",
    issuer: "HMIF ITB",
    date: "2026-06-20",
    dateLabel: "20 Jun 2026",
    credentialId: "HMIF-2026-0311",
    status: "pending",
    summary:
      "Kepengurusan 2025/2026, divisi akademik dan pengembangan minat.",
  },
  {
    id: "cert-02",
    title: "Sertifikasi Laboratorium Basis Data",
    kind: "Kompetensi",
    issuer: "Laboratorium Informatika ITB",
    date: "2026-03-18",
    dateLabel: "18 Mar 2026",
    credentialId: "LAB-DB-2026-0092",
    status: "verified",
    summary:
      "Kelayakan penggunaan laboratorium: prosedur keselamatan kerja dan administrasi server.",
  },
  {
    id: "cert-01",
    title: "UI/UX Design Sprint",
    kind: "Pelatihan",
    issuer: "GDGoC ITB",
    date: "2025-12-07",
    dateLabel: "7 Des 2025",
    credentialId: "GDG-UIUX-2025-044",
    status: "verified",
    summary:
      "Design sprint lima hari: riset pengguna, wireframe, dan uji kegunaan.",
  },
];

export function formatRupiah(value: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

export const discussionThreads = [
  {
    id: "d-01",
    author: "Nadia Prameswari",
    role: "Mahasiswa",
    time: "2 jam lalu",
    title: "Normalisasi sampai 3NF wajib untuk semua tabel?",
    body: "Kalau tabelnya hanya berisi data referensi kecil, apakah tetap perlu dipecah sampai 3NF?",
    replies: 6,
  },
  {
    id: "d-02",
    author: "Bagas Ramadhan",
    role: "Mahasiswa",
    time: "5 jam lalu",
    title: "Referensi latihan UAS",
    body: "Ada rekomendasi buku atau bank soal untuk latihan optimasi query dan transaksi?",
    replies: 3,
  },
  {
    id: "d-03",
    author: "Sinta Maharani",
    role: "Mahasiswa",
    time: "Kemarin",
    title: "Jadwal konsultasi kelompok 2",
    body: "Kami mengusulkan konsultasi Kamis 16.00. Apakah dosen tersedia?",
    replies: 2,
  },
];
