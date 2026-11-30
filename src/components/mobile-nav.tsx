"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  CalendarCheck,
  CalendarDays,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Map,
  Menu,
  Newspaper,
  User,
  Wallet,
  X,
} from "lucide-react";
import { cn } from "@/lib/cn";

const primaryItems = [
  {
    href: "/dashboard",
    label: "Home",
    icon: LayoutDashboard,
    match: ["/dashboard"],
  },
  {
    href: "/akademik",
    label: "Akademik",
    icon: GraduationCap,
    match: ["/akademik"],
  },
  {
    href: "/kelas",
    label: "Kelas",
    icon: BookOpen,
    match: ["/kelas"],
  },
  {
    href: "/peta",
    label: "Ruang",
    icon: Map,
    match: ["/peta"],
  },
];

const moreItems = [
  { href: "/berita", label: "Berita Kampus", icon: Newspaper },
  { href: "/jadwal", label: "Jadwal Kuliah", icon: CalendarDays },
  { href: "/booking-saya", label: "Booking Saya", icon: CalendarCheck },
  { href: "/keuangan", label: "Keuangan", icon: Wallet },
  { href: "/profil", label: "Profil Mahasiswa", icon: User },
  { href: "/masuk", label: "Keluar", icon: LogOut },
];

export function MobileNav() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const moreActive = moreItems.some(
    (item) =>
      item.href !== "/masuk" &&
      (pathname === item.href || pathname.startsWith(`${item.href}/`)),
  );

  return (
    <>
      {drawerOpen ? (
        <div className="fixed inset-0 z-40 md:hidden">
          <button
            type="button"
            aria-label="Tutup menu lainnya"
            onClick={() => setDrawerOpen(false)}
            className="absolute inset-0 bg-ink-900/35 backdrop-blur-[2px]"
          />
          <div
            role="dialog"
            aria-label="Menu aplikasi lainnya"
            className="fixed inset-x-3 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-50 rounded-2xl border border-border bg-surface p-3 shadow-float"
          >
            <div className="mb-2 flex items-center justify-between px-2 py-1">
              <p className="type-eyebrow text-ink-600">Menu lainnya</p>
              <button
                type="button"
                aria-label="Tutup menu"
                onClick={() => setDrawerOpen(false)}
                className="grid size-9 place-items-center rounded-full text-ink-600 hover:bg-surface-muted hover:text-ink-900"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>
            <ul className="grid grid-cols-1 gap-1">
              {moreItems.map(({ href, label, icon: Icon }) => {
                const active =
                  pathname === href || pathname.startsWith(`${href}/`);
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      onClick={() => setDrawerOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold transition-colors",
                        active
                          ? "bg-brand-100 text-brand-600"
                          : "text-ink-700 hover:bg-surface-muted hover:text-brand-600",
                      )}
                    >
                      <Icon
                        className="size-5 shrink-0"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      ) : null}

      <nav
        aria-label="Navigasi bawah"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface/95 pb-[env(safe-area-inset-bottom)] shadow-soft backdrop-blur-md md:hidden"
      >
        <ul className="mx-auto grid max-w-md grid-cols-5 items-stretch px-1.5 py-1.5">
          {primaryItems.map(({ href, label, icon: Icon, match }) => {
            const active = match.some(
              (path) => pathname === path || pathname.startsWith(`${path}/`),
            );

            return (
              <li key={label}>
                <Link
                  href={href}
                  onClick={() => setDrawerOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1.5 text-[11px] font-semibold transition-colors",
                    active
                      ? "bg-brand-100 text-brand-600"
                      : "text-ink-600 hover:bg-surface-muted hover:text-brand-600",
                  )}
                >
                  <Icon className="size-5" strokeWidth={2} aria-hidden="true" />
                  <span className="truncate">{label}</span>
                </Link>
              </li>
            );
          })}

          <li>
            <button
              type="button"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen((current) => !current)}
              className={cn(
                "flex min-h-12 w-full flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1.5 text-[11px] font-semibold transition-colors",
                drawerOpen || moreActive
                  ? "bg-brand-100 text-brand-600"
                  : "text-ink-600 hover:bg-surface-muted hover:text-brand-600",
              )}
            >
              {drawerOpen ? (
                <X className="size-5" strokeWidth={2} aria-hidden="true" />
              ) : (
                <Menu className="size-5" strokeWidth={2} aria-hidden="true" />
              )}
              <span className="truncate">Lainnya</span>
            </button>
          </li>
        </ul>
      </nav>
    </>
  );
}
