import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CalendarDays,
  MapPin,
  Users,
} from "lucide-react";
import { ClassTabs } from "@/components/academic/class-tabs";
import {
  announcements,
  assignments,
  courseBySlug,
  currentCourses,
  discussionThreads,
  student,
} from "@/lib/student-data";

export const metadata = {
  title: "Detail Kelas",
  description: "Materi, tugas, presensi, diskusi, dan nilai kelas.",
};

export function generateStaticParams() {
  return currentCourses.map((course) => ({ slug: course.slug }));
}

const categoryStyles = {
  Wajib: "bg-mist-100 text-lilac-600",
  Pilihan: "bg-mint-100 text-brand-700",
  MKU: "bg-sun-100 text-brand-900",
} as const;

export default async function KelasDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = courseBySlug(slug);

  if (!course) {
    notFound();
  }

  const courseAssignments = assignments.filter(
    (assignment) => assignment.courseCode === course.code,
  );

  return (
    <div className="space-y-5 pb-4">
      <Link
        href="/kelas"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:underline"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Kembali ke Kelas
      </Link>

      <section className="card-soft p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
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
              <span className="rounded-pill bg-mint-100 px-2 py-0.5 text-xs font-semibold text-brand-900">
                {course.sks} SKS
              </span>
            </div>
            <h2 className="type-h1 mt-2 text-ink-900">{course.name}</h2>
            <p className="mt-1 text-sm text-ink-500">{course.lecturer}</p>
            <p className="type-body mt-2 max-w-2xl text-ink-500">
              {course.description}
            </p>
          </div>
          <div className="w-full shrink-0 rounded-2xl bg-surface-soft p-4 lg:w-64">
            <p className="text-xs text-ink-500">Progres materi</p>
            <p className="mt-1 font-display text-2xl font-extrabold text-ink-900">
              {course.progress}%
            </p>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-mist-100">
              <div
                className="h-full rounded-full bg-lilac-500"
                style={{ width: `${course.progress}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-ink-500">
              12 dari 14 pekan tersedia
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-4 text-sm text-ink-500">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="size-4" aria-hidden="true" />
            {course.day} {course.start}–{course.end}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="size-4" aria-hidden="true" />
            {course.room}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Users className="size-4" aria-hidden="true" />
            {course.enrolled}/{course.quota} peserta
          </span>
        </div>
      </section>

      <ClassTabs
        course={course}
        assignments={courseAssignments}
        discussions={discussionThreads}
        announcements={announcements}
        studentName={student.name}
      />
    </div>
  );
}
