import Link from "next/link";
import {
  ArrowLeft,
  Award,
  BadgeCheck,
  Clock,
  Download,
} from "lucide-react";
import { StatTile } from "@/components/academic/stat-tile";
import { cn } from "@/lib/cn";
import {
  certificates,
  type CertificateKind,
  type CertificateStatus,
} from "@/lib/student-data";

export const metadata = {
  title: "Sertifikat",
  description:
    "Sertifikat kompetensi, pelatihan, prestasi, dan organisasi mahasiswa.",
};

const kindClass: Record<CertificateKind, string> = {
  Kompetensi: "bg-mint-100 text-brand-900",
  Pelatihan: "bg-mist-100 text-lilac-600",
  Prestasi: "bg-sun-100 text-brand-900",
  Organisasi: "bg-peach-100 text-action-hover",
};

const statusMeta: Record<
  CertificateStatus,
  { label: string; className: string; icon: typeof BadgeCheck }
> = {
  verified: {
    label: "Terverifikasi",
    className: "border-brand-500/30 bg-mint-50 text-brand-900",
    icon: BadgeCheck,
  },
  pending: {
    label: "Menunggu verifikasi",
    className: "border-accent-yellow/60 bg-sun-100 text-brand-900",
    icon: Clock,
  },
};

export default function SertifikatPage() {
  const verified = certificates.filter(
    (certificate) => certificate.status === "verified",
  ).length;
  const pending = certificates.length - verified;

  return (
    <div className="space-y-5 pb-4">
      <Link
        href="/akademik"
        className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:underline"
      >
        <ArrowLeft className="size-3.5" aria-hidden="true" />
        Akademik
      </Link>

      <section className="card-soft overflow-hidden p-5 sm:p-6">
        <p className="type-eyebrow text-brand-700">Dokumen akademik</p>
        <h2 className="type-h1 mt-2 text-ink-900">Sertifikat</h2>
        <p className="type-body mt-2 max-w-xl text-ink-500">
          Kompetensi, pelatihan, prestasi, dan organisasi yang tercatat di
          portal. Sertifikat terverifikasi otomatis masuk draf SKPI saat kamu
          lulus.
        </p>
      </section>

      <section
        aria-label="Ringkasan sertifikat"
        className="grid grid-cols-2 gap-3 sm:grid-cols-3"
      >
        <StatTile
          icon={Award}
          label="Total sertifikat"
          value={String(certificates.length)}
          hint="Sejak semester 1"
          tone="mist"
        />
        <StatTile
          icon={BadgeCheck}
          label="Terverifikasi"
          value={String(verified)}
          hint="Siap masuk SKPI"
          tone="mint"
        />
        <StatTile
          icon={Clock}
          label="Menunggu verifikasi"
          value={String(pending)}
          hint="Diproses prodi"
          tone="sun"
        />
      </section>

      <section aria-label="Daftar sertifikat" className="grid gap-4 sm:grid-cols-2">
        {certificates.map((certificate) => {
          const status = statusMeta[certificate.status];
          const StatusIcon = status.icon;

          return (
            <article
              key={certificate.id}
              className="card-soft flex flex-col p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={cn(
                    "rounded-pill px-2.5 py-1 text-xs font-semibold",
                    kindClass[certificate.kind],
                  )}
                >
                  {certificate.kind}
                </span>
                <span
                  className={cn(
                    "inline-flex items-center gap-1 rounded-pill border px-2.5 py-1 text-xs font-semibold",
                    status.className,
                  )}
                >
                  <StatusIcon
                    className="size-3.5"
                    strokeWidth={2.2}
                    aria-hidden="true"
                  />
                  {status.label}
                </span>
              </div>

              <h3 className="type-h3 mt-3 text-ink-900">
                {certificate.title}
              </h3>
              <p className="mt-1 text-xs text-ink-500">
                {certificate.issuer} · {certificate.dateLabel}
              </p>
              <p className="mt-2 text-sm text-ink-700">
                {certificate.summary}
              </p>

              <div className="mt-4 flex flex-wrap items-end justify-between gap-3 border-t border-line pt-3">
                <div className="min-w-0">
                  <p className="text-xs text-ink-500">No. kredensial</p>
                  <p className="truncate text-sm font-semibold tracking-wide tabular-nums text-ink-900">
                    {certificate.credentialId}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-pill bg-surface-soft px-3 py-1.5 text-xs font-semibold text-ink-700">
                  <Download className="size-3.5" aria-hidden="true" />
                  Unduh PDF
                </span>
              </div>
            </article>
          );
        })}
      </section>

      <p className="text-xs text-ink-500">
        Semua sertifikat di halaman ini data demo. Tombol unduh hanya penanda
        prototipe; SKPI resmi diterbitkan BAAK setelah yudisium.
      </p>
    </div>
  );
}
