"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/logo";
import { ButtonLink } from "@/components/ui/button";

const links = [
  { href: "/peta", label: "Peta" },
  { href: "/akademik", label: "Akademik" },
  { href: "/berita", label: "Berita" },
  { href: "/#alur", label: "Cara booking" },
  { href: "/#batas", label: "Batas prototipe" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-4 sm:pt-4">
      <div className="mx-auto max-w-6xl">
        <div className="flex h-16 items-center justify-between gap-2 rounded-full border border-border bg-surface/95 px-3.5 shadow-card backdrop-blur-md sm:gap-3 sm:px-5">
          <Link
            href="/"
            className="min-w-0 rounded-full"
            aria-label="CampusNest, kembali ke beranda"
            onClick={() => setOpen(false)}
          >
            <Logo />
          </Link>

          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-5 lg:flex"
          >
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm font-semibold text-ink-700 transition-colors hover:text-brand-600 hover:underline"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ButtonLink
              href="/masuk"
              variant="secondary"
              size="sm"
              className="hidden sm:inline-flex"
            >
              Masuk
            </ButtonLink>
            <ButtonLink
              href="/peta"
              size="sm"
              className="h-10 px-4 text-xs sm:h-11 sm:px-5 sm:text-sm"
            >
              Buka peta
            </ButtonLink>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="mobile-site-menu"
              aria-label={open ? "Tutup menu navigasi" : "Buka menu navigasi"}
              onClick={() => setOpen((current) => !current)}
              className="grid size-10 shrink-0 place-items-center rounded-full border border-border bg-surface-muted text-ink-700 transition-colors hover:border-brand-200 hover:text-brand-600 lg:hidden"
            >
              {open ? (
                <X className="size-5" aria-hidden="true" />
              ) : (
                <Menu className="size-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {open ? (
          <nav
            id="mobile-site-menu"
            aria-label="Navigasi mobile"
            className="mt-2 rounded-2xl border border-border bg-surface p-3 shadow-float lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-11 items-center rounded-xl px-3.5 text-sm font-semibold text-ink-900 transition-colors hover:bg-brand-100 hover:text-brand-600"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-border pt-3 sm:hidden">
              <ButtonLink
                href="/masuk"
                variant="secondary"
                size="sm"
                className="w-full"
                onClick={() => setOpen(false)}
              >
                Masuk
              </ButtonLink>
              <ButtonLink
                href="/dashboard"
                size="sm"
                className="w-full"
                onClick={() => setOpen(false)}
              >
                Dashboard
              </ButtonLink>
            </div>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
