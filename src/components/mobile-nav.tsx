"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CalendarCheck,
  GraduationCap,
  LayoutDashboard,
  Map,
} from "lucide-react";
import { cn } from "@/lib/cn";

const items = [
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
    match: ["/akademik", "/kelas", "/jadwal", "/keuangan"],
  },
  { href: "/peta", label: "Ruang", icon: Map, match: ["/peta"] },
  {
    href: "/booking-saya",
    label: "Booking",
    icon: CalendarCheck,
    match: ["/booking-saya"],
  },
];

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navigasi bawah"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/70 bg-surface md:hidden"
    >
      <ul className="mx-auto flex max-w-md items-stretch justify-around px-2">
        {items.map(({ href, label, icon: Icon, match }) => {
          const active = match.some(
            (path) => pathname === path || pathname.startsWith(`${path}/`),
          );

          return (
            <li key={label} className="flex-1">
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex min-h-14 flex-col items-center justify-center gap-1 rounded-sm px-2 py-2 text-xs font-semibold",
                  active
                    ? "text-brand-700"
                    : "text-ink-500 hover:text-brand-700",
                )}
              >
                <Icon className="size-5" strokeWidth={2} aria-hidden="true" />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
