import Link from "next/link";
import { ArrowUpRight, CalendarDays, Clock, MapPin } from "lucide-react";
import { currentCourses, student } from "@/lib/student-data";

export const metadata = {
  title: "Jadwal Kuliah",
  description: "Jadwal kuliah mingguan beserta ruang dan dosen pengampu.",
};

const days = [
  { name: "Senin", date: "23 Nov", today: false },
  { name: "Selasa", date: "24 Nov", today: false },
  { name: "Rabu", date: "25 Nov", today: false },
  { name: "Kamis", date: "26 Nov", today: true },
  { name: "Jumat", date: "27 Nov", today: false },
] as const;

const categoryStyles = {
  Wajib: "bg-mist-100 text-lilac-600",
  Pilihan: "bg-mint-100 text-brand-700",
  MKU: "bg-sun-100 text-brand-900",
} as const;

export default function JadwalPage() {
  const totalSks = currentCourses.reduce(
    (total, course) => total + course.sks,
    0,
  );

  return (
    <div className="space-y-6 pb-4">
      <section className="card-soft p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="type-eyebrow text-brand-700">
              Pekan 12 · {student.period}
            </p>
            <h2 className="type-h1 mt-2 text-ink-900">Jadwal Kuliah</h2>
            <p className="type-body mt-2 max-w-xl text-ink-500">
              7 sesi, {totalSks} SKS, dan 5 hari aktif. Kamis 26 Nov ditandai
              sebagai hari demo.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="rounded-pill bg-mint-100 px-3 py-1.5 text-xs font-semibold text-brand-900">
              Pekan ini
            </span>
            <Link
              href="/kelas"
              className="inline-flex items-center gap-1.5 rounded-pill border-2 border-brand-700 px-3 py-1.5 text-xs font-semibold text-brand-700 transition-colors hover:bg-brand-100"
            >
              Buka kelas
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {days.map((day) => {
          const courses = currentCourses
            .filter((course) => course.day === day.name)
            .sort((a, b) => a.start.localeCompare(b.start));

          return (
            <section
              key={day.name}
              aria-labelledby={`hari-${day.name}`}
              className={
                day.today
                  ? "card-soft border-brand-500/30 bg-mint-50 p-4"
                  : "card-soft p-4"
              }
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3
                    id={`hari-${day.name}`}
                    className="font-display text-sm font-bold text-ink-900"
                  >
                    {day.name}
                  </h3>
                  <p className="text-xs text-ink-500">{day.date}</p>
                </div>
                {day.today ? (
                  <span className="rounded-pill bg-brand-700 px-2 py-0.5 text-xs font-semibold text-cream-50">
                    Hari ini
                  </span>
                ) : null}
              </div>

              <div className="mt-3 space-y-2.5">
                {courses.length === 0 ? (
                  <p className="rounded-2xl border border-dashed border-line bg-surface-soft px-3 py-5 text-center text-xs text-ink-500">
                    Tidak ada kelas
                  </p>
                ) : (
                  courses.map((course) => (
                    <Link
                      key={course.code}
                      href={`/kelas/${course.slug}`}
                      className="block rounded-2xl border border-line bg-surface p-3 transition-shadow hover:shadow-card"
                    >
                      <p className="inline-flex items-center gap-1 text-xs font-semibold tabular-nums text-brand-700">
                        <Clock className="size-3" aria-hidden="true" />
                        {course.start}–{course.end}
                      </p>
                      <h4 className="mt-1 text-sm font-semibold text-ink-900">
                        {course.name}
                      </h4>
                      <p className="mt-0.5 text-xs text-ink-500">
                        {course.lecturer}
                      </p>
                      <p className="mt-1.5 inline-flex items-center gap-1 text-xs text-ink-500">
                        <MapPin className="size-3" aria-hidden="true" />
                        {course.room}
                      </p>
                      <div className="mt-2 flex items-center justify-between gap-2">
                        <span
                          className={`rounded-pill px-2 py-0.5 text-xs font-semibold ${categoryStyles[course.category]}`}
                        >
                          {course.sks} SKS
                        </span>
                        <ArrowUpRight
                          className="size-3.5 text-ink-500"
                          aria-hidden="true"
                        />
                      </div>
                    </Link>
                  ))
                )}
              </div>
            </section>
          );
        })}
      </div>

      <section className="card-soft flex flex-wrap items-center gap-3 p-5">
        <span className="grid size-10 place-items-center rounded-full bg-mist-50 text-lilac-600">
          <CalendarDays className="size-5" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-ink-900">
            Butuh ruang untuk kegiatan lain?
          </p>
          <p className="text-xs text-ink-500">
            Booking ruangan Labtek V tetap tersedia lewat menu Ruang.
          </p>
        </div>
        <Link
          href="/peta"
          className="inline-flex items-center gap-1.5 rounded-pill bg-action px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-action-hover"
        >
          Cari ruangan
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </Link>
      </section>
    </div>
  );
}
