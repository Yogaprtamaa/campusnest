import type { Metadata } from "next";
import { Check, Clock, X } from "lucide-react";
import { BookingList } from "@/components/booking-list";

export const metadata: Metadata = {
  title: "Booking Saya",
  description:
    "Status pengajuan peminjaman ruangan: pending, disetujui, dan ditolak.",
};

const statusNotes = [
  {
    label: "Pending",
    Icon: Clock,
    body: "Menunggu review admin. Slot ditahan sementara.",
    tone: "border-status-pending bg-cream-100 text-brand-900",
  },
  {
    label: "Disetujui",
    Icon: Check,
    body: "Slot terkonfirmasi dan tidak bisa dipesan orang lain.",
    tone: "border-brand-500 bg-brand-100 text-brand-900",
  },
  {
    label: "Ditolak",
    Icon: X,
    body: "Alasan penolakan wajib diisi admin.",
    tone: "border-action bg-action text-white",
  },
];

export default function BookingSayaPage() {
  return (
    <div className="mx-auto max-w-3xl pb-4">
      <p className="type-eyebrow text-brand-700">Akun demo</p>
      <h1 className="type-h1 mt-2 text-ink-900">Booking Saya</h1>
      <p className="type-body mt-2 text-ink-500">
        Pengajuan pending, disetujui, dan riwayat penolakan. Semua data di
        halaman ini sintetis.
      </p>

      <BookingList />

      <section className="card-soft mt-6 p-4 sm:p-5">
        <h2 className="type-h3 text-ink-900">Arti status</h2>
        <ul className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {statusNotes.map(({ label, Icon, body, tone }) => (
            <li key={label} className="rounded-2xl bg-surface-soft p-3">
              <span
                className={`inline-flex items-center gap-1.5 rounded-pill border px-2.5 py-1 text-xs font-semibold ${tone}`}
              >
                <Icon
                  className="size-3.5"
                  strokeWidth={2.5}
                  aria-hidden="true"
                />
                {label}
              </span>
              <p className="mt-2 text-sm text-ink-500">{body}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
