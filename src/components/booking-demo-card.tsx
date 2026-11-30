import { AlertTriangle, ArrowRight } from "lucide-react";
import { StatusChip } from "@/components/status-chip";
import { ButtonLink } from "@/components/ui/button";

export function BookingDemoCard() {
  return (
    <div className="card-soft p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3 border-b border-line pb-4">
        <div>
          <p className="type-eyebrow text-brand-700">Contoh pengajuan</p>
          <p className="mt-1 font-display text-lg font-bold text-ink-900">
            Ruang 3.02
          </p>
        </div>
        <StatusChip status="booked" />
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-4 text-sm">
        <div>
          <dt className="text-ink-500">Tanggal</dt>
          <dd className="font-semibold text-ink-900">Kam, 26 Nov 2026</dd>
        </div>
        <div>
          <dt className="text-ink-500">Waktu</dt>
          <dd className="font-semibold tabular-nums text-ink-900">
            10.00–12.00
          </dd>
        </div>
        <div>
          <dt className="text-ink-500">Keperluan</dt>
          <dd className="font-semibold text-ink-900">Rapat divisi</dd>
        </div>
        <div>
          <dt className="text-ink-500">Peserta</dt>
          <dd className="font-semibold tabular-nums text-ink-900">
            18 orang
          </dd>
        </div>
      </dl>

      <div
        role="alert"
        className="mt-4 rounded-2xl border border-action/25 bg-peach-100 p-4"
      >
        <p className="flex items-start gap-2 text-sm font-semibold text-action-hover">
          <AlertTriangle
            className="mt-0.5 size-4 shrink-0"
            aria-hidden="true"
          />
          Ruang 3.02 sudah dipesan 10.00–12.00.
        </p>
        <p className="mt-2 text-sm text-ink-700">
          Slot kosong terdekat:{" "}
          <strong className="font-semibold tabular-nums text-ink-900">
            12.00–14.00
          </strong>
          .
        </p>
        <ButtonLink
          href="/peta"
          variant="secondary"
          size="sm"
          className="mt-3 w-full sm:w-auto"
        >
          Pilih 12.00–14.00
          <ArrowRight className="size-4" aria-hidden="true" />
        </ButtonLink>
      </div>

      <p className="mt-3 text-xs text-ink-500">
        Ditolak oleh constraint{" "}
        <code className="break-all rounded-sm bg-cream-100 px-1.5 py-0.5 font-mono sm:break-normal">
          bookings_no_overlap
        </code>{" "}
        di PostgreSQL, bukan validasi di browser.
      </p>
    </div>
  );
}
