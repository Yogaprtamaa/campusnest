"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeftRight,
  BookOpenCheck,
  ClipboardCheck,
  DoorOpen,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  School,
  Users,
  Wallet,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { adminProfile, krsRequests } from "@/lib/admin-data";

const mainNav = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/krs", label: "Verifikasi KRS", icon: ClipboardCheck },
  { href: "/admin/mahasiswa", label: "Mahasiswa", icon: Users },
  { href: "/admin/kelas", label: "Kelas & jadwal", icon: School },
  { href: "/admin/keuangan", label: "Keuangan", icon: Wallet },
];

const secondaryNav = [
  { href: "/dashboard", label: "Portal mahasiswa", icon: GraduationCap },
  { href: "/peta", label: "Peta ruangan", icon: DoorOpen },
  { href: "/", label: "Beranda publik", icon: BookOpenCheck },
];

function isActive(pathname: string, href: string) {
  if (href === "/admin") return pathname === "/admin";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AdminSidebar() {
  const pathname = usePathname();
  const pending = krsRequests.filter((request) => request.status === "pending").length;

  return (
    <aside className="fixed top-4 bottom-4 left-4 z-40 hidden w-[248px] flex-col rounded-[28px] border border-border bg-surface p-4 shadow-soft lg:flex">
      <Link
        href="/admin"
        className="flex items-center gap-2 rounded-md px-1 py-1"
        aria-label="CampusNest Admin, buka dashboard"
      >
        <span className="grid size-10 place-items-center rounded-md bg-brand-600 text-white">
          <DoorOpen className="size-5" strokeWidth={2} aria-hidden="true" />
        </span>
        <span className="min-w-0">
          <span className="block font-display text-lg leading-tight font-extrabold tracking-tight text-ink-900">
            CampusNest
          </span>
          <span className="block text-xs font-semibold text-ink-500">Admin akademik</span>
        </span>
      </Link>

      <div className="mt-4 rounded-2xl bg-brand-600 p-3 text-white">
        <p className="text-xs font-semibold tracking-[0.12em] text-on-brand-muted uppercase">
          Periode aktif
        </p>
        <p className="mt-1 text-sm font-semibold">{adminProfile.period}</p>
        <p className="mt-0.5 text-xs text-on-brand-soft">
          KRS ditutup {adminProfile.krsDeadline}
        </p>
      </div>

      <nav aria-label="Navigasi admin" className="mt-5 min-h-0 flex-1 overflow-y-auto">
        <p className="px-3 text-xs font-semibold tracking-[0.12em] text-ink-500 uppercase">
          Operasional
        </p>
        <ul className="mt-2 flex flex-col gap-1">
          {mainNav.map(({ href, label, icon: Icon }) => {
            const active = isActive(pathname, href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold transition-colors",
                    active
                      ? "bg-brand-100 text-brand-600"
                      : "text-ink-600 hover:bg-surface-muted hover:text-brand-600",
                  )}
                >
                  <Icon className="size-4.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                  <span className="min-w-0 flex-1 truncate">{label}</span>
                  {href === "/admin/krs" && pending > 0 ? (
                    <span className="grid min-w-6 place-items-center rounded-full bg-brand-600 px-1.5 py-0.5 text-xs font-bold tabular-nums text-white">
                      {pending}
                    </span>
                  ) : null}
                </Link>
              </li>
            );
          })}
        </ul>

        <p className="mt-5 px-3 text-xs font-semibold tracking-[0.12em] text-ink-500 uppercase">
          Lintas portal
        </p>
        <ul className="mt-2 flex flex-col gap-1">
          {secondaryNav.map(({ href, label, icon: Icon }) => (
            <li key={href}>
              <Link
                href={href}
                className="flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold text-ink-500 transition-colors hover:bg-surface-soft hover:text-brand-700"
              >
                <Icon className="size-4.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                <span className="min-w-0 flex-1 truncate">{label}</span>
                <ArrowLeftRight className="size-3.5 shrink-0" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-4 border-t border-line pt-3">
        <div className="flex items-center gap-2.5 rounded-2xl bg-surface-soft p-2">
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-700 text-xs font-bold text-cream-50">
            DL
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-semibold text-ink-900">
              {adminProfile.name}
            </span>
            <span className="block truncate text-xs text-ink-500">{adminProfile.role}</span>
          </span>
          <Link
            href="/masuk"
            aria-label="Keluar dari portal admin"
            className="grid size-8 shrink-0 place-items-center rounded-full text-ink-500 hover:bg-surface hover:text-brand-700"
          >
            <LogOut className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </aside>
  );
}
