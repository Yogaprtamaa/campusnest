import Link from "next/link";
import { ArrowLeft, GraduationCap, ScrollText, Star } from "lucide-react";
import { StatTile } from "@/components/academic/stat-tile";
import {
  gradePoints,
  semesterRecords,
  student,
} from "@/lib/student-data";

export const metadata = {
  title: "Transkrip Nilai",
  description: "Rekap nilai seluruh semester dan predikat kelulusan.",
};

export default function TranskripPage() {
  const totalPoints = semesterRecords.reduce(
    (total, record) =>
      total +
      record.courses.reduce(
        (sum, course) => sum + gradePoints[course.grade] * course.sks,
        0,
      ),
    0,
  );
  const totalSks = semesterRecords.reduce(
    (total, record) => total + record.sks,
    0,
  );
  const ipk = totalPoints / totalSks;
  const predikat =
    ipk >= 3.5 ? "Sangat Memuaskan" : ipk >= 3 ? "Memuaskan" : "Cukup";

  return (
    <div className="space-y-5 pb-4">
      <Link
        href="/akademik"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:underline"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Kembali ke Akademik
      </Link>

      <div>
        <p className="type-eyebrow text-brand-700">Rekap akademik</p>
        <h2 className="type-h1 mt-1 text-ink-900">Transkrip Nilai</h2>
        <p className="type-body mt-2 max-w-2xl text-ink-500">
          {student.name} · {student.nim} · {student.program}. Total{" "}
          {totalSks} SKS lulus dari {semesterRecords.length} semester.
        </p>
      </div>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatTile
          icon={GraduationCap}
          label="IPK kumulatif"
          value={ipk.toFixed(2)}
          hint={`${totalSks} SKS lulus`}
          tone="mint"
        />
        <StatTile
          icon={Star}
          label="Predikat"
          value={predikat}
          hint="Berdasarkan skala 4,00"
          tone="sun"
        />
        <StatTile
          icon={ScrollText}
          label="Mata kuliah lulus"
          value={String(
            semesterRecords.reduce(
              (total, record) => total + record.courses.length,
              0,
            ),
          )}
          hint={`${semesterRecords.length} semester`}
          tone="mist"
        />
      </section>

      <div className="space-y-5">
        {semesterRecords.map((record) => (
          <section key={record.id} className="card-soft overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-5 py-4">
              <div>
                <h3 className="type-h3 text-ink-900">
                  {record.label} · {record.term}
                </h3>
                <p className="mt-0.5 text-xs text-ink-500">
                  {record.sks} SKS · {record.courses.length} mata kuliah
                </p>
              </div>
              <span className="rounded-pill bg-mint-100 px-2.5 py-1 text-xs font-semibold text-brand-900">
                IPS {record.ips.toFixed(2)}
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-0 text-left text-sm sm:min-w-[520px]">
                <caption className="sr-only">
                  Transkrip {record.label} semester {record.term}
                </caption>
                <thead className="bg-mist-50 text-xs uppercase tracking-wider text-ink-500">
                  <tr>
                    <th scope="col" className="px-4 py-2.5 font-semibold sm:px-5">
                      Mata kuliah
                    </th>
                    <th
                      scope="col"
                      className="px-2 py-2.5 text-center font-semibold sm:px-3"
                    >
                      SKS
                    </th>
                    <th
                      scope="col"
                      className="px-2 py-2.5 text-center font-semibold sm:px-3"
                    >
                      Nilai
                    </th>
                    <th
                      scope="col"
                      className="hidden px-4 py-2.5 text-right font-semibold sm:table-cell sm:px-5"
                    >
                      Mutu
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {record.courses.map((course) => (
                    <tr key={course.code} className="hover:bg-mist-50">
                      <th scope="row" className="px-4 py-2.5 font-normal sm:px-5">
                        <span className="block font-semibold text-ink-900">
                          {course.name}
                        </span>
                        <span className="block text-xs text-ink-500">
                          {course.code}
                        </span>
                      </th>
                      <td className="px-2 py-2.5 text-center tabular-nums text-ink-700 sm:px-3">
                        {course.sks}
                      </td>
                      <td className="px-2 py-2.5 text-center sm:px-3">
                        <span className="inline-flex min-w-8 justify-center rounded-pill bg-surface-soft px-2 py-0.5 text-xs font-bold text-ink-900">
                          {course.grade}
                        </span>
                      </td>
                      <td className="hidden px-4 py-2.5 text-right tabular-nums text-ink-700 sm:table-cell sm:px-5">
                        {(gradePoints[course.grade] * course.sks).toFixed(1)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}
      </div>

      <section className="card-soft flex flex-wrap items-center justify-between gap-4 p-5">
        <div>
          <p className="text-sm text-ink-500">Total SKS lulus</p>
          <p className="font-display text-2xl font-extrabold text-ink-900">
            {totalSks} SKS
          </p>
        </div>
        <div>
          <p className="text-sm text-ink-500">Total mutu</p>
          <p className="font-display text-2xl font-extrabold text-ink-900">
            {totalPoints.toFixed(1)}
          </p>
        </div>
        <div>
          <p className="text-sm text-ink-500">IPK</p>
          <p className="font-display text-2xl font-extrabold text-brand-700">
            {ipk.toFixed(2)}
          </p>
        </div>
        <div>
          <p className="text-sm text-ink-500">Predikat</p>
          <p className="font-display text-lg font-bold text-ink-900">
            {predikat}
          </p>
        </div>
      </section>

      <p className="text-xs text-ink-500">
        Transkrip ini adalah data demo untuk prototipe, bukan dokumen resmi.
      </p>
    </div>
  );
}
