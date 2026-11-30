"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  CalendarCheck,
  CalendarDays,
  DoorOpen,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Map,
  Newspaper,
  Wallet,
} from "lucide-react";
import { cn } from "@/lib/cn";

const mainNav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/akademik", label: "Akademik", icon: GraduationCap },
  { href: "/kelas", label: "Kelas", icon: BookOpen },
  { href: "/jadwal", label: "Jadwal", icon: CalendarDays },
  { href: "/berita", label: "Berita", icon: Newspaper },
  { href: "/peta", label: "Ruang", icon: Map },
  { href: "/booking-saya", label: "Booking", icon: CalendarCheck },
];

const bottomNav = [
  { href: "/keuangan", label: "Keuangan", icon: Wallet },
  { href: "/masuk", label: "Keluar", icon: LogOut },
];

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

function RailLink({
  href,
  label,
  icon: Icon,
  active,
}: {
  href: string;
  label: string;
  icon: typeof Map;
  active?: boolean;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      title={label}
      className={cn(
        "flex w-full flex-col items-center gap-1 rounded-2xl px-1 py-2.5 text-xs font-semibold transition-colors",
        active
          ? "bg-brand-100 text-brand-600"
          : "text-ink-600 hover:bg-surface-muted hover:text-brand-600",
      )}
    >
      <Icon className="size-5" strokeWidth={2} aria-hidden="true" />
      {label}
    </Link>
  );
}

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="no-scrollbar fixed top-4 bottom-4 left-4 z-40 hidden w-[88px] flex-col items-center overflow-y-auto rounded-[28px] border border-border bg-surface py-4 shadow-soft md:flex">
      <Link
        href="/"
        aria-label="CampusNest, kembali ke beranda"
        className="grid size-12 place-items-center rounded-full bg-brand-600 text-white shadow-card transition-colors hover:bg-brand-700"
      >
        <DoorOpen className="size-6" strokeWidth={2} aria-hidden="true" />
      </Link>

      <nav aria-label="Navigasi aplikasi" className="mt-6 w-full flex-1 px-2">
        <ul className="flex flex-col gap-1">
          {mainNav.map((item) => (
            <li key={item.label}>
              <RailLink {...item} active={isActive(pathname, item.href)} />
            </li>
          ))}
        </ul>
      </nav>

      <div className="w-full border-t border-line pt-3">
        <ul className="flex flex-col gap-1 px-2">
          {bottomNav.map((item) => (
            <li key={item.label}>
              <RailLink {...item} active={isActive(pathname, item.href)} />
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
