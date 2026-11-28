import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Logo } from "@/components/logo";
import { MasukForm } from "@/components/masuk-form";

export const metadata: Metadata = {
  title: "Masuk",
  description: "Masuk CampusNest dengan email kampus.",
};

export default function MasukPage() {
  return (
    <div className="bg-aurora min-h-dvh">
      <header className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-5">
        <Link href="/" className="rounded-sm" aria-label="CampusNest, kembali ke beranda">
          <Logo />
        </Link>
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-1.5 rounded-pill px-3 text-sm font-semibold text-brand-700 hover:bg-surface/70"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Beranda
        </Link>
      </header>

      <main id="konten" className="pb-16">
        <MasukForm />
      </main>
    </div>
  );
}
