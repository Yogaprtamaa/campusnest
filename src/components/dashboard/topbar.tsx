"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, CalendarCheck, DoorOpen, Search } from "lucide-react";
import { AvatarIllustration } from "@/components/illustrations";

const titles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/akademik": "Akademik",
  "/akademik/krs": "Isi KRS",
  "/akademik/khs": "Kartu Hasil Studi",
  "/akademik/transkrip": "Transkrip Nilai",
  "/kelas": "Kelas Saya",
  "/jadwal": "Jadwal Kuliah",
  "/peta": "Peta ruangan",
  "/booking-saya": "Booking Saya",
  "/keuangan": "Keuangan",
  "/profil": "Profil Mahasiswa",
};

const iconButton =
  "grid size-11 place-items-center rounded-full border border-white/70 bg-surface text-ink-700 shadow-card transition-colors hover:text-brand-700";

export function Topbar() {
  const pathname = usePathname();
  const title = pathname.startsWith("/kelas/")
    ? "Detail Kelas"
    : (titles[pathname] ?? "CampusNest");

  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 pt-5 pb-4 md:px-8 md:pt-6">
      <div className="flex min-w-0 items-center gap-3">
        <Link
          href="/"
          aria-label="CampusNest, kembali ke beranda"
          className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-700 text-cream-50 shadow-card md:hidden"
        >
          <DoorOpen className="size-5" strokeWidth={2} aria-hidden="true" />
        </Link>
        <div className="min-w-0">
          <p className="text-xs font-semibold tracking-[0.14em] text-ink-500 uppercase">
            CampusNest
          </p>
          <h1 className="truncate font-display text-xl font-extrabold tracking-tight text-ink-900">
            {title}
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Link
          href="/peta#daftar"
          aria-label="Cari ruangan"
          className={`${iconButton} hidden sm:grid`}
        >
          <Search className="size-5" strokeWidth={2} aria-hidden="true" />
        </Link>
        <Link
          href="/dashboard"
          aria-label="Notifikasi, 3 baru"
          className={`${iconButton} relative`}
        >
          <Bell className="size-5" strokeWidth={2} aria-hidden="true" />
          <span className="absolute top-2.5 right-2.5 size-2 rounded-full bg-action ring-2 ring-surface" />
        </Link>
        <Link
          href="/jadwal"
          aria-label="Jadwal kuliah hari ini"
          className={`${iconButton} relative hidden sm:grid`}
        >
          <CalendarCheck className="size-5" strokeWidth={2} aria-hidden="true" />
          <span className="absolute -top-0.5 -right-0.5 grid min-w-5 place-items-center rounded-full bg-action px-1 py-0.5 text-xs font-bold text-white">
            2
          </span>
        </Link>
        <Link
          href="/profil"
          aria-label="Buka profil Raya"
          className="ml-1 inline-flex items-center gap-2 rounded-full border border-white/70 bg-surface py-1 pr-3 pl-1 shadow-card"
        >
          <AvatarIllustration className="size-9" />
          <span className="hidden text-sm font-semibold text-ink-900 sm:inline">
            Raya
          </span>
        </Link>
      </div>
    </header>
  );
}
