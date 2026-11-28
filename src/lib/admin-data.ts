export type KrsStatus = "pending" | "approved" | "revision" | "rejected";
export type StudentStatus = "Aktif" | "Cuti" | "Nonaktif";
export type PaymentStatus = "Lunas" | "Sebagian" | "Menunggak";
export type ClassStatus = "Dibuka" | "Penuh" | "Ditutup";
export type InvoiceStatus = "Lunas" | "Belum bayar" | "Terlambat";
export type VerificationStatus = "Menunggu" | "Terverifikasi" | "Ditolak";

export type KrsCourse = {
  code: string;
  name: string;
  sks: number;
  day: string;
  time: string;
  room: string;
};

export type KrsCheck = {
  label: string;
  detail: string;
  state: "pass" | "warning" | "fail";
};

export type KrsRequest = {
  id: string;
  studentName: string;
  nim: string;
  program: string;
  semester: number;
  sks: number;
  advisor: string;
  submittedAt: string;
  status: KrsStatus;
  payment: PaymentStatus;
  note: string;
  courses: KrsCourse[];
  checks: KrsCheck[];
};

export type AdminStudent = {
  nim: string;
  name: string;
  program: string;
  semester: number;
  cohort: number;
  status: StudentStatus;
  gpa: number;
  sks: number;
  payment: PaymentStatus;
  advisor: string;
  email: string;
  phone: string;
};

export type AdminClass = {
  code: string;
  course: string;
  program: string;
  semester: number;
  lecturer: string;
  day: string;
  time: string;
  room: string;
  capacity: number;
  enrolled: number;
  status: ClassStatus;
};

export type AdminInvoice = {
  id: string;
  student: string;
  nim: string;
  type: string;
  amount: number;
  due: string;
  status: InvoiceStatus;
  method: string;
  paidAt: string | null;
};

export type AdminPayment = {
  id: string;
  student: string;
  nim: string;
  invoice: string;
  amount: number;
  method: string;
  submittedAt: string;
  reference: string;
  status: VerificationStatus;
};

export type AdminActivity = {
  id: string;
  title: string;
  detail: string;
  time: string;
  tone: "mint" | "sun" | "peach" | "mist";
};

export const adminProfile = {
  name: "Dewi Lestari",
  role: "Admin Akademik",
  unit: "BAAK · Institut Teknologi Bandung",
  email: "dewi.lestari@itb.ac.id",
  period: "Ganjil 2026/2027",
  krsDeadline: "5 Desember 2026",
};

export const krsRequests: KrsRequest[] = [
  {
    id: "KRS-2026-0184",
    studentName: "Raya Putri",
    nim: "2411523012",
    program: "Informatika",
    semester: 5,
    sks: 21,
    advisor: "Dr. Aditya Pratama",
    submittedAt: "26 Nov 2026 · 08.42",
    status: "pending",
    payment: "Sebagian",
    note: "",
    courses: [
      { code: "IF4101", name: "Basis Data Lanjut", sks: 3, day: "Senin", time: "08.00–10.00", room: "Labtek V 3.02" },
      { code: "IF4102", name: "Pemrograman Berorientasi Objek", sks: 3, day: "Senin", time: "13.00–15.00", room: "Labtek V 2.01" },
      { code: "IF4103", name: "Jaringan Komputer Lanjut", sks: 3, day: "Selasa", time: "10.00–12.00", room: "Labtek V 3.01" },
      { code: "IF4104", name: "Kecerdasan Buatan", sks: 3, day: "Rabu", time: "08.00–10.00", room: "Labtek V 2.03" },
      { code: "IF4105", name: "Rekayasa Perangkat Lunak", sks: 3, day: "Kamis", time: "13.00–15.00", room: "Labtek V 3.03" },
      { code: "IF4106", name: "Cloud Computing", sks: 3, day: "Jumat", time: "08.00–10.00", room: "Labtek V 1.02" },
      { code: "IF4107", name: "Praktikum Basis Data", sks: 3, day: "Jumat", time: "13.00–15.00", room: "Lab Komputasi 2" },
    ],
    checks: [
      { label: "Batas SKS", detail: "21 dari 24 SKS", state: "pass" },
      { label: "Prasyarat", detail: "7 mata kuliah terpenuhi", state: "pass" },
      { label: "Bentrok jadwal", detail: "Tidak ada bentrok", state: "pass" },
      { label: "Pembayaran", detail: "Sisa Rp 350.000 praktikum", state: "warning" },
    ],
  },
  {
    id: "KRS-2026-0183",
    studentName: "Bagas Nugraha",
    nim: "2411523008",
    program: "Informatika",
    semester: 5,
    sks: 18,
    advisor: "Dr. Aditya Pratama",
    submittedAt: "26 Nov 2026 · 08.15",
    status: "pending",
    payment: "Lunas",
    note: "",
    courses: [
      { code: "IF4101", name: "Basis Data Lanjut", sks: 3, day: "Senin", time: "08.00–10.00", room: "Labtek V 3.02" },
      { code: "IF4102", name: "Pemrograman Berorientasi Objek", sks: 3, day: "Senin", time: "13.00–15.00", room: "Labtek V 2.01" },
      { code: "IF4103", name: "Jaringan Komputer Lanjut", sks: 3, day: "Selasa", time: "10.00–12.00", room: "Labtek V 3.01" },
      { code: "IF4105", name: "Rekayasa Perangkat Lunak", sks: 3, day: "Kamis", time: "13.00–15.00", room: "Labtek V 3.03" },
      { code: "IF4108", name: "Sistem Terdistribusi", sks: 3, day: "Rabu", time: "13.00–15.00", room: "Labtek V 2.02" },
      { code: "IF4109", name: "Praktikum Jaringan Lanjut", sks: 3, day: "Jumat", time: "10.00–12.00", room: "Lab Jaringan" },
    ],
    checks: [
      { label: "Batas SKS", detail: "18 dari 24 SKS", state: "pass" },
      { label: "Prasyarat", detail: "6 mata kuliah terpenuhi", state: "pass" },
      { label: "Bentrok jadwal", detail: "Tidak ada bentrok", state: "pass" },
      { label: "Pembayaran", detail: "UKT lunas", state: "pass" },
    ],
  },
  {
    id: "KRS-2026-0181",
    studentName: "Nadia Kusuma",
    nim: "2411523021",
    program: "Sistem Informasi",
    semester: 5,
    sks: 24,
    advisor: "Dr. Sinta Maharani",
    submittedAt: "25 Nov 2026 · 16.28",
    status: "pending",
    payment: "Lunas",
    note: "",
    courses: [
      { code: "SI4101", name: "Analitik Data", sks: 3, day: "Senin", time: "10.00–12.00", room: "Labtek V 2.04" },
      { code: "SI4102", name: "Tata Kelola TI", sks: 3, day: "Senin", time: "13.00–15.00", room: "Labtek V 3.04" },
      { code: "SI4103", name: "Perancangan Proses Bisnis", sks: 3, day: "Selasa", time: "08.00–10.00", room: "Labtek V 2.02" },
      { code: "SI4104", name: "Keamanan Sistem Informasi", sks: 3, day: "Rabu", time: "10.00–12.00", room: "Labtek V 3.01" },
      { code: "SI4105", name: "Manajemen Proyek", sks: 3, day: "Kamis", time: "08.00–10.00", room: "Labtek V 2.01" },
      { code: "SI4106", name: "Kecerdasan Bisnis", sks: 3, day: "Kamis", time: "13.00–15.00", room: "Labtek V 1.03" },
      { code: "SI4107", name: "Praktikum Analitik Data", sks: 3, day: "Jumat", time: "08.00–10.00", room: "Lab Komputasi 1" },
      { code: "SI4108", name: "Etika Sistem Informasi", sks: 3, day: "Jumat", time: "13.00–15.00", room: "Labtek V 2.04" },
    ],
    checks: [
      { label: "Batas SKS", detail: "24 dari 24 SKS", state: "warning" },
      { label: "Prasyarat", detail: "8 mata kuliah terpenuhi", state: "pass" },
      { label: "Bentrok jadwal", detail: "Tidak ada bentrok", state: "pass" },
      { label: "Pembayaran", detail: "UKT lunas", state: "pass" },
    ],
  },
  {
    id: "KRS-2026-0179",
    studentName: "Fajar Ramadhan",
    nim: "2411523033",
    program: "Teknik Elektro",
    semester: 3,
    sks: 20,
    advisor: "Dr. Bimo Saputra",
    submittedAt: "25 Nov 2026 · 14.03",
    status: "pending",
    payment: "Menunggak",
    note: "",
    courses: [
      { code: "EL3101", name: "Rangkaian Listrik II", sks: 4, day: "Senin", time: "08.00–10.00", room: "Labtek V 1.01" },
      { code: "EL3102", name: "Sinyal dan Sistem", sks: 3, day: "Selasa", time: "10.00–12.00", room: "Labtek V 1.02" },
      { code: "EL3103", name: "Elektronika Analog", sks: 3, day: "Rabu", time: "08.00–10.00", room: "Lab Elektronika" },
      { code: "EL3104", name: "Medan Elektromagnetik", sks: 3, day: "Kamis", time: "10.00–12.00", room: "Labtek V 2.05" },
      { code: "EL3105", name: "Praktikum Rangkaian", sks: 4, day: "Jumat", time: "08.00–12.00", room: "Lab Elektronika" },
      { code: "EL3106", name: "Matematika Teknik", sks: 3, day: "Jumat", time: "13.00–15.00", room: "Labtek V 1.01" },
    ],
    checks: [
      { label: "Batas SKS", detail: "20 dari 22 SKS", state: "pass" },
      { label: "Prasyarat", detail: "6 mata kuliah terpenuhi", state: "pass" },
      { label: "Bentrok jadwal", detail: "Tidak ada bentrok", state: "pass" },
      { label: "Pembayaran", detail: "UKT tertunggak 12 hari", state: "fail" },
    ],
  },
  {
    id: "KRS-2026-0176",
    studentName: "Salsabila Ayu",
    nim: "2411523040",
    program: "Teknik Biomedis",
    semester: 5,
    sks: 19,
    advisor: "Dr. Rani Puspita",
    submittedAt: "25 Nov 2026 · 11.47",
    status: "pending",
    payment: "Lunas",
    note: "",
    courses: [
      { code: "BM4101", name: "Instrumentasi Medis", sks: 3, day: "Senin", time: "10.00–12.00", room: "Labtek V 2.06" },
      { code: "BM4102", name: "Biomekanika", sks: 3, day: "Selasa", time: "08.00–10.00", room: "Labtek V 2.06" },
      { code: "BM4103", name: "Pengolahan Sinyal Biomedis", sks: 3, day: "Rabu", time: "13.00–15.00", room: "Lab Biomedis" },
      { code: "BM4104", name: "Pencitraan Medis", sks: 3, day: "Kamis", time: "08.00–10.00", room: "Lab Biomedis" },
      { code: "BM4105", name: "Praktikum Instrumentasi", sks: 4, day: "Jumat", time: "08.00–12.00", room: "Lab Biomedis" },
      { code: "BM4106", name: "Etika Biomedis", sks: 3, day: "Jumat", time: "13.00–15.00", room: "Labtek V 2.06" },
    ],
    checks: [
      { label: "Batas SKS", detail: "19 dari 24 SKS", state: "pass" },
      { label: "Prasyarat", detail: "6 mata kuliah terpenuhi", state: "pass" },
      { label: "Bentrok jadwal", detail: "Tidak ada bentrok", state: "pass" },
      { label: "Pembayaran", detail: "UKT lunas", state: "pass" },
    ],
  },
  {
    id: "KRS-2026-0172",
    studentName: "Dimas Prakoso",
    nim: "2411523054",
    program: "Informatika",
    semester: 7,
    sks: 12,
    advisor: "Dr. Aditya Pratama",
    submittedAt: "24 Nov 2026 · 15.20",
    status: "pending",
    payment: "Lunas",
    note: "",
    courses: [
      { code: "IF5101", name: "Pembelajaran Mesin", sks: 3, day: "Senin", time: "13.00–15.00", room: "Labtek V 3.05" },
      { code: "IF5102", name: "Visi Komputer", sks: 3, day: "Selasa", time: "13.00–15.00", room: "Labtek V 3.05" },
      { code: "IF5103", name: "Proyek Perangkat Lunak", sks: 3, day: "Rabu", time: "08.00–10.00", room: "Labtek V 2.07" },
      { code: "IF5104", name: "Kewirausahaan Teknologi", sks: 3, day: "Kamis", time: "10.00–12.00", room: "Labtek V 1.04" },
    ],
    checks: [
      { label: "Batas SKS", detail: "12 dari 24 SKS", state: "pass" },
      { label: "Prasyarat", detail: "4 mata kuliah terpenuhi", state: "pass" },
      { label: "Bentrok jadwal", detail: "Tidak ada bentrok", state: "pass" },
      { label: "Pembayaran", detail: "UKT lunas", state: "pass" },
    ],
  },
  {
    id: "KRS-2026-0168",
    studentName: "Alya Rahmawati",
    nim: "2411523061",
    program: "Sistem Informasi",
    semester: 3,
    sks: 21,
    advisor: "Dr. Sinta Maharani",
    submittedAt: "24 Nov 2026 · 10.12",
    status: "revision",
    payment: "Lunas",
    note: "Mata kuliah SI3104 belum memenuhi prasyarat SI2102. Ganti atau ajukan ekuivalensi.",
    courses: [
      { code: "SI3101", name: "Basis Data", sks: 3, day: "Senin", time: "08.00–10.00", room: "Labtek V 1.05" },
      { code: "SI3102", name: "Pemrograman Web", sks: 3, day: "Senin", time: "13.00–15.00", room: "Lab Komputasi 2" },
      { code: "SI3103", name: "Sistem Enterprise", sks: 3, day: "Selasa", time: "10.00–12.00", room: "Labtek V 2.08" },
      { code: "SI3104", name: "Arsitektur Data", sks: 3, day: "Rabu", time: "08.00–10.00", room: "Labtek V 2.08" },
      { code: "SI3105", name: "Interaksi Manusia Komputer", sks: 3, day: "Kamis", time: "13.00–15.00", room: "Labtek V 3.06" },
      { code: "SI3106", name: "Praktikum Basis Data", sks: 3, day: "Jumat", time: "08.00–10.00", room: "Lab Komputasi 1" },
      { code: "SI3107", name: "Statistika Bisnis", sks: 3, day: "Jumat", time: "13.00–15.00", room: "Labtek V 1.05" },
    ],
    checks: [
      { label: "Batas SKS", detail: "21 dari 22 SKS", state: "pass" },
      { label: "Prasyarat", detail: "SI3104 butuh SI2102", state: "fail" },
      { label: "Bentrok jadwal", detail: "Tidak ada bentrok", state: "pass" },
      { label: "Pembayaran", detail: "UKT lunas", state: "pass" },
    ],
  },
  {
    id: "KRS-2026-0162",
    studentName: "Yoga Pratama",
    nim: "2411523072",
    program: "Teknik Elektro",
    semester: 5,
    sks: 22,
    advisor: "Dr. Bimo Saputra",
    submittedAt: "23 Nov 2026 · 09.36",
    status: "approved",
    payment: "Lunas",
    note: "Disetujui 23 Nov 2026 oleh Dr. Bimo Saputra.",
    courses: [
      { code: "EL4101", name: "Sistem Kendali", sks: 4, day: "Senin", time: "08.00–10.00", room: "Labtek V 1.02" },
      { code: "EL4102", name: "Mikroelektronika", sks: 3, day: "Selasa", time: "13.00–15.00", room: "Lab Elektronika" },
      { code: "EL4103", name: "Komunikasi Digital", sks: 3, day: "Rabu", time: "10.00–12.00", room: "Labtek V 2.09" },
      { code: "EL4104", name: "Praktikum Kendali", sks: 4, day: "Kamis", time: "08.00–12.00", room: "Lab Kendali" },
      { code: "EL4105", name: "Teknik Tenaga Listrik", sks: 4, day: "Jumat", time: "08.00–10.00", room: "Labtek V 1.02" },
      { code: "EL4106", name: "Manajemen Teknik", sks: 4, day: "Jumat", time: "13.00–15.00", room: "Labtek V 2.09" },
    ],
    checks: [
      { label: "Batas SKS", detail: "22 dari 24 SKS", state: "pass" },
      { label: "Prasyarat", detail: "6 mata kuliah terpenuhi", state: "pass" },
      { label: "Bentrok jadwal", detail: "Tidak ada bentrok", state: "pass" },
      { label: "Pembayaran", detail: "UKT lunas", state: "pass" },
    ],
  },
  {
    id: "KRS-2026-0159",
    studentName: "Intan Permata",
    nim: "2411523088",
    program: "Teknik Biomedis",
    semester: 3,
    sks: 18,
    advisor: "Dr. Rani Puspita",
    submittedAt: "22 Nov 2026 · 14.55",
    status: "rejected",
    payment: "Menunggak",
    note: "Ditolak karena UKT semester sebelumnya belum diselesaikan.",
    courses: [
      { code: "BM3101", name: "Fisiologi Manusia", sks: 3, day: "Senin", time: "08.00–10.00", room: "Labtek V 2.10" },
      { code: "BM3102", name: "Material Biomedis", sks: 3, day: "Selasa", time: "10.00–12.00", room: "Lab Biomedis" },
      { code: "BM3103", name: "Praktikum Fisiologi", sks: 3, day: "Rabu", time: "13.00–15.00", room: "Lab Biomedis" },
      { code: "BM3104", name: "Sinyal Biomedis", sks: 3, day: "Kamis", time: "08.00–10.00", room: "Labtek V 2.10" },
      { code: "BM3105", name: "Anatomi Terapan", sks: 3, day: "Jumat", time: "08.00–10.00", room: "Labtek V 2.11" },
      { code: "BM3106", name: "Statistika Kesehatan", sks: 3, day: "Jumat", time: "13.00–15.00", room: "Labtek V 2.11" },
    ],
    checks: [
      { label: "Batas SKS", detail: "18 dari 22 SKS", state: "pass" },
      { label: "Prasyarat", detail: "6 mata kuliah terpenuhi", state: "pass" },
      { label: "Bentrok jadwal", detail: "Tidak ada bentrok", state: "pass" },
      { label: "Pembayaran", detail: "UKT tertunggak 34 hari", state: "fail" },
    ],
  },
  {
    id: "KRS-2026-0154",
    studentName: "Rizky Hidayat",
    nim: "2411523095",
    program: "Informatika",
    semester: 7,
    sks: 15,
    advisor: "Dr. Aditya Pratama",
    submittedAt: "21 Nov 2026 · 11.08",
    status: "approved",
    payment: "Lunas",
    note: "Disetujui 21 Nov 2026 oleh Dr. Aditya Pratama.",
    courses: [
      { code: "IF5105", name: "Keamanan Aplikasi", sks: 3, day: "Senin", time: "08.00–10.00", room: "Labtek V 3.07" },
      { code: "IF5106", name: "Rekayasa Data", sks: 3, day: "Selasa", time: "13.00–15.00", room: "Labtek V 3.07" },
      { code: "IF5107", name: "Tugas Akhir I", sks: 3, day: "Rabu", time: "08.00–10.00", room: "Ruang Bimbingan" },
      { code: "IF5108", name: "Praktikum Keamanan", sks: 3, day: "Kamis", time: "13.00–15.00", room: "Lab Jaringan" },
      { code: "IF5109", name: "Technopreneurship", sks: 3, day: "Jumat", time: "10.00–12.00", room: "Labtek V 1.04" },
    ],
    checks: [
      { label: "Batas SKS", detail: "15 dari 24 SKS", state: "pass" },
      { label: "Prasyarat", detail: "5 mata kuliah terpenuhi", state: "pass" },
      { label: "Bentrok jadwal", detail: "Tidak ada bentrok", state: "pass" },
      { label: "Pembayaran", detail: "UKT lunas", state: "pass" },
    ],
  },
];

export const adminStudents: AdminStudent[] = [
  {
    nim: "2411523012",
    name: "Raya Putri",
    program: "Informatika",
    semester: 5,
    cohort: 2024,
    status: "Aktif",
    gpa: 3.64,
    sks: 77,
    payment: "Sebagian",
    advisor: "Dr. Aditya Pratama",
    email: "raya.putri@itb.ac.id",
    phone: "+62 812-3456-7890",
  },
  {
    nim: "2411523008",
    name: "Bagas Nugraha",
    program: "Informatika",
    semester: 5,
    cohort: 2024,
    status: "Aktif",
    gpa: 3.21,
    sks: 74,
    payment: "Lunas",
    advisor: "Dr. Aditya Pratama",
    email: "bagas.nugraha@itb.ac.id",
    phone: "+62 813-2211-0908",
  },
  {
    nim: "2411523021",
    name: "Nadia Kusuma",
    program: "Sistem Informasi",
    semester: 5,
    cohort: 2024,
    status: "Aktif",
    gpa: 3.82,
    sks: 80,
    payment: "Lunas",
    advisor: "Dr. Sinta Maharani",
    email: "nadia.kusuma@itb.ac.id",
    phone: "+62 811-9087-2211",
  },
  {
    nim: "2411523033",
    name: "Fajar Ramadhan",
    program: "Teknik Elektro",
    semester: 3,
    cohort: 2025,
    status: "Aktif",
    gpa: 3.08,
    sks: 42,
    payment: "Menunggak",
    advisor: "Dr. Bimo Saputra",
    email: "fajar.ramadhan@itb.ac.id",
    phone: "+62 812-7788-3344",
  },
  {
    nim: "2411523040",
    name: "Salsabila Ayu",
    program: "Teknik Biomedis",
    semester: 5,
    cohort: 2024,
    status: "Aktif",
    gpa: 3.71,
    sks: 79,
    payment: "Lunas",
    advisor: "Dr. Rani Puspita",
    email: "salsabila.ayu@itb.ac.id",
    phone: "+62 815-2200-9911",
  },
  {
    nim: "2411523054",
    name: "Dimas Prakoso",
    program: "Informatika",
    semester: 7,
    cohort: 2023,
    status: "Aktif",
    gpa: 3.45,
    sks: 106,
    payment: "Lunas",
    advisor: "Dr. Aditya Pratama",
    email: "dimas.prakoso@itb.ac.id",
    phone: "+62 817-6655-4433",
  },
  {
    nim: "2411523061",
    name: "Alya Rahmawati",
    program: "Sistem Informasi",
    semester: 3,
    cohort: 2025,
    status: "Aktif",
    gpa: 3.53,
    sks: 41,
    payment: "Lunas",
    advisor: "Dr. Sinta Maharani",
    email: "alya.rahmawati@itb.ac.id",
    phone: "+62 812-4455-8899",
  },
  {
    nim: "2411523072",
    name: "Yoga Pratama",
    program: "Teknik Elektro",
    semester: 5,
    cohort: 2024,
    status: "Aktif",
    gpa: 3.28,
    sks: 76,
    payment: "Lunas",
    advisor: "Dr. Bimo Saputra",
    email: "yoga.pratama@itb.ac.id",
    phone: "+62 813-5566-7788",
  },
  {
    nim: "2411523088",
    name: "Intan Permata",
    program: "Teknik Biomedis",
    semester: 3,
    cohort: 2025,
    status: "Cuti",
    gpa: 3.02,
    sks: 38,
    payment: "Menunggak",
    advisor: "Dr. Rani Puspita",
    email: "intan.permata@itb.ac.id",
    phone: "+62 811-3344-5566",
  },
  {
    nim: "2411523095",
    name: "Rizky Hidayat",
    program: "Informatika",
    semester: 7,
    cohort: 2023,
    status: "Aktif",
    gpa: 3.37,
    sks: 104,
    payment: "Lunas",
    advisor: "Dr. Aditya Pratama",
    email: "rizky.hidayat@itb.ac.id",
    phone: "+62 812-1122-3344",
  },
  {
    nim: "2311522014",
    name: "Maya Anggraini",
    program: "Sistem Informasi",
    semester: 7,
    cohort: 2023,
    status: "Aktif",
    gpa: 3.59,
    sks: 102,
    payment: "Lunas",
    advisor: "Dr. Sinta Maharani",
    email: "maya.anggraini@itb.ac.id",
    phone: "+62 815-7788-1122",
  },
  {
    nim: "2311522028",
    name: "Bimo Setiawan",
    program: "Teknik Elektro",
    semester: 7,
    cohort: 2023,
    status: "Nonaktif",
    gpa: 2.84,
    sks: 91,
    payment: "Menunggak",
    advisor: "Dr. Bimo Saputra",
    email: "bimo.setiawan@itb.ac.id",
    phone: "+62 813-9900-2211",
  },
];

export const adminClasses: AdminClass[] = [
  {
    code: "IF4101-A",
    course: "Basis Data Lanjut",
    program: "Informatika",
    semester: 5,
    lecturer: "Dr. Aditya Pratama",
    day: "Senin",
    time: "08.00–10.00",
    room: "Labtek V 3.02",
    capacity: 40,
    enrolled: 38,
    status: "Dibuka",
  },
  {
    code: "IF4102-A",
    course: "Pemrograman Berorientasi Objek",
    program: "Informatika",
    semester: 5,
    lecturer: "Dr. Maya Sari",
    day: "Senin",
    time: "13.00–15.00",
    room: "Labtek V 2.01",
    capacity: 40,
    enrolled: 40,
    status: "Penuh",
  },
  {
    code: "IF4103-B",
    course: "Jaringan Komputer Lanjut",
    program: "Informatika",
    semester: 5,
    lecturer: "Dr. Hendra Wijaya",
    day: "Selasa",
    time: "10.00–12.00",
    room: "Labtek V 3.01",
    capacity: 36,
    enrolled: 31,
    status: "Dibuka",
  },
  {
    code: "SI4101-A",
    course: "Analitik Data",
    program: "Sistem Informasi",
    semester: 5,
    lecturer: "Dr. Sinta Maharani",
    day: "Senin",
    time: "10.00–12.00",
    room: "Labtek V 2.04",
    capacity: 38,
    enrolled: 36,
    status: "Dibuka",
  },
  {
    code: "SI4104-A",
    course: "Keamanan Sistem Informasi",
    program: "Sistem Informasi",
    semester: 5,
    lecturer: "Dr. Raka Mahendra",
    day: "Rabu",
    time: "10.00–12.00",
    room: "Labtek V 3.01",
    capacity: 36,
    enrolled: 34,
    status: "Dibuka",
  },
  {
    code: "EL3101-A",
    course: "Rangkaian Listrik II",
    program: "Teknik Elektro",
    semester: 3,
    lecturer: "Dr. Bimo Saputra",
    day: "Senin",
    time: "08.00–10.00",
    room: "Labtek V 1.01",
    capacity: 32,
    enrolled: 30,
    status: "Dibuka",
  },
  {
    code: "EL4101-A",
    course: "Sistem Kendali",
    program: "Teknik Elektro",
    semester: 5,
    lecturer: "Dr. Ratna Dewi",
    day: "Senin",
    time: "08.00–10.00",
    room: "Labtek V 1.02",
    capacity: 32,
    enrolled: 32,
    status: "Penuh",
  },
  {
    code: "BM4101-A",
    course: "Instrumentasi Medis",
    program: "Teknik Biomedis",
    semester: 5,
    lecturer: "Dr. Rani Puspita",
    day: "Senin",
    time: "10.00–12.00",
    room: "Labtek V 2.06",
    capacity: 30,
    enrolled: 24,
    status: "Dibuka",
  },
  {
    code: "BM3103-A",
    course: "Praktikum Fisiologi",
    program: "Teknik Biomedis",
    semester: 3,
    lecturer: "Dr. Fikri Hadi",
    day: "Rabu",
    time: "13.00–15.00",
    room: "Lab Biomedis",
    capacity: 24,
    enrolled: 22,
    status: "Dibuka",
  },
  {
    code: "IF5101-A",
    course: "Pembelajaran Mesin",
    program: "Informatika",
    semester: 7,
    lecturer: "Dr. Aditya Pratama",
    day: "Senin",
    time: "13.00–15.00",
    room: "Labtek V 3.05",
    capacity: 30,
    enrolled: 28,
    status: "Dibuka",
  },
  {
    code: "IF5103-A",
    course: "Proyek Perangkat Lunak",
    program: "Informatika",
    semester: 7,
    lecturer: "Dr. Maya Sari",
    day: "Rabu",
    time: "08.00–10.00",
    room: "Labtek V 2.07",
    capacity: 30,
    enrolled: 18,
    status: "Dibuka",
  },
  {
    code: "SI3104-A",
    course: "Arsitektur Data",
    program: "Sistem Informasi",
    semester: 3,
    lecturer: "Dr. Raka Mahendra",
    day: "Rabu",
    time: "08.00–10.00",
    room: "Labtek V 2.08",
    capacity: 38,
    enrolled: 0,
    status: "Ditutup",
  },
];

export const adminInvoices: AdminInvoice[] = [
  {
    id: "INV-2026-1102",
    student: "Raya Putri",
    nim: "2411523012",
    type: "Praktikum Ganjil",
    amount: 350000,
    due: "10 Des 2026",
    status: "Belum bayar",
    method: "VA BNI",
    paidAt: null,
  },
  {
    id: "INV-2026-1098",
    student: "Fajar Ramadhan",
    nim: "2411523033",
    type: "UKT Ganjil",
    amount: 4500000,
    due: "14 Nov 2026",
    status: "Terlambat",
    method: "VA Mandiri",
    paidAt: null,
  },
  {
    id: "INV-2026-1091",
    student: "Intan Permata",
    nim: "2411523088",
    type: "UKT Ganjil",
    amount: 4200000,
    due: "14 Nov 2026",
    status: "Terlambat",
    method: "Transfer",
    paidAt: null,
  },
  {
    id: "INV-2026-1087",
    student: "Bimo Setiawan",
    nim: "2311522028",
    type: "UKT Ganjil",
    amount: 4500000,
    due: "14 Nov 2026",
    status: "Terlambat",
    method: "VA BRI",
    paidAt: null,
  },
  {
    id: "INV-2026-1082",
    student: "Nadia Kusuma",
    nim: "2411523021",
    type: "UKT Ganjil",
    amount: 4500000,
    due: "10 Des 2026",
    status: "Lunas",
    method: "VA BNI",
    paidAt: "20 Nov 2026 · 09.14",
  },
  {
    id: "INV-2026-1079",
    student: "Bagas Nugraha",
    nim: "2411523008",
    type: "UKT Ganjil",
    amount: 4500000,
    due: "10 Des 2026",
    status: "Lunas",
    method: "VA Mandiri",
    paidAt: "19 Nov 2026 · 16.02",
  },
  {
    id: "INV-2026-1074",
    student: "Salsabila Ayu",
    nim: "2411523040",
    type: "UKT Ganjil",
    amount: 4500000,
    due: "10 Des 2026",
    status: "Lunas",
    method: "VA BNI",
    paidAt: "18 Nov 2026 · 11.38",
  },
  {
    id: "INV-2026-1069",
    student: "Dimas Prakoso",
    nim: "2411523054",
    type: "UKT Ganjil",
    amount: 4500000,
    due: "10 Des 2026",
    status: "Lunas",
    method: "Kasir",
    paidAt: "17 Nov 2026 · 14.20",
  },
];

export const adminPayments: AdminPayment[] = [
  {
    id: "PAY-2026-0918",
    student: "Raya Putri",
    nim: "2411523012",
    invoice: "INV-2026-1101",
    amount: 4500000,
    method: "VA BNI",
    submittedAt: "26 Nov 2026 · 07.58",
    reference: "BNI-8821-4410-092",
    status: "Menunggu",
  },
  {
    id: "PAY-2026-0917",
    student: "Yoga Pratama",
    nim: "2411523072",
    invoice: "INV-2026-1088",
    amount: 4500000,
    method: "VA Mandiri",
    submittedAt: "25 Nov 2026 · 19.21",
    reference: "MDR-7712-3301-887",
    status: "Menunggu",
  },
  {
    id: "PAY-2026-0915",
    student: "Alya Rahmawati",
    nim: "2411523061",
    invoice: "INV-2026-1081",
    amount: 4200000,
    method: "Transfer",
    submittedAt: "25 Nov 2026 · 13.05",
    reference: "TRF-2026-11-25-004",
    status: "Menunggu",
  },
  {
    id: "PAY-2026-0912",
    student: "Rizky Hidayat",
    nim: "2411523095",
    invoice: "INV-2026-1076",
    amount: 4500000,
    method: "VA BRI",
    submittedAt: "24 Nov 2026 · 10.44",
    reference: "BRI-5521-9980-112",
    status: "Menunggu",
  },
  {
    id: "PAY-2026-0908",
    student: "Maya Anggraini",
    nim: "2311522014",
    invoice: "INV-2026-1070",
    amount: 4500000,
    method: "VA BNI",
    submittedAt: "23 Nov 2026 · 15.33",
    reference: "BNI-8821-7710-004",
    status: "Terverifikasi",
  },
  {
    id: "PAY-2026-0902",
    student: "Bimo Setiawan",
    nim: "2311522028",
    invoice: "INV-2026-1062",
    amount: 4500000,
    method: "Transfer",
    submittedAt: "22 Nov 2026 · 09.10",
    reference: "TRF-2026-11-22-001",
    status: "Ditolak",
  },
];

export const adminActivities: AdminActivity[] = [
  {
    id: "act-1",
    title: "KRS Raya Putri diajukan",
    detail: "21 SKS · Informatika · menunggu verifikasi",
    time: "08.42",
    tone: "sun",
  },
  {
    id: "act-2",
    title: "Pembayaran UKT terverifikasi",
    detail: "Maya Anggraini · Rp 4.500.000 · VA BNI",
    time: "08.10",
    tone: "mint",
  },
  {
    id: "act-3",
    title: "Kelas IF4102-A penuh",
    detail: "40 dari 40 kursi terisi · Pemrograman Berorientasi Objek",
    time: "07.55",
    tone: "peach",
  },
  {
    id: "act-4",
    title: "KRS Alya Rahmawati perlu revisi",
    detail: "Prasyarat SI3104 belum terpenuhi",
    time: "Kemarin",
    tone: "sun",
  },
  {
    id: "act-5",
    title: "Mahasiswa baru diaktivasi",
    detail: "6 mahasiswa PMB gelombang 2 mendapat NIM",
    time: "Kemarin",
    tone: "mist",
  },
  {
    id: "act-6",
    title: "Jadwal EL4101-A dipindahkan",
    detail: "Labtek V 1.02 · Senin 08.00–10.00",
    time: "24 Nov",
    tone: "mist",
  },
];

export const programLoad = [
  { program: "Informatika", pending: 2, approved: 58, revision: 0 },
  { program: "Sistem Informasi", pending: 1, approved: 42, revision: 1 },
  { program: "Teknik Elektro", pending: 2, approved: 31, revision: 0 },
  { program: "Teknik Biomedis", pending: 1, approved: 27, revision: 1 },
];

export const adminPrograms = [
  "Informatika",
  "Sistem Informasi",
  "Teknik Elektro",
  "Teknik Biomedis",
];

export const adminDays = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"];

export const krsStatusLabels: Record<KrsStatus, string> = {
  pending: "Menunggu",
  approved: "Disetujui",
  revision: "Perlu revisi",
  rejected: "Ditolak",
};

export const verificationStatusLabels: Record<VerificationStatus, string> = {
  Menunggu: "Menunggu",
  Terverifikasi: "Terverifikasi",
  Ditolak: "Ditolak",
};
