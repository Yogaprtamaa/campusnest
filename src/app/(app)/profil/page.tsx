import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  CalendarDays,
  Clock,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { AvatarIllustration } from "@/components/illustrations";
import { ButtonLink } from "@/components/ui/button";
import { certificates, student } from "@/lib/student-data";

export const metadata = {
  title: "Profil Mahasiswa",
  description: "Data pribadi, akademik, dan kontak mahasiswa.",
};

const quickLinks = [
  { href: "/akademik/krs", label: "KRS", note: "18 SKS draf" },
  { href: "/akademik/khs", label: "KHS", note: "IPS 3,67" },
  { href: "/akademik/transkrip", label: "Transkrip", note: "77 SKS lulus" },
  { href: "/keuangan", label: "Keuangan", note: "2 tagihan aktif" },
];

export default function ProfilPage() {
  return (
    <div className="space-y-5 pb-4">
      <section className="card-soft overflow-hidden">
        <div className="bg-aurora px-5 py-6 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <span className="grid size-20 shrink-0 place-items-center rounded-full bg-surface shadow-card">
              <AvatarIllustration className="size-16" />
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="type-h1 text-ink-900">{student.name}</h2>
                <span className="inline-flex items-center gap-1 rounded-pill bg-mint-100 px-2.5 py-1 text-xs font-semibold text-brand-900">
                  <span className="size-2 rounded-full bg-brand-500" />
                  {student.status}
                </span>
              </div>
              <p className="mt-1 text-sm text-ink-500">
                {student.nim} · {student.program} · Semester{" "}
                {student.semester}
              </p>
              <p className="mt-0.5 text-xs text-ink-500">
                {student.scholarship}
              </p>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-3 px-5 py-4 sm:px-6">
          <ButtonLink href="/akademik/krs" size="sm">
            Isi KRS
          </ButtonLink>
          <ButtonLink
            href="/akademik/transkrip"
            size="sm"
            variant="secondary"
          >
            Lihat transkrip
          </ButtonLink>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <article className="card-soft p-5">
          <h3 className="type-h3 text-ink-900">Data pribadi</h3>
          <dl className="mt-4 space-y-3">
            <InfoRow icon={Mail} label="Email kampus" value={student.email} />
            <InfoRow icon={Phone} label="Telepon" value={student.phone} />
            <InfoRow icon={MapPin} label="Alamat" value={student.address} />
            <InfoRow
              icon={CalendarDays}
              label="Angkatan"
              value={String(student.cohort)}
            />
          </dl>
        </article>

        <article className="card-soft p-5">
          <h3 className="type-h3 text-ink-900">Data akademik</h3>
          <dl className="mt-4 space-y-3">
            <InfoRow
              icon={GraduationCap}
              label="Program studi"
              value={student.program}
            />
            <InfoRow
              icon={GraduationCap}
              label="Fakultas"
              value={student.faculty}
            />
            <InfoRow
              icon={ShieldCheck}
              label="Dosen PA"
              value={student.advisor}
            />
            <InfoRow
              icon={GraduationCap}
              label="IPK / SKS lulus"
              value={`${student.gpa.toFixed(2)} · ${student.totalSks} SKS`}
            />
          </dl>
        </article>
      </div>

      <section className="card-soft p-5">
        <h3 className="type-h3 text-ink-900">Akses cepat</h3>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {quickLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center justify-between gap-2 rounded-2xl bg-surface-soft px-3 py-3 transition-colors hover:bg-mist-100"
            >
              <span>
                <span className="block text-sm font-semibold text-ink-900">
                  {link.label}
                </span>
                <span className="block text-xs text-ink-500">
                  {link.note}
                </span>
              </span>
              <ArrowUpRight
                className="size-4 shrink-0 text-ink-500"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </section>

      <section className="card-soft p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="type-h3 text-ink-900">Sertifikat</h3>
            <p className="mt-0.5 text-xs text-ink-500">
              {certificates.length} dokumen ·{" "}
              {
                certificates.filter(
                  (certificate) => certificate.status === "verified",
                ).length
              }{" "}
              terverifikasi
            </p>
          </div>
          <Link
            href="/akademik/sertifikat"
            className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:underline"
          >
            Lihat semua
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
        <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {certificates.slice(0, 2).map((certificate) => {
            const verified = certificate.status === "verified";
            const StatusIcon = verified ? BadgeCheck : Clock;

            return (
              <li key={certificate.id}>
                <Link
                  href="/akademik/sertifikat"
                  className="flex items-start gap-3 rounded-2xl bg-surface-soft p-3 transition-colors hover:bg-mist-100"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-surface text-brand-700 shadow-card">
                    <Award
                      className="size-4"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-ink-900">
                      {certificate.title}
                    </span>
                    <span className="mt-0.5 block text-xs text-ink-500">
                      {certificate.kind} · {certificate.issuer}
                    </span>
                    <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-brand-700">
                      <StatusIcon
                        className="size-3.5"
                        strokeWidth={2.2}
                        aria-hidden="true"
                      />
                      {verified ? "Terverifikasi" : "Menunggu verifikasi"}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="card-soft flex flex-wrap items-center justify-between gap-3 p-5">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-full bg-sun-100 text-brand-900">
            <Wallet className="size-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-semibold text-ink-900">
              Tagihan semester ini
            </p>
            <p className="text-xs text-ink-500">
              UKT dan biaya praktikum belum dibayar.
            </p>
          </div>
        </div>
        <ButtonLink href="/keuangan" size="sm" variant="secondary">
          Buka keuangan
        </ButtonLink>
      </section>
    </div>
  );
}

function InfoRow({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Mail;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-mist-50 text-lilac-600">
        <Icon className="size-4" strokeWidth={2} aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <dt className="text-xs text-ink-500">{label}</dt>
        <dd className="text-sm font-semibold text-ink-900">{value}</dd>
      </div>
    </div>
  );
}
