import Link from "next/link";
import { Logo } from "@/components/logo";
import { ButtonLink } from "@/components/ui/button";

const links = [
  { href: "/peta", label: "Peta" },
  { href: "/akademik", label: "Akademik" },
  { href: "/#alur", label: "Cara booking" },
  { href: "/#batas", label: "Batas prototipe" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-4 sm:pt-4">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 rounded-full border border-white/70 bg-surface px-4 shadow-card sm:px-5">
        <Link
          href="/"
          className="rounded-full"
          aria-label="CampusNest, kembali ke beranda"
        >
          <Logo />
        </Link>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-5 lg:flex">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-semibold text-ink-700 hover:text-brand-700 hover:underline"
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
          <ButtonLink href="/peta" size="sm">
            Buka peta
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}
