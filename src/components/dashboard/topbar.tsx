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
  "/berita": "Portal Berita",
  "/peta": "Peta ruangan",
  "/booking-saya": "Booking Saya",
  "/keuangan": "Keuangan",
  "/profil": "Profil Mahasiswa",
};

const iconButton =
  "grid size-10 sm:size-11 place-items-center rounded-full border border-border bg-surface text-ink-600 shadow-card transition-colors hover:border-brand-200 hover:text-brand-600";

export function Topbar() {
  const pathname = usePathname();
  const title = pathname.startsWith("/kelas/")
    ? "Detail Kelas"
    : pathname.startsWith("/berita/")
      ? "Detail Berita"
      : (titles[pathname] ?? "CampusNest");

  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 pt-4 pb-3 sm:gap-3 sm:pt-5 sm:pb-4 md:px-8 md:pt-6">
      <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
        <Link
          href="/"
          aria-label="CampusNest, kembali ke beranda"
          className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-600 text-white shadow-card md:hidden"
        >
          <DoorOpen className="size-5" strokeWidth={2} aria-hidden="true" />
        </Link>
        <div className="min-w-0">
          <p className="text-[11px] font-semibold tracking-[0.14em] text-ink-500 uppercase sm:text-xs">
            CampusNest
          </p>
          <h1 className="truncate font-display text-lg font-extrabold tracking-tight text-ink-900 sm:text-xl">
            {title}
          </h1>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
        <Link
          href="/peta#daftar"
          aria-label="Cari ruangan"
          className={iconButton}
        >
          <Search className="size-4.5 sm:size-5" strokeWidth={2} aria-hidden="true" />
        </Link>
        <Link
          href="/dashboard"
          aria-label="Notifikasi, 3 baru"
          className={`${iconButton} relative`}
        >
          <Bell className="size-4.5 sm:size-5" strokeWidth={2} aria-hidden="true" />
          <span className="absolute top-2 right-2 size-2 rounded-full bg-action ring-2 ring-surface sm:top-2.5 sm:right-2.5" />
        </Link>
        <Link
          href="/jadwal"
          aria-label="Jadwal kuliah hari ini"
          className={`${iconButton} relative hidden sm:grid`}
        >
          <CalendarCheck className="size-5" strokeWidth={2} aria-hidden="true" />
          <span className="absolute -top-0.5 -right-0.5 grid min-w-5 place-items-center rounded-full bg-brand-600 px-1 py-0.5 text-xs font-bold text-white">
            2
          </span>
        </Link>
        <Link
          href="/profil"
          aria-label="Buka profil Raya"
          className="ml-0.5 inline-flex items-center gap-2 rounded-full border border-border bg-surface p-0.5 shadow-card transition-colors hover:border-brand-200 sm:ml-1 sm:py-1 sm:pr-3 sm:pl-1"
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
