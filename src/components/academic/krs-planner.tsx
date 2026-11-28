"use client";

import { useMemo, useState } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Lock,
  Plus,
  Users,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import type { Course } from "@/lib/student-data";

const categories = ["Semua", "Wajib", "Pilihan", "MKU"] as const;
type CategoryFilter = (typeof categories)[number];

const categoryStyles: Record<Course["category"], string> = {
  Wajib: "bg-mist-100 text-lilac-600",
  Pilihan: "bg-mint-100 text-brand-700",
  MKU: "bg-sun-100 text-brand-900",
};

function timeValue(time: string) {
  return Number(time.replace(".", ""));
}

function overlaps(a: Course, b: Course) {
  return (
    a.day === b.day &&
    timeValue(a.start) < timeValue(b.end) &&
    timeValue(b.start) < timeValue(a.end)
  );
}

type Message = { tone: "error" | "success"; text: string };

export function KrsPlanner({
  courses,
  completedCodes,
  maxSks,
  advisor,
  periodEnd,
}: {
  courses: Course[];
  completedCodes: string[];
  maxSks: number;
  advisor: string;
  periodEnd: string;
}) {
  const [selected, setSelected] = useState<string[]>(() =>
    courses.filter((course) => course.selected).map((course) => course.code),
  );
  const [status, setStatus] = useState<"draft" | "submitted">("draft");
  const [message, setMessage] = useState<Message | null>(null);
  const [filter, setFilter] = useState<CategoryFilter>("Semua");

  const completed = useMemo(() => new Set(completedCodes), [completedCodes]);
  const selectedCourses = useMemo(
    () => courses.filter((course) => selected.includes(course.code)),
    [courses, selected],
  );
  const totalSks = selectedCourses.reduce(
    (total, course) => total + course.sks,
    0,
  );
  const locked = status === "submitted";

  const conflicts = useMemo(() => {
    const pairs: string[] = [];
    for (let i = 0; i < selectedCourses.length; i += 1) {
      for (let j = i + 1; j < selectedCourses.length; j += 1) {
        if (overlaps(selectedCourses[i], selectedCourses[j])) {
          pairs.push(
            `${selectedCourses[i].code} dan ${selectedCourses[j].code}`,
          );
        }
      }
    }
    return pairs;
  }, [selectedCourses]);

  const unmetPrereqs = selectedCourses.flatMap((course) =>
    course.prerequisites.filter((code) => !completed.has(code)),
  );

  const overLimit = totalSks > maxSks;
  const underMinimum = totalSks < 12;
  const isValid =
    !overLimit && !underMinimum && conflicts.length === 0 && unmetPrereqs.length === 0;

  function addCourse(course: Course) {
    if (locked || selected.includes(course.code)) return;

    if (course.enrolled >= course.quota) {
      setMessage({
        tone: "error",
        text: `Kuota ${course.name} penuh (${course.enrolled}/${course.quota}).`,
      });
      return;
    }

    const missing = course.prerequisites.filter((code) => !completed.has(code));
    if (missing.length > 0) {
      setMessage({
        tone: "error",
        text: `${course.name} butuh prasyarat ${missing.join(", ")} yang belum lulus.`,
      });
      return;
    }

    if (totalSks + course.sks > maxSks) {
      setMessage({
        tone: "error",
        text: `Menambah ${course.name} membuat total ${totalSks + course.sks} SKS, melebihi batas ${maxSks} SKS.`,
      });
      return;
    }

    const conflict = selectedCourses.find((item) => overlaps(item, course));
    if (conflict) {
      setMessage({
        tone: "error",
        text: `${course.name} bentrok dengan ${conflict.name} (${conflict.day} ${conflict.start}–${conflict.end}).`,
      });
      return;
    }

    setSelected((current) => [...current, course.code]);
    setMessage({
      tone: "success",
      text: `${course.name} ditambahkan. Total ${totalSks + course.sks} SKS.`,
    });
  }

  function removeCourse(course: Course) {
    if (locked) return;
    setSelected((current) => current.filter((code) => code !== course.code));
    setMessage({
      tone: "success",
      text: `${course.name} dihapus dari draf KRS.`,
    });
  }

  function submit() {
    if (!isValid) {
      setMessage({
        tone: "error",
        text: "Periksa validasi KRS sebelum mengajukan.",
      });
      return;
    }
    setStatus("submitted");
    setMessage({
      tone: "success",
      text: `KRS ${totalSks} SKS diajukan ke ${advisor}. Status menunggu validasi dosen PA.`,
    });
  }

  function reopen() {
    setStatus("draft");
    setMessage({
      tone: "success",
      text: "KRS dibuka kembali sebagai draf. Perubahan belum dikirim ke dosen PA.",
    });
  }

  const visibleCourses = courses.filter(
    (course) => filter === "Semua" || course.category === filter,
  );

  return (
    <div className="space-y-5">
      <article className="card-soft p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="type-eyebrow text-brand-700">
              KRS · Ganjil 2026/2027
            </p>
            <h2 className="type-h3 mt-1 text-ink-900">
              {totalSks} SKS dalam draf
            </h2>
            <p className="mt-1 text-sm text-ink-500">
              Batas {maxSks} SKS · minimal 12 SKS · ditutup {periodEnd}
            </p>
          </div>
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-pill px-2.5 py-1 text-xs font-semibold",
              locked
                ? "bg-mint-100 text-brand-900"
                : "bg-sun-100 text-brand-900",
            )}
          >
            {locked ? (
              <CheckCircle2 className="size-3.5" aria-hidden="true" />
            ) : (
              <Clock className="size-3.5" aria-hidden="true" />
            )}
            {locked ? "Menunggu validasi" : "Draf"}
          </span>
        </div>

        <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-mist-100">
          <div
            className={cn(
              "h-full rounded-full transition-[width]",
              overLimit ? "bg-action" : "bg-lilac-500",
            )}
            style={{ width: `${Math.min((totalSks / maxSks) * 100, 100)}%` }}
          />
        </div>
        <div className="mt-2 flex items-center justify-between text-xs text-ink-500">
          <span>{totalSks} SKS dipilih</span>
          <span>Sisa {Math.max(maxSks - totalSks, 0)} SKS</span>
        </div>
      </article>

      {message ? (
        <div
          role={message.tone === "error" ? "alert" : "status"}
          aria-live="polite"
          className={cn(
            "flex items-start gap-2 rounded-2xl border px-4 py-3 text-sm",
            message.tone === "error"
              ? "border-action/25 bg-peach-100 text-ink-900"
              : "border-brand-500/25 bg-mint-50 text-ink-900",
          )}
        >
          {message.tone === "error" ? (
            <AlertCircle
              className="mt-0.5 size-4 shrink-0 text-action-hover"
              aria-hidden="true"
            />
          ) : (
            <CheckCircle2
              className="mt-0.5 size-4 shrink-0 text-brand-700"
              aria-hidden="true"
            />
          )}
          {message.text}
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
        <article className="card-soft p-5">
          <div className="flex items-center justify-between gap-3">
            <h3 className="type-h3 text-ink-900">Mata kuliah dipilih</h3>
            <span className="rounded-pill bg-mist-50 px-2.5 py-1 text-xs font-semibold tabular-nums text-ink-700">
              {selectedCourses.length} mata kuliah
            </span>
          </div>

          {selectedCourses.length === 0 ? (
            <p className="mt-4 rounded-2xl border border-dashed border-line bg-surface-soft px-4 py-6 text-center text-sm text-ink-500">
              Belum ada mata kuliah. Tambahkan dari daftar di bawah.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-line">
              {selectedCourses.map((course) => (
                <li
                  key={course.code}
                  className="flex items-start justify-between gap-3 py-3"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-semibold text-ink-500">
                        {course.code}
                      </span>
                      <span
                        className={cn(
                          "rounded-pill px-2 py-0.5 text-xs font-semibold",
                          categoryStyles[course.category],
                        )}
                      >
                        {course.category}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-ink-900">
                      {course.name}
                    </p>
                    <p className="mt-0.5 text-xs text-ink-500">
                      {course.day} {course.start}–{course.end} · {course.room}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <span className="rounded-pill bg-surface-soft px-2 py-0.5 text-xs font-semibold tabular-nums text-ink-700">
                      {course.sks} SKS
                    </span>
                    <button
                      type="button"
                      onClick={() => removeCourse(course)}
                      disabled={locked}
                      aria-label={`Hapus ${course.name} dari KRS`}
                      className="grid size-8 place-items-center rounded-full text-ink-500 transition-colors hover:bg-peach-100 hover:text-action-hover disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <X className="size-4" aria-hidden="true" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </article>

        <aside className="min-w-0 space-y-5">
          <article className="card-soft p-5">
            <h3 className="type-h3 text-ink-900">Validasi</h3>
            <ul className="mt-3 space-y-2.5">
              <ValidationRow
                ok={!overLimit}
                label={`Maksimal ${maxSks} SKS`}
                note={`${totalSks} SKS dipilih`}
              />
              <ValidationRow
                ok={!underMinimum}
                label="Minimal 12 SKS"
                note={`${totalSks} SKS`}
              />
              <ValidationRow
                ok={conflicts.length === 0}
                label="Tidak ada bentrok jadwal"
                note={conflicts[0] ?? "Jadwal aman"}
              />
              <ValidationRow
                ok={unmetPrereqs.length === 0}
                label="Prasyarat terpenuhi"
                note={unmetPrereqs[0] ?? "Semua prasyarat lulus"}
              />
            </ul>

            {locked ? (
              <div className="mt-4 space-y-2">
                <p className="flex items-center gap-2 rounded-2xl bg-mint-50 px-3 py-2 text-xs text-ink-700">
                  <Lock className="size-3.5 shrink-0" aria-hidden="true" />
                  Dikirim ke {advisor}. KRS terkunci sampai validasi.
                </p>
                <Button
                  type="button"
                  variant="secondary"
                  className="w-full"
                  onClick={reopen}
                >
                  Buka draf lagi
                </Button>
              </div>
            ) : (
              <Button
                type="button"
                className="mt-4 w-full"
                onClick={submit}
                disabled={!isValid}
              >
                Ajukan KRS ke dosen PA
              </Button>
            )}
            {!isValid && !locked ? (
              <p className="mt-2 text-xs text-action-hover">
                Perbaiki validasi di atas sebelum mengajukan.
              </p>
            ) : null}
            <p className="mt-2 text-xs text-ink-500">
              Status pengajuan hanya tersimpan selama halaman ini terbuka.
            </p>
          </article>

          <article className="card-soft bg-mist-50 p-5">
            <p className="type-eyebrow text-brand-700">Dosen PA</p>
            <h3 className="mt-2 font-display text-lg font-bold text-ink-900">
              {advisor}
            </h3>
            <p className="mt-1 text-sm text-ink-500">
              Konsultasi Senin–Rabu, 14.00–16.00 di Ruang 2.04.
            </p>
          </article>
        </aside>
      </div>

      <section className="card-soft p-5" aria-labelledby="krs-tersedia">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 id="krs-tersedia" className="type-h3 text-ink-900">
              Mata kuliah tersedia
            </h3>
            <p className="mt-1 text-sm text-ink-500">
              {courses.length} mata kuliah · {totalSks} dari {maxSks} SKS
              terpakai
            </p>
          </div>
          <div
            role="group"
            aria-label="Filter kategori mata kuliah"
            className="flex flex-wrap gap-1.5"
          >
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setFilter(category)}
                aria-pressed={filter === category}
                className={cn(
                  "rounded-pill px-3 py-1.5 text-xs font-semibold transition-colors",
                  filter === category
                    ? "bg-brand-700 text-cream-50"
                    : "bg-surface-soft text-ink-700 hover:bg-mist-100",
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {visibleCourses.map((course) => {
            const isSelected = selected.includes(course.code);
            const isFull = course.enrolled >= course.quota;
            const missing = course.prerequisites.filter(
              (code) => !completed.has(code),
            );
            const conflict = selectedCourses.find(
              (item) => item.code !== course.code && overlaps(item, course),
            );

            return (
              <article
                key={course.code}
                className={cn(
                  "flex min-w-0 flex-col rounded-2xl border p-4",
                  isSelected
                    ? "border-brand-500/40 bg-mint-50"
                    : "border-line bg-surface-soft",
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-ink-500">
                      {course.code}
                    </p>
                    <h4 className="mt-0.5 font-display text-sm font-bold text-ink-900">
                      {course.name}
                    </h4>
                  </div>
                  <span
                    className={cn(
                      "shrink-0 rounded-pill px-2 py-0.5 text-xs font-semibold",
                      categoryStyles[course.category],
                    )}
                  >
                    {course.category}
                  </span>
                </div>

                <p className="mt-2 text-xs text-ink-500">{course.lecturer}</p>
                <p className="mt-1 text-xs text-ink-500">
                  {course.day} {course.start}–{course.end} · {course.room}
                </p>
                {course.prerequisites.length > 0 ? (
                  <p className="mt-1 text-xs text-ink-500">
                    Prasyarat: {course.prerequisites.join(", ")}
                  </p>
                ) : null}

                <div className="mt-auto pt-3">
                  <div className="flex items-center justify-between gap-2 text-xs text-ink-500">
                    <span className="inline-flex items-center gap-1">
                      <Users className="size-3.5" aria-hidden="true" />
                      {course.enrolled}/{course.quota}
                    </span>
                    <span className="font-semibold tabular-nums text-ink-700">
                      {course.sks} SKS
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-mist-100">
                    <div
                      className={cn(
                        "h-full rounded-full",
                        isFull ? "bg-action" : "bg-brand-500",
                      )}
                      style={{
                        width: `${Math.min((course.enrolled / course.quota) * 100, 100)}%`,
                      }}
                    />
                  </div>

                  {isSelected ? (
                    <span className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-pill bg-brand-100 px-3 py-2 text-xs font-semibold text-brand-900">
                      <Check className="size-3.5" aria-hidden="true" />
                      Sudah dipilih
                    </span>
                  ) : (
                    <Button
                      type="button"
                      size="sm"
                      variant="secondary"
                      className="mt-3 w-full"
                      onClick={() => addCourse(course)}
                      disabled={locked}
                    >
                      <Plus className="size-4" aria-hidden="true" />
                      Tambah
                    </Button>
                  )}

                  {isFull ? (
                    <p className="mt-2 text-xs font-semibold text-action-hover">
                      Kuota penuh
                    </p>
                  ) : null}
                  {missing.length > 0 ? (
                    <p className="mt-2 text-xs font-semibold text-action-hover">
                      Prasyarat belum lulus: {missing.join(", ")}
                    </p>
                  ) : null}
                  {conflict && !isSelected ? (
                    <p className="mt-2 text-xs font-semibold text-action-hover">
                      Bentrok dengan {conflict.code} ({conflict.day}{" "}
                      {conflict.start}–{conflict.end})
                    </p>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function ValidationRow({
  ok,
  label,
  note,
}: {
  ok: boolean;
  label: string;
  note: string;
}) {
  return (
    <li className="flex items-start gap-2.5">
      <span
        className={cn(
          "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full",
          ok ? "bg-brand-100 text-brand-700" : "bg-peach-100 text-action-hover",
        )}
      >
        {ok ? (
          <Check className="size-3" strokeWidth={3} aria-hidden="true" />
        ) : (
          <AlertCircle className="size-3" strokeWidth={2.5} aria-hidden="true" />
        )}
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-medium text-ink-900">{label}</span>
        <span className="block text-xs text-ink-500">{note}</span>
      </span>
    </li>
  );
}
