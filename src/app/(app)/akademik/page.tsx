import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  FileText,
  GraduationCap,
  ScrollText,
  Wallet,
} from "lucide-react";
import { StatTile } from "@/components/academic/stat-tile";
import { ButtonLink } from "@/components/ui/button";
import {
  announcements,
  currentCourses,
  formatRupiah,
  invoices,
  pendingAssignments,
  semesterRecords,
  student,
} from "@/lib/student-data";

export const metadata = {
  title: "Akademik",
  description: "Ringkasan KRS, KHS, transkrip, dan aktivitas akademik.",
};

const quickLinks = [
  { href: "/akademik/krs", label: "Isi KRS", icon: ClipboardList },
  { href: "/akademik/khs", label: "KHS", icon: FileText },
  { href: "/akademik/transkrip", label: "Transkrip", icon: ScrollText },
  { href: "/kelas", label: "Kelas LMS", icon: BookOpen },
  { href: "/jadwal", label: "Jadwal", icon: CalendarDays },
  { href: "/akademik/sertifikat", label: "Sertifikat", icon: Award },
];

export default function AkademikPage() {
  const lastSemester = semesterRecords[semesterRecords.length - 1];
  const unpaid = invoices
    .filter((invoice) => invoice.status !== "paid")
    .reduce((total, invoice) => total + invoice.amount, 0);
  const sksRemaining = student.maxSks - student.currentSks;

  return (
    <div className="space-y-6 pb-4">
      <section className="card-soft overflow-hidden p-5 sm:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <p className="type-eyebrow text-brand-700">
              Semester {student.semester} · {student.period}
            </p>
            <h2 className="type-h1 mt-2 text-ink-900">Akademik Raya</h2>
            <p className="type-body mt-2 max-w-xl text-ink-500">
              Pantau KRS, nilai, kelas, dan tagihan. KRS periode ini ditutup{" "}
              {student.periodEnd}.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/akademik/krs">Isi KRS</ButtonLink>
            <ButtonLink href="/akademik/khs" variant="secondary">
              Lihat KHS
            </ButtonLink>
          </div>
        </div>
      </section>

      <section
        aria-label="Ringkasan akademik"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        <StatTile
          icon={GraduationCap}
          label="IPK saat ini"
          value={student.gpa.toFixed(2)}
          hint={`${student.totalSks} SKS lulus`}
          tone="mint"
        />
        <StatTile
          icon={ClipboardList}
          label="SKS semester ini"
          value={`${student.currentSks}/${student.maxSks}`}
          hint={`Sisa ${sksRemaining} SKS`}
          tone="mist"
        />
        <StatTile
          icon={CheckCircle2}
          label="Tugas aktif"
          value={String(pendingAssignments.length)}
          hint="Tenggat terdekat 29 Nov"
          tone="sun"
        />
        <StatTile
          icon={Wallet}
          label="Tagihan"
          value={formatRupiah(unpaid).replace(",00", "")}
          hint="2 tagihan belum dibayar"
          tone="peach"
        />
      </section>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0 space-y-5">
          <article className="card-soft p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="type-eyebrow text-brand-700">KRS aktif</p>
                <h3 className="type-h3 mt-1 text-ink-900">
                  {student.currentSks} SKS diambil
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-pill bg-sun-100 px-2.5 py-1 text-xs font-semibold text-brand-900">
                <span className="size-2 rounded-full bg-accent-yellow" />
                Periode dibuka
              </span>
            </div>

            <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-mist-100">
              <div
                className="h-full rounded-full bg-lilac-500"
                style={{
                  width: `${(student.currentSks / student.maxSks) * 100}%`,
                }}
              />
            </div>
            <p className="mt-2 text-xs text-ink-500">
              {student.currentSks} dari {student.maxSks} SKS. Ajukan ke dosen PA
              sebelum {student.periodEnd}.
            </p>

            <ul className="mt-4 divide-y divide-line">
              {currentCourses.map((course) => (
                <li
                  key={course.code}
                  className="flex items-center justify-between gap-3 py-2.5"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-ink-900">
                      {course.name}
                    </p>
                    <p className="text-xs text-ink-500">
                      {course.code} · {course.day} {course.start}–{course.end}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-pill bg-mist-50 px-2 py-0.5 text-xs font-semibold tabular-nums text-ink-700">
                    {course.sks} SKS
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-ink-500">
                Dosen PA: {student.advisor}
              </p>
              <Link
                href="/akademik/krs"
                className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:underline"
              >
                Kelola KRS
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          </article>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <article className="card-soft p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="type-eyebrow text-brand-700">
                    {lastSemester.label}
                  </p>
                  <h3 className="type-h3 mt-1 text-ink-900">Hasil terakhir</h3>
                </div>
                <span className="rounded-pill bg-mint-100 px-2.5 py-1 text-xs font-semibold text-brand-900">
                  IPS {lastSemester.ips.toFixed(2)}
                </span>
              </div>
              <ul className="mt-3 space-y-2">
                {lastSemester.courses.slice(0, 5).map((course) => (
                  <li
                    key={course.code}
                    className="flex items-center justify-between gap-3 text-sm"
                  >
                    <span className="min-w-0 truncate text-ink-700">
                      {course.name}
                    </span>
                    <span className="shrink-0 font-semibold tabular-nums text-ink-900">
                      {course.grade}
                    </span>
                  </li>
                ))}
              </ul>
              <Link
                href="/akademik/khs"
                className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:underline"
              >
                Lihat semua nilai
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Link>
            </article>

            <article className="card-soft p-5">
              <p className="type-eyebrow text-brand-700">Tugas mendatang</p>
              <h3 className="type-h3 mt-1 text-ink-900">
                {pendingAssignments.length} belum dikumpulkan
              </h3>
              <ul className="mt-3 space-y-3">
                {pendingAssignments.slice(0, 3).map((assignment) => (
                  <li key={assignment.id} className="flex gap-3">
                    <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-peach-100 text-action-hover">
                      <ClipboardList
                        className="size-4"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-ink-900">
                        {assignment.title}
                      </p>
                      <p className="text-xs text-ink-500">
                        {assignment.courseCode} · {assignment.dueLabel}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
              <Link
                href="/kelas"
                className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:underline"
              >
                Buka daftar kelas
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Link>
            </article>
          </div>
        </div>

        <div className="min-w-0 space-y-5">
          <article className="card-soft p-5">
            <h3 className="type-h3 text-ink-900">Akses cepat</h3>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {quickLinks.map(({ href, label, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  className="flex items-center gap-2 rounded-2xl bg-surface-soft px-3 py-3 text-sm font-semibold text-ink-900 transition-colors hover:bg-mist-100"
                >
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-surface text-lilac-600 shadow-card">
                    <Icon className="size-4" strokeWidth={2} aria-hidden="true" />
                  </span>
                  {label}
                </Link>
              ))}
            </div>
          </article>

          <article className="card-soft p-5">
            <h3 className="type-h3 text-ink-900">Pengumuman</h3>
            <ul className="mt-3 space-y-3">
              {announcements.slice(0, 2).map((item) => (
                <li key={item.id}>
                  <p className="text-sm font-semibold text-ink-900">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-xs text-ink-500">
                    {item.source} · {item.date}
                  </p>
                </li>
              ))}
            </ul>
          </article>

          <article className="card-soft bg-mint-50 p-5">
            <p className="type-eyebrow text-brand-700">Dosen pembimbing</p>
            <h3 className="mt-2 font-display text-lg font-bold text-ink-900">
              {student.advisor}
            </h3>
            <p className="mt-1 text-sm text-ink-500">
              Konsultasi KRS Senin–Rabu, 14.00–16.00 di Ruang 2.04.
            </p>
            <Link
              href="/profil"
              className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:underline"
            >
              Lihat profil
              <ChevronRight className="size-3.5" aria-hidden="true" />
            </Link>
          </article>
        </div>
      </div>
    </div>
  );
}
