import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Users,
} from "lucide-react";
import {
  assignments,
  currentCourses,
  student,
} from "@/lib/student-data";

export const metadata = {
  title: "Kelas Saya",
  description: "Daftar kelas LMS, progres belajar, tugas, dan presensi.",
};

const categoryStyles = {
  Wajib: "bg-mist-100 text-lilac-600",
  Pilihan: "bg-mint-100 text-brand-700",
  MKU: "bg-sun-100 text-brand-900",
} as const;

export default function KelasPage() {
  const pending = assignments.filter(
    (assignment) => assignment.status === "pending",
  ).length;
  const attendance = Math.round(
    (currentCourses.reduce((total, course) => total + course.attended, 0) /
      currentCourses.reduce(
        (total, course) => total + course.totalSessions,
        0,
      )) *
      100,
  );

  return (
    <div className="space-y-6 pb-4">
      <section className="card-soft p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="type-eyebrow text-brand-700">
              Learning portal · {student.period}
            </p>
            <h2 className="type-h1 mt-2 text-ink-900">Kelas Saya</h2>
            <p className="type-body mt-2 max-w-xl text-ink-500">
              Materi, tugas, presensi, dan diskusi untuk{" "}
              {currentCourses.length} mata kuliah semester ini.
            </p>
          </div>
          <Link
            href="/jadwal"
            className="inline-flex items-center gap-1.5 self-start rounded-pill border-2 border-brand-700 px-4 py-2 text-sm font-semibold text-brand-700 transition-colors hover:bg-brand-100"
          >
            Lihat jadwal
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
          <div className="flex flex-col justify-between rounded-2xl bg-mist-50 p-2.5 sm:p-3">
            <p className="text-xs leading-tight text-ink-500">Mata kuliah</p>
            <p className="mt-1.5 font-display text-lg font-extrabold tabular-nums text-ink-900 sm:text-xl">
              {currentCourses.length}
            </p>
          </div>
          <div className="flex flex-col justify-between rounded-2xl bg-mint-50 p-2.5 sm:p-3">
            <p className="text-xs leading-tight text-ink-500">Presensi</p>
            <p className="mt-1.5 font-display text-lg font-extrabold tabular-nums text-ink-900 sm:text-xl">
              {attendance}%
            </p>
          </div>
          <div className="flex flex-col justify-between rounded-2xl bg-sun-100 p-2.5 sm:p-3">
            <p className="text-xs leading-tight text-brand-900">Tugas aktif</p>
            <p className="mt-1.5 font-display text-lg font-extrabold tabular-nums text-ink-900 sm:text-xl">
              {pending}
            </p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {currentCourses.map((course) => {
          const courseAssignments = assignments.filter(
            (assignment) => assignment.courseCode === course.code,
          );
          const coursePending = courseAssignments.filter(
            (assignment) => assignment.status === "pending",
          ).length;
          const done = courseAssignments.filter(
            (assignment) =>
              assignment.status === "graded" ||
              assignment.status === "submitted",
          ).length;

          return (
            <article key={course.code} className="card-soft min-w-0 p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold text-ink-500">
                      {course.code}
                    </span>
                    <span
                      className={`rounded-pill px-2 py-0.5 text-xs font-semibold ${categoryStyles[course.category]}`}
                    >
                      {course.category}
                    </span>
                  </div>
                  <h3 className="mt-1 font-display text-lg font-bold text-ink-900">
                    {course.name}
                  </h3>
                  <p className="mt-0.5 text-sm text-ink-500">
                    {course.lecturer}
                  </p>
                </div>
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-mist-50 text-lilac-600">
                  <BookOpen
                    className="size-5"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </span>
              </div>

              <p className="mt-3 text-xs text-ink-500">
                {course.day} {course.start}–{course.end} · {course.room}
              </p>

              <div className="mt-3">
                <div className="flex items-center justify-between text-xs text-ink-500">
                  <span>Progres materi</span>
                  <span className="font-semibold tabular-nums text-ink-700">
                    {course.progress}%
                  </span>
                </div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-mist-100">
                  <div
                    className="h-full rounded-full bg-lilac-500"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-ink-500">
                <span className="inline-flex items-center gap-1">
                  <Users className="size-3.5" aria-hidden="true" />
                  {course.enrolled}/{course.quota} peserta
                </span>
                <span className="inline-flex items-center gap-1">
                  <CheckCircle2 className="size-3.5" aria-hidden="true" />
                  Presensi {course.attended}/{course.totalSessions}
                </span>
                <span className="inline-flex items-center gap-1">
                  <ClipboardList className="size-3.5" aria-hidden="true" />
                  {done}/{courseAssignments.length} tugas
                </span>
                {coursePending > 0 ? (
                  <span className="rounded-pill bg-sun-100 px-2 py-0.5 font-semibold text-brand-900">
                    {coursePending} perlu dikumpulkan
                  </span>
                ) : null}
              </div>

              <Link
                href={`/kelas/${course.slug}`}
                className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:underline"
              >
                Buka kelas
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Link>
            </article>
          );
        })}
      </div>
    </div>
  );
}
