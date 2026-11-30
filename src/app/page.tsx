import Link from "next/link";
import { ArrowRight, Check, Minus } from "lucide-react";
import { BookingDemoCard } from "@/components/booking-demo-card";
import { TodayTimeline } from "@/components/dashboard/timeline";
import { FloorPlan } from "@/components/floor-plan";
import {
  AvatarIllustration,
  BuildingIllustration,
  RoomIllustration,
} from "@/components/illustrations";
import { Mascot } from "@/components/mascot";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { StatusChip } from "@/components/status-chip";
import { StatusLegend } from "@/components/status-legend";
import { ButtonLink } from "@/components/ui/button";
import { WavyUnderline } from "@/components/wavy-underline";
import { rooms, roomsForFloor } from "@/lib/pilot-data";

const stats = [
  { value: "16", label: "mahasiswa disurvei" },
  { value: "12", label: "pernah gagal dapat ruang" },
  { value: "3", label: "lantai dipetakan (1–3)" },
];

const steps = [
  {
    title: "Cari ruangan",
    body: "Buka peta Labtek V, cek status per lantai, dan lihat slot yang masih kosong.",
  },
  {
    title: "Ajukan booking",
    body: "Pilih ruangan, tanggal, dan jam. Kuota pending dibatasi 3 per mahasiswa.",
  },
  {
    title: "Pantau status",
    body: "Status berubah dari pending ke disetujui atau ditolak. Slot bentrok ditolak database.",
  },
];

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

const doneItems = [
  "Peta tiga lantai dengan status ruangan",
  "Pencarian nama ruangan dan filter lantai",
  "Form booking dengan kuota pending",
  "Booking Saya dan pembatalan",
  "Constraint anti-bentrok (rencana Supabase)",
];

const todoItems = [
  "Integrasi SSO kampus",
  "Notifikasi email/WhatsApp",
  "Dashboard admin persetujuan",
  "Multi-gedung dan multi-kampus",
];

export default function HomePage() {
  return (
    <div className="bg-aurora min-h-dvh overflow-x-clip">
      <SiteHeader />

      <main id="konten">
        <section className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 pb-14 pt-10 sm:pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12">
          <div>
            <p className="inline-flex items-center gap-2 rounded-pill border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-ink-700 shadow-card">
              <span
                className="size-2 rounded-full bg-brand-600"
                aria-hidden="true"
              />
              Prototipe STACK 2026 · GDGoC ITB
            </p>
            <h1 className="type-display mt-5 text-ink-900">
              Ruang <WavyUnderline tone="green">3.02</WavyUnderline>, ketemu
              sebelum kelas mulai.
            </h1>
            <p className="type-body mt-5 max-w-xl text-ink-500">
              CampusNest memetakan ketersediaan ruangan Labtek V dan
              menyatukan pengajuan, persetujuan, serta jadwal dalam satu alur.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href="/peta">Buka peta Labtek V</ButtonLink>
              <ButtonLink href="/dashboard" variant="secondary">
                Lihat dashboard
              </ButtonLink>
            </div>
            <div className="mt-7 flex items-center gap-3">
              <div className="flex -space-x-2" aria-hidden="true">
                <AvatarIllustration className="size-9 rounded-full ring-2 ring-surface" />
                <span className="grid size-9 place-items-center rounded-full bg-brand-100 text-xs font-bold text-brand-900 ring-2 ring-surface">
                  +15
                </span>
              </div>
              <p className="text-sm text-ink-500">
                <strong className="font-semibold text-ink-900">
                  16 mahasiswa
                </strong>{" "}
                sudah disurvei. Data demo sintetis.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="card-soft p-4 sm:p-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="type-eyebrow text-brand-700">
                    Labtek V · Lantai 3
                  </p>
                  <p className="mt-1 font-display text-lg font-bold text-ink-900">
                    Peta ketersediaan
                  </p>
                </div>
                <span className="rounded-pill bg-mint-100 px-2.5 py-1 text-xs font-semibold text-brand-900">
                  Live demo
                </span>
              </div>
              <FloorPlan
                rooms={roomsForFloor(3)}
                floor={3}
                className="mt-4"
                showTitle={false}
              />
              <StatusLegend className="mt-3" />
            </div>
            <div className="absolute -bottom-5 -left-4 hidden items-center gap-3 rounded-2xl border border-border bg-surface p-3 shadow-float sm:flex">
              <span className="grid size-9 place-items-center rounded-full bg-mint-100 text-brand-700">
                <Check className="size-4" strokeWidth={2.5} aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-semibold text-ink-900">
                  Slot terdekat
                </p>
                <p className="text-xs text-ink-500">
                  Ruang 3.01 · 12.00–14.00
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-14">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="type-eyebrow text-brand-700">Jenis ruangan</p>
              <h2 className="type-h2 mt-1 text-ink-900">
                Satu gedung, tiga kebutuhan.
              </h2>
            </div>
            <Link
              href="/peta"
              className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:underline"
            >
              Lihat peta
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {roomTypes.map((type) => (
              <Link
                key={type.title}
                href="/peta"
                className="card-soft group p-4 transition-shadow hover:shadow-float"
              >
                <RoomIllustration variant={type.variant} />
                <div className="mt-4 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-base font-bold text-ink-900">
                      {type.title}
                    </h3>
                    <p className="mt-0.5 text-sm text-ink-500">
                      {type.count} ruangan · {type.note}
                    </p>
                  </div>
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-surface-soft text-brand-700 transition-colors group-hover:bg-brand-100">
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-14">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div>
              <p className="type-eyebrow text-brand-700">Kenapa ini ada</p>
              <h2 className="type-h2 mt-1 text-ink-900">
                Masalahnya bukan ruang kosong. Masalahnya informasi.
              </h2>
              <p className="type-body mt-4 text-ink-500">
                Jadwal kuliah dan peminjaman tersebar di grup chat, spreadsheet,
                dan papan pengumuman. Mahasiswa baru paling sering menyerah di
                tengah jalan.
              </p>
              <p className="mt-4 rounded-2xl bg-cream-100 p-4 text-sm text-ink-700">
                Survei kecil (n=16) di lingkungan tim. Bukan riset pengguna
                formal; angka ini dipakai untuk memilih fitur prototipe.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {stats.map((stat) => (
                <div key={stat.label} className="card-soft p-5">
                  <p className="font-display text-4xl font-extrabold tabular-nums text-brand-700">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-sm text-ink-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="alur"
          className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-14"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <div>
              <p className="type-eyebrow text-brand-700">Alur</p>
              <h2 className="type-h2 mt-1 text-ink-900">
                Tiga langkah, satu status yang jelas.
              </h2>
              <ol className="mt-6 space-y-3">
                {steps.map((step, index) => (
                  <li key={step.title} className="card-soft flex gap-4 p-4">
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-100 font-display text-sm font-extrabold text-brand-900">
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-ink-900">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-sm text-ink-500">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-ink-500">
                  Status:
                </span>
                <StatusChip status="empty" />
                <StatusChip status="pending" />
                <StatusChip status="booked" />
                <StatusChip status="off" />
              </div>
            </div>
            <BookingDemoCard />
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-14">
          <div className="max-w-2xl">
            <p className="type-eyebrow text-brand-700">Jadwal per jam</p>
            <h2 className="type-h2 mt-1 text-ink-900">
              Lihat bentrok sebelum mengajukan.
            </h2>
            <p className="type-body mt-4 text-ink-500">
              Timeline ini membaca slot yang sama dengan peta. Kalau satu jam
              sudah terisi, slot itu tidak bisa diajukan lagi.
            </p>
            <p className="mt-4 text-sm text-ink-500">
              Contoh: Kamis, 26 November 2026 · 08.00–17.00 WIB.
            </p>
          </div>
          <div className="mt-6">
            <TodayTimeline />
          </div>
        </section>

        <section
          id="pilot"
          className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-14"
        >
          <div className="card-soft overflow-hidden">
            <div className="grid grid-cols-1 gap-6 p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="type-eyebrow text-brand-700">Gedung pilot</p>
                <h2 className="type-h2 mt-1 text-ink-900">
                  Labtek V, lantai 1–3.
                </h2>
                <p className="type-body mt-3 max-w-2xl text-ink-500">
                  30 ruangan demo dengan status sintetis. Tiga lantai ini
                  dipilih karena paling sering dipakai untuk kelas bersama dan
                  rapat organisasi.
                </p>
              </div>
              <Mascot className="mx-auto w-28 lg:w-32" />
            </div>

            <div className="max-h-[420px] overflow-auto border-t border-line">
              <table className="w-full min-w-0 text-left text-sm sm:min-w-[560px]">
                <caption className="sr-only">
                  Daftar ruangan pilot Labtek V
                </caption>
                <thead className="sticky top-0 z-10 bg-mist-50 text-xs uppercase tracking-wider text-ink-500">
                  <tr>
                    <th
                      scope="col"
                      className="px-3 py-3 font-semibold sm:px-6"
                    >
                      Ruangan
                    </th>
                    <th
                      scope="col"
                      className="hidden px-3 py-3 font-semibold sm:table-cell sm:px-6"
                    >
                      Lantai
                    </th>
                    <th
                      scope="col"
                      className="px-3 py-3 font-semibold sm:px-6"
                    >
                      Kapasitas
                    </th>
                    <th
                      scope="col"
                      className="hidden px-3 py-3 font-semibold sm:table-cell sm:px-6"
                    >
                      Fasilitas
                    </th>
                    <th
                      scope="col"
                      className="px-3 py-3 font-semibold sm:px-6"
                    >
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {rooms.map((room) => (
                    <tr key={room.id} className="hover:bg-mist-50">
                      <th
                        scope="row"
                        className="px-3 py-3 font-semibold text-ink-900 sm:px-6"
                      >
                        {room.name} {room.code}
                      </th>
                      <td className="hidden px-3 py-3 text-ink-700 sm:table-cell sm:px-6">
                        {room.floor}
                      </td>
                      <td className="px-3 py-3 tabular-nums text-ink-700 sm:px-6">
                        {room.capacity} orang
                      </td>
                      <td className="hidden px-3 py-3 text-ink-500 sm:table-cell sm:px-6">
                        {room.facilities.join(", ")}
                      </td>
                      <td className="px-3 py-3 sm:px-6">
                        <StatusChip status={room.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="border-t border-line bg-mist-50 px-6 py-3 text-xs text-ink-500">
              Status demo berubah manual lewat seed. Di produksi, status
              dihitung dari booking aktif.
            </p>
          </div>
        </section>

        <section
          id="batas"
          className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-14"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="card-soft p-6">
              <h2 className="type-h3 text-ink-900">
                Yang sudah jalan di prototipe
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-ink-700">
                {doneItems.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <Check
                      className="mt-0.5 size-4 shrink-0 text-brand-700"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="card-soft p-6">
              <h2 className="type-h3 text-ink-900">Yang belum dikerjakan</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-ink-700">
                {todoItems.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <Minus
                      className="mt-0.5 size-4 shrink-0 text-action-hover"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-14">
          <div className="relative overflow-hidden rounded-xl bg-brand-600 p-6 text-white sm:p-10">
            <div
              aria-hidden="true"
              className="absolute -right-16 -top-20 size-64 rounded-full bg-brand-700/60 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-24 left-1/3 size-64 rounded-full bg-on-brand-soft/15 blur-3xl"
            />
            <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
              <div>
                <p className="type-eyebrow text-on-brand-muted">
                  Mulai dari satu gedung
                </p>
                <h2 className="type-h2 mt-2 text-white">
                  Coba alur booking-nya sekarang.
                </h2>
                <p className="type-body mt-3 max-w-xl text-on-brand-soft">
                  Semua data di halaman ini sintetis. Tidak perlu akun untuk
                  melihat peta dan dashboard demo.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <ButtonLink href="/peta" variant="outline-light">
                    Buka peta
                  </ButtonLink>
                  <ButtonLink href="/dashboard" variant="light">
                    Lihat dashboard
                  </ButtonLink>
                </div>
              </div>
              <BuildingIllustration className="mx-auto w-full max-w-xs" />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
