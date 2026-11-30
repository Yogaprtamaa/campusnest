import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  Check,
  ClipboardList,
  Clock3,
  GraduationCap,
  MapPin,
  Megaphone,
  Wallet,
} from "lucide-react";
import { StatTile } from "@/components/academic/stat-tile";
import { ProfileCard } from "@/components/dashboard/profile-card";
import { TodayTimeline } from "@/components/dashboard/timeline";
import {
  RoomIllustration,
  TrophyIllustration,
} from "@/components/illustrations";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { newsArticles } from "@/lib/news-data";
import { rooms } from "@/lib/pilot-data";
import {
  certificates,
  currentCourses,
  formatRupiah,
  invoices,
  pendingAssignments,
  student,
} from "@/lib/student-data";

export const metadata = {
  title: "Dashboard",
  description:
    "Ringkasan kelas, tugas, sertifikat, booking, dan aktivitas hari ini.",
};

const roomTypes = [
  {
    variant: "class" as const,
    title: "Ruang kuliah",
    note: "Proyektor + papan tulis",
    count: rooms.filter((room) => room.name === "Ruang Kuliah").length,
  },
  {
    variant: "lab" as const,
    title: "Lab",
    note: "Stopkontak + Wi-Fi",
    count: rooms.filter((room) => room.name.startsWith("Lab")).length,
  },
  {
    variant: "meeting" as const,
    title: "Ruang rapat",
    note: "TV + meja bundar",
    count: rooms.filter((room) => room.name === "Ruang Rapat").length,
  },
];

/** Tanggal demo portal, dipakai untuk menghitung sisa hari tugas. */
const TODAY = new Date("2026-11-26T00:00:00+07:00");
const TODAY_NAME = "Kamis";
const WEEK = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"] as const;

function dayOrder(day: string) {
  const index = WEEK.indexOf(day as (typeof WEEK)[number]);
  const todayIndex = WEEK.indexOf(TODAY_NAME);
  return (index - todayIndex + WEEK.length) % WEEK.length;
}

const upcomingClasses = [...currentCourses]
  .sort(
    (a, b) => dayOrder(a.day) - dayOrder(b.day) || a.start.localeCompare(b.start),
  )
  .slice(0, 2);

const currentClass = upcomingClasses[0];
const followingClass = upcomingClasses[1];

const deadlines = [...pendingAssignments]
  .sort((a, b) => new Date(a.due).getTime() - new Date(b.due).getTime())
  .slice(0, 4);

function daysLeft(due: string) {
  const days = Math.ceil(
    (new Date(due).getTime() - TODAY.getTime()) / 86_400_000,
  );

  if (days <= 0) return "Hari ini";
  if (days === 1) return "Besok";
  return `${days} hari lagi`;
}

function courseByCode(code: string) {
  return currentCourses.find((course) => course.code === code);
}

/** Tanggal dari label seperti "Sel, 1 Des · 23.59" → "1". */
function dueDay(label: string) {
  return label.split(", ")[1]?.split(" ")[0] ?? "•";
}

function roomCode(label: string) {
  return label.match(/\d\.\d{2}/)?.[0] ?? label;
}

function roomFloor(label: string) {
  return roomCode(label).charAt(0);
}

export default function DashboardPage() {
  const unpaidInvoices = invoices.filter((invoice) => invoice.status !== "paid");
  const unpaid = unpaidInvoices.reduce(
    (total, invoice) => total + invoice.amount,
    0,
  );
  const nearestInvoice = unpaidInvoices[0];
  const nearestDeadline = deadlines[0];
  const attendance = Math.round(
    (currentClass.attended / currentClass.totalSessions) * 100,
  );
  const verifiedCertificates = certificates.filter(
    (certificate) => certificate.status === "verified",
  ).length;
  const latestCertificates = certificates.slice(0, 3);

  return (
    <div className="pb-4">
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div className="min-w-0">
          <p className="type-eyebrow text-brand-700">
            Kamis, 26 November 2026
          </p>
          <h2 className="type-display mt-2 text-ink-900">
            Hai, Raya{" "}
            <span aria-hidden="true">👋</span>
          </h2>
          <p className="type-body mt-3 max-w-lg text-ink-500">
            Kelas AI Lanjut mulai 10.00 di Ruang 3.01. Ada 4 tugas belum
            dikumpulkan dan UKT jatuh tempo 10 Desember.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href="/kelas/if4105">Buka kelas</ButtonLink>
            <ButtonLink href="/peta" variant="secondary">
              Cari ruangan
            </ButtonLink>
          </div>
        </div>

        <div className="no-scrollbar -mx-4 flex min-w-0 snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 sm:pb-0">
          {roomTypes.map((type) => (
            <Link
              key={type.title}
              href="/peta"
              className="card-soft group w-[200px] shrink-0 snap-start p-3 transition-shadow hover:shadow-float sm:w-auto sm:min-w-0"
            >
              <RoomIllustration variant={type.variant} />
              <div className="mt-2.5 flex items-start justify-between gap-1.5">
                <div className="min-w-0">
                  <h3 className="font-display text-sm font-bold text-ink-900">
                    {type.title}
                  </h3>
                  <p className="text-xs text-ink-500">
                    {type.count} ruangan
                  </p>
                  <p className="mt-0.5 text-xs text-ink-500">
                    {type.note}
                  </p>
                </div>
                <ArrowUpRight
                  className="size-4 shrink-0 text-ink-500 transition-colors group-hover:text-brand-600"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section
        aria-label="Ringkasan akademik"
        className="mt-6 grid grid-cols-2 gap-3 xl:grid-cols-4"
      >
        <StatTile
          icon={GraduationCap}
          label="IPK"
          value={student.gpa.toFixed(2)}
          hint={`${student.totalSks} SKS lulus`}
          tone="mint"
        />
        <StatTile
          icon={ClipboardList}
          label="SKS semester ini"
          value={`${student.currentSks}/${student.maxSks}`}
          hint="KRS masih draf"
          tone="mist"
        />
        <StatTile
          icon={Check}
          label="Tugas aktif"
          value={String(pendingAssignments.length)}
          hint={
            nearestDeadline
              ? `Terdekat ${nearestDeadline.dueLabel.split(" · ")[0]}`
              : "Semua tugas terkirim"
          }
          tone="sun"
        />
        <StatTile
          icon={Wallet}
          label="Tagihan"
          value={formatRupiah(unpaid)}
          hint={
            nearestInvoice
              ? `${unpaidInvoices.length} tagihan · jatuh tempo ${nearestInvoice.dueLabel}`
              : "Semua tagihan lunas"
          }
          tone="peach"
        />
      </section>

      <section
        aria-label="Sertifikat"
        className="card-soft mt-6 grid gap-5 p-5 sm:p-6 lg:grid-cols-[1.1fr_1fr] lg:items-center"
      >
        <div className="min-w-0">
          <p className="type-eyebrow text-brand-700">Dokumen akademik</p>
          <h2 className="type-h2 mt-1.5 text-ink-900">
            {certificates.length} sertifikat, {verifiedCertificates}{" "}
            terverifikasi
          </h2>
          <p className="type-body mt-2 max-w-md text-ink-500">
            Kompetensi, pelatihan, prestasi, dan organisasi yang sudah dicatat
            prodi. Yang terverifikasi otomatis masuk draf SKPI saat kamu lulus.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <ButtonLink href="/akademik/sertifikat" size="sm">
              <Award className="size-4" aria-hidden="true" />
              Lihat semua sertifikat
            </ButtonLink>
            <span className="text-xs text-ink-500">
              Terbaru: {latestCertificates[0].title} ·{" "}
              {latestCertificates[0].dateLabel}
            </span>
          </div>
        </div>

        <ul className="grid gap-2">
          {latestCertificates.map((certificate) => {
            const verified = certificate.status === "verified";
            const StatusIcon = verified ? BadgeCheck : Clock3;

            return (
              <li key={certificate.id}>
                <Link
                  href="/akademik/sertifikat"
                  className="flex flex-wrap items-center gap-3 rounded-2xl bg-surface-soft p-3 transition-colors hover:bg-mist-100 sm:flex-nowrap"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-surface text-brand-700 shadow-card">
                    <Award
                      className="size-4"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold text-ink-900">
                      {certificate.title}
                    </span>
                    <span className="mt-0.5 block text-xs text-ink-500">
                      {certificate.kind} · {certificate.issuer} ·{" "}
                      {certificate.dateLabel}
                    </span>
                  </span>
                  <span
                    className={cn(
                      "inline-flex shrink-0 items-center gap-1 rounded-pill px-2 py-1 text-xs font-semibold",
                      verified
                        ? "bg-mint-100 text-brand-900"
                        : "bg-sun-100 text-brand-900",
                    )}
                  >
                    <StatusIcon
                      className="size-3.5"
                      strokeWidth={2.2}
                      aria-hidden="true"
                    />
                    {verified ? "Terverifikasi" : "Menunggu"}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section
        aria-label="Kelas dan tenggat terdekat"
        className="mt-6 grid grid-cols-1 gap-4 xl:grid-cols-[1.55fr_1fr]"
      >
        <article className="card-soft relative overflow-hidden p-5 sm:p-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-10 size-48 rounded-full bg-mint-100 blur-2xl"
          />
          <div className="relative">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="type-eyebrow text-brand-700">Kelas hari ini</p>
              <span className="inline-flex items-center gap-1.5 rounded-pill border border-brand-500 bg-mint-100 px-2.5 py-1 text-xs font-semibold text-brand-900">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-brand-700"
                />
                Hari ini · {currentClass.start} WIB
              </span>
            </div>

            <h2 className="type-h2 mt-2 text-ink-900">{currentClass.name}</h2>
            <p className="mt-1 text-sm text-ink-500">
              {currentClass.code} · {currentClass.lecturer} ·{" "}
              {currentClass.sks} SKS
            </p>

            <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-2xl bg-surface-soft p-3">
                <dt className="flex items-center gap-1.5 text-xs text-ink-500">
                  <Clock3 className="size-3.5" aria-hidden="true" />
                  Waktu
                </dt>
                <dd className="mt-1 font-display text-lg font-bold tabular-nums text-ink-900">
                  {currentClass.start}–{currentClass.end}
                </dd>
              </div>
              <div className="rounded-2xl bg-surface-soft p-3">
                <dt className="flex items-center gap-1.5 text-xs text-ink-500">
                  <MapPin className="size-3.5" aria-hidden="true" />
                  Ruang
                </dt>
                <dd className="mt-1 font-display text-lg font-bold tabular-nums text-ink-900">
                  {roomCode(currentClass.room)}
                </dd>
                <dd className="text-xs text-ink-500">
                  Labtek V · lantai {roomFloor(currentClass.room)}
                </dd>
              </div>
              <div className="col-span-2 rounded-2xl bg-surface-soft p-3 sm:col-span-1">
                <dt className="text-xs text-ink-500">Presensi</dt>
                <dd className="mt-1 font-display text-lg font-bold tabular-nums text-ink-900">
                  {currentClass.attended}/{currentClass.totalSessions}
                </dd>
                <div
                  role="progressbar"
                  aria-label={`Presensi ${currentClass.name}`}
                  aria-valuenow={attendance}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="mt-2 h-1.5 overflow-hidden rounded-full bg-mist-100"
                >
                  <div
                    className="h-full rounded-full bg-brand-500"
                    style={{ width: `${attendance}%` }}
                  />
                </div>
              </div>
            </dl>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <ButtonLink href={`/kelas/${currentClass.slug}`} size="sm">
                Buka kelas
              </ButtonLink>
              <ButtonLink href="/peta" variant="secondary" size="sm">
                Lihat di peta
              </ButtonLink>
              {followingClass ? (
                <p className="text-xs text-ink-500">
                  Berikutnya {followingClass.day}, {followingClass.start} ·{" "}
                  {followingClass.name} ({roomCode(followingClass.room)})
                </p>
              ) : null}
            </div>
          </div>
        </article>

        <article className="card-soft min-w-0 p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="type-eyebrow text-brand-700">Tenggat terdekat</p>
              <h2 className="type-h3 mt-1 text-ink-900">
                {pendingAssignments.length} tugas belum dikumpulkan
              </h2>
            </div>
            <Link
              href="/kelas"
              className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-brand-700 hover:underline"
            >
              Semua
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>

          <ul className="mt-3 divide-y divide-line">
            {deadlines.map((assignment) => {
              const course = courseByCode(assignment.courseCode);
              const urgent = daysLeft(assignment.due).includes("hari lagi")
                ? Number(daysLeft(assignment.due).split(" ")[0]) <= 3
                : true;

              return (
                <li key={assignment.id}>
                  <Link
                    href={course ? `/kelas/${course.slug}` : "/kelas"}
                    className="group flex items-start gap-3 py-3"
                  >
                    <span
                      className={cn(
                        "mt-0.5 grid size-9 shrink-0 place-items-center rounded-full text-xs font-bold",
                        urgent
                          ? "bg-peach-100 text-action-hover"
                          : "bg-mist-50 text-lilac-600",
                      )}
                      aria-hidden="true"
                    >
                      {dueDay(assignment.dueLabel)}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold text-ink-900 group-hover:text-brand-700">
                        {assignment.title}
                      </span>
                      <span className="mt-0.5 block text-xs text-ink-500">
                        {assignment.courseCode} · {assignment.type} ·{" "}
                        {assignment.dueLabel}
                      </span>
                    </span>
                    <span
                      className={cn(
                        "shrink-0 rounded-pill px-2 py-0.5 text-xs font-semibold",
                        urgent
                          ? "bg-sun-100 text-brand-900"
                          : "bg-surface-soft text-ink-500",
                      )}
                    >
                      {daysLeft(assignment.due)}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </article>
      </section>

      <div className="mt-6 grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0 space-y-5">
          <article className="card-soft flex flex-col items-start gap-3 p-5 sm:flex-row sm:items-center sm:gap-4">
            <TrophyIllustration className="size-16 shrink-0 sm:size-20" />
            <div>
              <h2 className="type-h3 text-ink-900">
                2 pengajuan menunggu review
              </h2>
              <p className="mt-1 text-sm text-ink-500">
                Ruang 3.03 dan 2.03. Admin biasanya merespons dalam 1 hari
                kerja.
              </p>
              <Link
                href="/booking-saya"
                className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:underline"
              >
                Lihat status
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          </article>

          <TodayTimeline />
        </div>

        <div className="min-w-0 space-y-5">
          <ProfileCard />

          <article className="card-soft bg-mint-50 p-5">
            <p className="type-eyebrow text-brand-700">Booking terdekat</p>
            <h2 className="mt-2 font-display text-lg font-bold text-ink-900">
              Ruang 3.02
            </h2>
            <p className="mt-1 text-sm text-ink-500">
              Kamis, 26 Nov 2026 · 10.00–12.00 WIB
            </p>
            <div className="mt-3 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-pill border border-brand-500 bg-brand-100 px-2.5 py-1 text-xs font-semibold text-brand-900">
                <Check className="size-3.5" strokeWidth={2.5} aria-hidden="true" />
                Disetujui
              </span>
              <Link
                href="/booking-saya"
                className="text-sm font-semibold text-brand-700 hover:underline"
              >
                Detail
              </Link>
            </div>
          </article>

          <article className="card-soft p-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="grid size-8 place-items-center rounded-full bg-brand-100 text-brand-600">
                  <Megaphone className="size-4" aria-hidden="true" />
                </span>
                <h2 className="type-h3 text-ink-900">Berita kampus</h2>
              </div>
              <Link
                href="/berita"
                className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-brand-600 hover:underline"
              >
                Semua
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
            <ul className="mt-3 space-y-3">
              {newsArticles.slice(0, 3).map((article) => (
                <li
                  key={article.slug}
                  className="border-l-2 border-brand-200 pl-3"
                >
                  <Link
                    href={`/berita/${article.slug}`}
                    className="group block"
                  >
                    <p className="text-sm font-semibold leading-snug text-ink-900 group-hover:text-brand-600">
                      {article.title}
                    </p>
                    <p className="mt-0.5 text-xs text-ink-500">
                      {article.category} · {article.dateLabel}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </div>
  );
}
