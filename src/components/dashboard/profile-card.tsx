import Link from "next/link";
import { AvatarIllustration } from "@/components/illustrations";

const radius = 26;
const circumference = 2 * Math.PI * radius;
const used = 2;
const max = 3;
const offset = circumference * (1 - used / max);

export function ProfileCard() {
  return (
    <article className="card-soft p-5">
      <div className="flex items-center gap-3">
        <AvatarIllustration className="size-14" />
        <div>
          <h2 className="font-display text-lg font-bold text-ink-900">
            Raya Putri
          </h2>
          <p className="text-sm text-ink-500">Mahasiswa · Informatika 2023</p>
        </div>
      </div>

      <div className="mt-5 flex items-center gap-4 rounded-2xl bg-mist-50 p-4">
        <div className="relative size-[72px] shrink-0">
          <svg
            viewBox="0 0 72 72"
            role="img"
            aria-label={`${used} dari ${max} kuota pengajuan pending terpakai`}
            className="size-full -rotate-90"
          >
            <circle
              cx="36"
              cy="36"
              r={radius}
              fill="none"
              className="stroke-mist-100"
              strokeWidth="9"
            />
            <circle
              cx="36"
              cy="36"
              r={radius}
              fill="none"
              className="stroke-lilac-500"
              strokeWidth="9"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
            />
          </svg>
          <span className="absolute inset-0 grid place-items-center font-display text-sm font-extrabold tabular-nums text-ink-900">
            {used}/{max}
          </span>
        </div>
        <div>
          <p className="text-sm font-semibold text-ink-900">Kuota pending</p>
          <p className="text-xs text-ink-500">
            {used} dari {max} slot terpakai
          </p>
          <p className="mt-1 text-xs text-ink-500">
            Batalkan yang tidak jadi agar kuota kembali.
          </p>
        </div>
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-surface-soft p-3">
          <dt className="text-xs text-ink-500">Booking minggu ini</dt>
          <dd className="font-display text-2xl font-extrabold tabular-nums text-ink-900">
            4
          </dd>
        </div>
        <div className="rounded-2xl bg-surface-soft p-3">
          <dt className="text-xs text-ink-500">Disetujui</dt>
          <dd className="font-display text-2xl font-extrabold tabular-nums text-ink-900">
            1
          </dd>
        </div>
      </dl>

      <Link
        href="/booking-saya"
        className="mt-4 inline-flex text-sm font-semibold text-brand-700 hover:underline"
      >
        Lihat semua booking
      </Link>
    </article>
  );
}
