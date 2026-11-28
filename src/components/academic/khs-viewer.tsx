"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import {
  gradePoints,
  type SemesterRecord,
} from "@/lib/student-data";

export function KhsViewer({
  records,
  gpa,
  totalSks,
  currentSks,
}: {
  records: SemesterRecord[];
  gpa: number;
  totalSks: number;
  currentSks: number;
}) {
  const [activeId, setActiveId] = useState(records[records.length - 1].id);
  const active = records.find((record) => record.id === activeId) ?? records[0];

  return (
    <div className="space-y-5">
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <article className="card-soft p-4">
          <p className="text-sm text-ink-500">IPK kumulatif</p>
          <p className="mt-1 font-display text-2xl font-extrabold text-ink-900">
            {gpa.toFixed(2)}
          </p>
          <p className="mt-1 text-xs text-ink-500">{totalSks} SKS lulus</p>
        </article>
        <article className="card-soft p-4">
          <p className="text-sm text-ink-500">IPS semester ini</p>
          <p className="mt-1 font-display text-2xl font-extrabold text-ink-900">
            {active.ips.toFixed(2)}
          </p>
          <p className="mt-1 text-xs text-ink-500">
            {active.label} · {active.term}
          </p>
        </article>
        <article className="card-soft bg-sun-100 p-4">
          <p className="text-sm text-brand-900">SKS semester berjalan</p>
          <p className="mt-1 font-display text-2xl font-extrabold text-ink-900">
            {currentSks}
          </p>
          <p className="mt-1 text-xs text-brand-900/80">
            Nilai belum final
          </p>
        </article>
      </section>

      <div
        role="tablist"
        aria-label="Pilih semester"
        className="flex flex-wrap gap-1.5"
      >
        {records.map((record) => {
          const isActive = record.id === active.id;
          return (
            <button
              key={record.id}
              type="button"
              role="tab"
              id={`tab-${record.id}`}
              aria-selected={isActive}
              aria-controls={`panel-${record.id}`}
              onClick={() => setActiveId(record.id)}
              className={cn(
                "shrink-0 rounded-pill px-3.5 py-2 text-xs font-semibold transition-colors",
                isActive
                  ? "bg-brand-700 text-cream-50"
                  : "bg-surface text-ink-700 shadow-card hover:bg-mist-100",
              )}
            >
              {record.label}
            </button>
          );
        })}
      </div>

      <section
        role="tabpanel"
        id={`panel-${active.id}`}
        aria-labelledby={`tab-${active.id}`}
        className="card-soft overflow-hidden"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-5 py-4">
          <div>
            <h3 className="type-h3 text-ink-900">
              {active.label} · {active.term}
            </h3>
            <p className="mt-0.5 text-xs text-ink-500">
              {active.courses.length} mata kuliah · {active.sks} SKS
            </p>
          </div>
          <span className="rounded-pill bg-mint-100 px-2.5 py-1 text-xs font-semibold text-brand-900">
            IPS {active.ips.toFixed(2)}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-0 text-left text-sm sm:min-w-[520px]">
            <caption className="sr-only">
              Nilai {active.label} semester {active.term}
            </caption>
            <thead className="bg-mist-50 text-xs uppercase tracking-wider text-ink-500">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold sm:px-5">
                  Mata kuliah
                </th>
                <th scope="col" className="px-2 py-3 text-center font-semibold sm:px-3">
                  SKS
                </th>
                <th scope="col" className="px-2 py-3 text-center font-semibold sm:px-3">
                  Nilai
                </th>
                <th scope="col" className="hidden px-4 py-3 text-right font-semibold sm:table-cell sm:px-5">
                  Mutu
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {active.courses.map((course) => (
                <tr key={course.code} className="hover:bg-mist-50">
                  <th scope="row" className="px-4 py-3 font-normal sm:px-5">
                    <span className="block font-semibold text-ink-900">
                      {course.name}
                    </span>
                    <span className="block text-xs text-ink-500">
                      {course.code}
                    </span>
                  </th>
                  <td className="px-2 py-3 text-center tabular-nums text-ink-700 sm:px-3">
                    {course.sks}
                  </td>
                  <td className="px-2 py-3 text-center sm:px-3">
                    <span className="inline-flex min-w-8 justify-center rounded-pill bg-surface-soft px-2 py-0.5 text-xs font-bold text-ink-900">
                      {course.grade}
                    </span>
                  </td>
                  <td className="hidden px-4 py-3 text-right tabular-nums text-ink-700 sm:table-cell sm:px-5">
                    {(gradePoints[course.grade] * course.sks).toFixed(1)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot className="border-t border-line bg-surface-soft">
              <tr>
                <th scope="row" className="px-4 py-3 text-left font-semibold text-ink-900 sm:px-5">
                  Total
                </th>
                <td className="px-2 py-3 text-center font-semibold tabular-nums text-ink-900 sm:px-3">
                  {active.sks}
                </td>
                <td className="px-2 py-3 text-center text-xs text-ink-500 sm:px-3">
                  IPS
                </td>
                <td className="hidden px-4 py-3 text-right font-semibold tabular-nums text-ink-900 sm:table-cell sm:px-5">
                  {active.ips.toFixed(2)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </section>

      <p className="text-xs text-ink-500">
        Nilai semester berjalan baru ditampilkan setelah dosen menutup
        penilaian. Data pada halaman ini sintetis.
      </p>
    </div>
  );
}
