"use client";

import { useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Clock,
  FileText,
  MessageSquare,
  PlayCircle,
  Send,
  Upload,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import type { Assignment, Course } from "@/lib/student-data";

type Discussion = {
  id: string;
  author: string;
  role: string;
  time: string;
  title: string;
  body: string;
  replies: number;
};

type Announcement = {
  id: string;
  title: string;
  source: string;
  date: string;
  body: string;
};

const tabs = [
  "Ringkasan",
  "Materi",
  "Tugas",
  "Presensi",
  "Diskusi",
  "Nilai",
] as const;
type Tab = (typeof tabs)[number];

const materials = [
  {
    id: "m-01",
    title: "Slide pertemuan 12 · Studi kasus",
    type: "PDF",
    size: "2,4 MB",
    date: "24 Nov 2026",
  },
  {
    id: "m-02",
    title: "Rekaman kelas pertemuan 12",
    type: "Video",
    size: "184 MB",
    date: "23 Nov 2026",
  },
  {
    id: "m-03",
    title: "Catatan diskusi pekan 11",
    type: "Dokumen",
    size: "860 KB",
    date: "20 Nov 2026",
  },
  {
    id: "m-04",
    title: "Template laporan tugas",
    type: "DOCX",
    size: "120 KB",
    date: "18 Nov 2026",
  },
  {
    id: "m-05",
    title: "Referensi tambahan pekan 11",
    type: "PDF",
    size: "1,1 MB",
    date: "15 Nov 2026",
  },
];

const sessionTopics = [
  "Pengantar dan kontrak kuliah",
  "Tinjauan konsep inti",
  "Latihan terbimbing",
  "Studi kasus 1",
  "Konsep lanjutan",
  "Studi kasus 2",
  "Ujian Tengah Semester",
  "Pembahasan UTS",
  "Topik terapan",
  "Kerja kelompok",
  "Presentasi 1",
  "Presentasi 2",
  "Review materi",
  "Persiapan UAS",
];

const assignmentMeta = {
  pending: {
    label: "Belum dikumpulkan",
    className: "bg-sun-100 text-brand-900",
    icon: Clock,
  },
  submitted: {
    label: "Sudah dikumpulkan",
    className: "bg-mist-100 text-lilac-600",
    icon: Upload,
  },
  graded: {
    label: "Sudah dinilai",
    className: "bg-mint-100 text-brand-700",
    icon: CheckCircle2,
  },
  overdue: {
    label: "Terlambat",
    className: "bg-peach-100 text-action-hover",
    icon: AlertCircle,
  },
} as const;

const attendanceMeta = {
  hadir: {
    label: "Hadir",
    letter: "H",
    className: "border-brand-500/30 bg-mint-100 text-brand-900",
  },
  izin: {
    label: "Izin",
    letter: "I",
    className: "border-accent-yellow/60 bg-sun-100 text-brand-900",
  },
  alfa: {
    label: "Alfa",
    letter: "A",
    className: "border-action/25 bg-peach-100 text-action-hover",
  },
  belum: {
    label: "Belum",
    letter: "–",
    className: "border-dashed border-line bg-surface-soft text-ink-500",
  },
} as const;

type AttendanceStatus = keyof typeof attendanceMeta;

export function ClassTabs({
  course,
  assignments,
  discussions,
  announcements,
  studentName,
}: {
  course: Course;
  assignments: Assignment[];
  discussions: Discussion[];
  announcements: Announcement[];
  studentName: string;
}) {
  const [active, setActive] = useState<Tab>("Ringkasan");
  const [items, setItems] = useState(assignments);
  const [threads, setThreads] = useState(discussions);
  const [notice, setNotice] = useState<string | null>(null);
  const [threadTitle, setThreadTitle] = useState("");
  const [threadBody, setThreadBody] = useState("");

  const attendance = Array.from(
    { length: 14 },
    (_, index): AttendanceStatus => {
      if (index >= course.totalSessions) return "belum";
      if (index < course.attended) return "hadir";
      if (index === course.attended) return "izin";
      return "alfa";
    },
  );

  const done = items.filter(
    (item) => item.status === "graded" || item.status === "submitted",
  ).length;

  const baseScore = 78 + (Number(course.code.slice(-1)) % 4) * 2;
  const components = [
    { label: "Tugas", weight: 25, score: baseScore + 6 },
    { label: "Kuis", weight: 15, score: baseScore + 2 },
    { label: "UTS", weight: 25, score: baseScore - 2 },
    { label: "UAS", weight: 35, score: null },
  ];
  const earned = components.reduce(
    (total, component) =>
      total + (component.score === null ? 0 : (component.weight * component.score) / 100),
    0,
  );

  function submitAssignment(id: string) {
    setItems((current) =>
      current.map((item) =>
        item.id === id ? { ...item, status: "submitted" as const } : item,
      ),
    );
    setNotice("Tugas dikumpulkan. Data hanya tersimpan di prototipe.");
  }

  function sendDiscussion() {
    const title = threadTitle.trim();
    const body = threadBody.trim();
    if (!title || !body) {
      setNotice("Isi judul dan pesan diskusi terlebih dahulu.");
      return;
    }
    setThreads((current) => [
      {
        id: `d-${Date.now()}`,
        author: studentName,
        role: "Mahasiswa",
        time: "Baru saja",
        title,
        body,
        replies: 0,
      },
      ...current,
    ]);
    setThreadTitle("");
    setThreadBody("");
    setNotice("Diskusi terkirim. Data hanya tersimpan di prototipe.");
  }

  return (
    <div className="space-y-5">
      <div
        role="tablist"
        aria-label="Bagian kelas"
        className="no-scrollbar -mx-4 flex gap-1.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0 sm:pb-0"
      >
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            role="tab"
            id={`tab-${tab}`}
            aria-selected={active === tab}
            aria-controls={`panel-${tab}`}
            onClick={() => {
              setActive(tab);
              setNotice(null);
            }}
            className={cn(
              "min-h-10 shrink-0 rounded-pill px-4 py-2 text-xs font-semibold transition-colors",
              active === tab
                ? "bg-brand-600 text-white"
                : "border border-border bg-surface text-ink-700 shadow-card hover:bg-brand-100 hover:text-brand-600",
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      {notice ? (
        <div
          role="status"
          className="rounded-2xl border border-brand-500/25 bg-mint-50 px-4 py-3 text-sm text-ink-900"
        >
          {notice}
        </div>
      ) : null}

      <section
        role="tabpanel"
        id={`panel-${active}`}
        aria-labelledby={`tab-${active}`}
        className="min-w-0"
      >
        {active === "Ringkasan" ? (
          <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
            <div className="min-w-0 space-y-5">
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-4">
                <SummaryStat
                  icon={BookOpen}
                  label="Progres materi"
                  value={`${course.progress}%`}
                  hint="12 dari 14 pekan"
                />
                <SummaryStat
                  icon={Users}
                  label="Presensi"
                  value={`${course.attended}/${course.totalSessions}`}
                  hint={`${Math.round((course.attended / course.totalSessions) * 100)}% kehadiran`}
                />
                <SummaryStat
                  icon={CheckCircle2}
                  label="Tugas selesai"
                  value={`${done}/${items.length}`}
                  hint={`${items.length - done} belum selesai`}
                />
              </div>

              <article className="card-soft p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="type-eyebrow text-brand-700">
                      Sesi berikutnya
                    </p>
                    <h3 className="type-h3 mt-1 text-ink-900">
                      Pekan 13 · Review materi
                    </h3>
                    <p className="mt-1 text-sm text-ink-500">
                      {course.day}, {course.start}–{course.end} · {course.room}
                    </p>
                  </div>
                  <span className="rounded-pill bg-sun-100 px-2.5 py-1 text-xs font-semibold text-brand-900">
                    {course.lecturer}
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="rounded-pill bg-mist-50 px-3 py-1.5 text-xs font-semibold text-ink-700">
                    Tatap muka
                  </span>
                  <span className="rounded-pill bg-mist-50 px-3 py-1.5 text-xs font-semibold text-ink-700">
                    Presensi QR
                  </span>
                  <span className="rounded-pill bg-mist-50 px-3 py-1.5 text-xs font-semibold text-ink-700">
                    Diskusi kelas
                  </span>
                </div>
              </article>

              <article className="card-soft p-5">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="type-h3 text-ink-900">Materi terbaru</h3>
                  <button
                    type="button"
                    onClick={() => setActive("Materi")}
                    className="text-sm font-semibold text-brand-700 hover:underline"
                  >
                    Semua materi
                  </button>
                </div>
                <ul className="mt-3 divide-y divide-line">
                  {materials.slice(0, 3).map((material) => (
                    <li
                      key={material.id}
                      className="flex items-center gap-3 py-3"
                    >
                      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-mist-50 text-lilac-600">
                        {material.type === "Video" ? (
                          <PlayCircle
                            className="size-4"
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                        ) : (
                          <FileText
                            className="size-4"
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                        )}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-ink-900">
                          {material.title}
                        </p>
                        <p className="text-xs text-ink-500">
                          {material.type} · {material.size} · {material.date}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </article>
            </div>

            <aside className="min-w-0 space-y-5">
              <article className="card-soft p-5">
                <h3 className="type-h3 text-ink-900">Pengumuman kelas</h3>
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

              <article className="card-soft bg-mist-50 p-5">
                <p className="type-eyebrow text-brand-700">Dosen pengampu</p>
                <h3 className="mt-2 font-display text-lg font-bold text-ink-900">
                  {course.lecturer}
                </h3>
                <p className="mt-1 text-sm text-ink-500">
                  Jadwal konsultasi menyusul di pengumuman kelas.
                </p>
                <button
                  type="button"
                  onClick={() => setActive("Diskusi")}
                  className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:underline"
                >
                  Tanya di diskusi
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </button>
              </article>
            </aside>
          </div>
        ) : null}

        {active === "Materi" ? (
          <article className="card-soft p-5">
            <h3 className="type-h3 text-ink-900">Materi kelas</h3>
            <p className="mt-1 text-sm text-ink-500">
              {materials.length} berkas · diurutkan dari yang terbaru.
            </p>
            <ul className="mt-4 divide-y divide-line">
              {materials.map((material) => (
                <li
                  key={material.id}
                  className="flex flex-wrap items-center gap-3 py-3"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-mist-50 text-lilac-600">
                    {material.type === "Video" ? (
                      <PlayCircle
                        className="size-5"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    ) : (
                      <FileText
                        className="size-5"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-ink-900">
                      {material.title}
                    </p>
                    <p className="text-xs text-ink-500">
                      {material.type} · {material.size} · {material.date}
                    </p>
                  </div>
                  <span className="rounded-pill bg-surface-soft px-2.5 py-1 text-xs font-semibold text-ink-700">
                    Unduh
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-ink-500">
              Tombol unduh hanya penanda prototipe; berkas belum tersedia.
            </p>
          </article>
        ) : null}

        {active === "Tugas" ? (
          <article className="card-soft p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="type-h3 text-ink-900">Tugas</h3>
              <span className="rounded-pill bg-sun-100 px-2.5 py-1 text-xs font-semibold text-brand-900">
                {items.filter((item) => item.status === "pending").length} belum
                dikumpulkan
              </span>
            </div>

            {items.length === 0 ? (
              <p className="mt-4 rounded-2xl border border-dashed border-line bg-surface-soft px-4 py-6 text-center text-sm text-ink-500">
                Belum ada tugas untuk kelas ini.
              </p>
            ) : (
              <ul className="mt-4 space-y-3">
                {items.map((assignment) => {
                  const meta = assignmentMeta[assignment.status];
                  const Icon = meta.icon;
                  return (
                    <li
                      key={assignment.id}
                      className="rounded-2xl border border-line bg-surface-soft p-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h4 className="text-sm font-semibold text-ink-900">
                            {assignment.title}
                          </h4>
                          <p className="mt-1 text-xs text-ink-500">
                            {assignment.type} · Tenggat {assignment.dueLabel}
                          </p>
                        </div>
                        <span
                          className={cn(
                            "inline-flex shrink-0 items-center gap-1 rounded-pill px-2.5 py-1 text-xs font-semibold",
                            meta.className,
                          )}
                        >
                          <Icon className="size-3.5" aria-hidden="true" />
                          {meta.label}
                        </span>
                      </div>
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                        {assignment.score !== undefined ? (
                          <span className="text-sm text-ink-500">
                            Nilai{" "}
                            <span className="font-display text-lg font-bold text-ink-900">
                              {assignment.score}
                            </span>
                          </span>
                        ) : (
                          <span className="text-xs text-ink-500">
                            Bobot tugas dihitung ke nilai akhir.
                          </span>
                        )}
                        {assignment.status === "pending" ? (
                          <Button
                            type="button"
                            size="sm"
                            variant="secondary"
                            onClick={() => submitAssignment(assignment.id)}
                          >
                            <Upload className="size-4" aria-hidden="true" />
                            Kumpulkan
                          </Button>
                        ) : null}
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </article>
        ) : null}

        {active === "Presensi" ? (
          <article className="card-soft p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="type-h3 text-ink-900">Presensi 14 pekan</h3>
                <p className="mt-1 text-sm text-ink-500">
                  {course.attended} hadir dari {course.totalSessions} sesi
                  berjalan.
                </p>
              </div>
              <span className="rounded-pill bg-mint-100 px-2.5 py-1 text-xs font-semibold text-brand-900">
                {Math.round((course.attended / course.totalSessions) * 100)}%
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {attendance.map((status, index) => {
                const meta = attendanceMeta[status];
                return (
                  <div
                    key={index}
                    className={cn(
                      "flex items-center gap-3 rounded-2xl border px-3 py-2.5",
                      meta.className,
                    )}
                  >
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-surface/70 text-xs font-bold">
                      {meta.letter}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold">
                        Pekan {index + 1}
                      </p>
                      <p className="truncate text-xs opacity-80">
                        {sessionTopics[index]}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <ul className="mt-4 flex flex-wrap gap-3 text-xs text-ink-500">
              {(["hadir", "izin", "alfa", "belum"] as AttendanceStatus[]).map(
                (status) => (
                  <li key={status} className="inline-flex items-center gap-1.5">
                    <span
                      className={cn(
                        "grid size-5 place-items-center rounded-full border text-xs font-bold",
                        attendanceMeta[status].className,
                      )}
                    >
                      {attendanceMeta[status].letter}
                    </span>
                    {attendanceMeta[status].label}
                  </li>
                ),
              )}
            </ul>
          </article>
        ) : null}

        {active === "Diskusi" ? (
          <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
            <article className="card-soft p-5">
              <h3 className="type-h3 text-ink-900">Forum kelas</h3>
              <ul className="mt-4 space-y-3">
                {threads.map((thread) => (
                  <li
                    key={thread.id}
                    className="rounded-2xl border border-line bg-surface-soft p-4"
                  >
                    <div className="flex items-start gap-3">
                      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-mist-100 text-xs font-bold text-lilac-600">
                        {thread.author
                          .split(" ")
                          .map((part) => part[0])
                          .slice(0, 2)
                          .join("")}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs text-ink-500">
                          {thread.author} · {thread.time}
                        </p>
                        <h4 className="mt-0.5 text-sm font-semibold text-ink-900">
                          {thread.title}
                        </h4>
                        <p className="mt-1 text-sm text-ink-700">
                          {thread.body}
                        </p>
                        <p className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-brand-700">
                          <MessageSquare
                            className="size-3.5"
                            aria-hidden="true"
                          />
                          {thread.replies} balasan
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </article>

            <aside className="card-soft h-fit p-5">
              <h3 className="type-h3 text-ink-900">Tulis diskusi</h3>
              <div className="mt-3 space-y-3">
                <label className="block text-sm font-medium text-ink-900">
                  Judul
                  <input
                    value={threadTitle}
                    onChange={(event) => setThreadTitle(event.target.value)}
                    className="mt-1 h-11 w-full rounded-md border-2 border-line bg-surface px-3 text-sm text-ink-900"
                    placeholder="Contoh: Pertanyaan soal tugas"
                  />
                </label>
                <label className="block text-sm font-medium text-ink-900">
                  Pesan
                  <textarea
                    value={threadBody}
                    onChange={(event) => setThreadBody(event.target.value)}
                    rows={4}
                    className="mt-1 w-full rounded-md border-2 border-line bg-surface px-3 py-2 text-sm text-ink-900"
                    placeholder="Tulis pertanyaan atau tanggapan"
                  />
                </label>
                <Button
                  type="button"
                  className="w-full"
                  onClick={sendDiscussion}
                >
                  <Send className="size-4" aria-hidden="true" />
                  Kirim diskusi
                </Button>
                <p className="text-xs text-ink-500">
                  Diskusi hanya tersimpan di prototipe dan belum terkirim ke
                  dosen.
                </p>
              </div>
            </aside>
          </div>
        ) : null}

        {active === "Nilai" ? (
          <article className="card-soft p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="type-h3 text-ink-900">Komponen nilai</h3>
                <p className="mt-1 text-sm text-ink-500">
                  Bobot mengikuti kontrak kuliah {course.code}.
                </p>
              </div>
              <span className="rounded-pill bg-sun-100 px-2.5 py-1 text-xs font-semibold text-brand-900">
                UAS belum dinilai
              </span>
            </div>

            <div className="mt-4 -mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
              <table className="w-full min-w-[420px] text-left text-sm">
                <caption className="sr-only">
                  Komponen nilai {course.name}
                </caption>
                <thead className="bg-mist-50 text-xs uppercase tracking-wider text-ink-500">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Komponen
                    </th>
                    <th scope="col" className="px-4 py-3 text-center font-semibold">
                      Bobot
                    </th>
                    <th scope="col" className="px-4 py-3 text-center font-semibold">
                      Nilai
                    </th>
                    <th scope="col" className="px-4 py-3 text-right font-semibold">
                      Kontribusi
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {components.map((component) => (
                    <tr key={component.label}>
                      <th
                        scope="row"
                        className="px-4 py-3 font-semibold text-ink-900"
                      >
                        {component.label}
                      </th>
                      <td className="px-4 py-3 text-center tabular-nums text-ink-700">
                        {component.weight}%
                      </td>
                      <td className="px-4 py-3 text-center tabular-nums text-ink-700">
                        {component.score ?? "—"}
                      </td>
                      <td className="px-4 py-3 text-right tabular-nums text-ink-700">
                        {component.score === null
                          ? "—"
                          : (
                              (component.weight * component.score) /
                              100
                            ).toFixed(1)}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="border-t border-line bg-surface-soft">
                  <tr>
                    <th
                      scope="row"
                      className="px-4 py-3 text-left font-semibold text-ink-900"
                    >
                      Sementara
                    </th>
                    <td className="px-4 py-3 text-center text-xs text-ink-500">
                      65%
                    </td>
                    <td className="px-4 py-3" />
                    <td className="px-4 py-3 text-right font-semibold tabular-nums text-ink-900">
                      {earned.toFixed(1)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>

            <p className="mt-3 text-xs text-ink-500">
              Nilai akhir baru muncul setelah dosen mengunggah nilai UAS. Data
              ini sintetis.
            </p>
          </article>
        ) : null}
      </section>
    </div>
  );
}

function SummaryStat({
  icon: Icon,
  label,
  value,
  hint,
}: {
  icon: typeof BookOpen;
  label: string;
  value: string;
  hint: string;
}) {
  return (
    <article className="card-soft flex min-w-0 items-center gap-3 p-3.5 sm:block sm:p-4">
      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-600">
        <Icon className="size-4" strokeWidth={2} aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1 sm:mt-2">
        <p className="text-xs text-ink-500 sm:text-sm">{label}</p>
        <p className="font-display text-lg font-extrabold tabular-nums text-ink-900 sm:text-xl">
          {value}
        </p>
        <p className="mt-0.5 text-xs text-ink-500">{hint}</p>
      </div>
    </article>
  );
}
