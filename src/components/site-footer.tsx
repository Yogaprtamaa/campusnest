import Link from "next/link";
import { Logo } from "@/components/logo";

const productLinks = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/akademik", label: "Akademik" },
  { href: "/kelas", label: "Kelas LMS" },
  { href: "/berita", label: "Portal Berita" },
  { href: "/peta", label: "Peta ruangan" },
  { href: "/booking-saya", label: "Booking Saya" },
  { href: "/masuk", label: "Masuk" },
];

export function SiteFooter() {
  return (
    <footer className="mx-auto max-w-6xl px-4 pb-10">
      <div className="card-soft p-6 sm:p-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[1.5fr_1fr_1.2fr]">
          <div>
            <Link
              href="/"
              className="inline-block rounded-full"
              aria-label="CampusNest, kembali ke beranda"
            >
              <Logo />
            </Link>
            <p className="mt-3 max-w-sm text-sm text-ink-500">
              Portal mahasiswa dan peminjaman ruangan kampus dalam satu alur.
              Prototipe untuk STACK 2026, GDGoC ITB.
            </p>
          </div>

          <nav aria-label="Tautan produk">
            <h2 className="type-eyebrow text-brand-700">Produk</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {productLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-ink-700 hover:text-brand-700 hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="type-eyebrow text-brand-700">Tentang prototipe</h2>
            <ul className="mt-3 space-y-2 text-sm text-ink-500">
              <li>Data demo sintetis, tanpa data pribadi nyata.</li>
              <li>Dibantu Claude, Gemini, dan DeepSeek; direview tim.</li>
              <li>Raya, Yoga, Ilham, Hilmy · Versi 0.2</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-line pt-6 text-xs text-ink-500 sm:flex-row sm:items-center sm:justify-between">
          <p>26 November 2026 · Prototipe satu gedung pilot.</p>
          <p>Next.js, Tailwind, dan Supabase (rencana).</p>
        </div>
      </div>
    </footer>
  );
}
