"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, Clock, Minus, X } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/cn";

type BookingStatus = "pending" | "approved" | "rejected" | "cancelled";

type DemoBooking = {
  id: string;
  room: string;
  roomName: string;
  date: string;
  time: string;
  purpose: string;
  people: number;
  status: BookingStatus;
  note?: string;
};

const initialBookings: DemoBooking[] = [
  {
    id: "b1",
    room: "3.03",
    roomName: "Lab Jaringan",
    date: "Kam, 26 Nov 2026",
    time: "13.00–15.00",
    purpose: "Praktikum jaringan",
    people: 28,
    status: "pending",
  },
  {
    id: "b2",
    room: "2.03",
    roomName: "Lab Basis Data",
    date: "Jum, 27 Nov 2026",
    time: "08.00–10.00",
    purpose: "Belajar kelompok",
    people: 12,
    status: "pending",
  },
  {
    id: "b3",
    room: "3.02",
    roomName: "Ruang Kuliah",
    date: "Kam, 26 Nov 2026",
    time: "10.00–12.00",
    purpose: "Rapat divisi",
    people: 18,
    status: "approved",
  },
  {
    id: "b4",
    room: "1.04",
    roomName: "Ruang Rapat",
    date: "Rab, 25 Nov 2026",
    time: "15.00–17.00",
    purpose: "Rapat himpunan",
    people: 14,
    status: "rejected",
    note: "Bentrok dengan jadwal fakultas.",
  },
];

const statusConfig: Record<
  BookingStatus,
  { label: string; Icon: LucideIcon; tone: string }
> = {
  pending: {
    label: "Pending",
    Icon: Clock,
    tone: "border-status-pending bg-cream-100 text-brand-900",
  },
  approved: {
    label: "Disetujui",
    Icon: Check,
    tone: "border-brand-500 bg-brand-100 text-brand-900",
  },
  rejected: {
    label: "Ditolak",
    Icon: X,
    tone: "border-action bg-action text-white",
  },
  cancelled: {
    label: "Dibatalkan",
    Icon: Minus,
    tone: "border-dashed border-status-off bg-surface-soft text-ink-500",
  },
};

export function BookingList() {
  const [bookings, setBookings] = useState(initialBookings);
  const [message, setMessage] = useState("");

  const pending = bookings.filter((item) => item.status === "pending").length;
  const approved = bookings.filter((item) => item.status === "approved").length;
  const rejected = bookings.filter((item) => item.status === "rejected").length;

  function cancelBooking(booking: DemoBooking) {
    setBookings((current) =>
      current.map((item) =>
        item.id === booking.id ? { ...item, status: "cancelled" } : item,
      ),
    );
    setMessage(
      `Pengajuan ${booking.room} dibatalkan. Kuota pending kembali.`,
    );
  }

  return (
    <div>
      <dl className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="card-soft p-4">
          <dt className="text-xs font-semibold text-ink-500">
            Menunggu review
          </dt>
          <dd className="mt-1 font-display text-3xl font-extrabold tabular-nums text-brand-700">
            {pending}
          </dd>
          <p className="mt-1 text-xs text-ink-500">Slot ditahan sementara</p>
        </div>
        <div className="card-soft p-4">
          <dt className="text-xs font-semibold text-ink-500">Disetujui</dt>
          <dd className="mt-1 font-display text-3xl font-extrabold tabular-nums text-brand-700">
            {approved}
          </dd>
          <p className="mt-1 text-xs text-ink-500">Tidak bisa dipesan orang lain</p>
        </div>
        <div className="card-soft p-4">
          <dt className="text-xs font-semibold text-ink-500">Ditolak</dt>
          <dd className="mt-1 font-display text-3xl font-extrabold tabular-nums text-action-hover">
            {rejected}
          </dd>
          <p className="mt-1 text-xs text-ink-500">Alasan wajib diisi admin</p>
        </div>
      </dl>

      {message && (
        <p
          role="status"
          className="mt-4 rounded-2xl border border-brand-500 bg-brand-100 px-4 py-3 text-sm font-semibold text-brand-900"
        >
          {message}
        </p>
      )}

      <article className="card-soft mt-5 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line p-5">
          <div>
            <p className="type-eyebrow text-brand-700">Daftar pengajuan</p>
            <h2 className="type-h3 mt-1 text-ink-900">
              {bookings.length} booking minggu ini
            </h2>
          </div>
          <ButtonLink href="/peta" size="sm">
            Ajukan baru
          </ButtonLink>
        </div>

        <ul className="divide-y divide-line">
          {bookings.map((booking) => {
            const { label, Icon, tone } = statusConfig[booking.status];
            const canCancel = booking.status === "pending";

            return (
              <li key={booking.id} className="p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex gap-3">
                    <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-surface-soft font-display text-sm font-extrabold tabular-nums text-brand-700">
                      {booking.room}
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-ink-900">
                        {booking.roomName}
                      </h3>
                      <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-ink-500">
                        <span>{booking.date}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{booking.time}</span>
                      </p>
                    </div>
                  </div>

                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-pill border px-2.5 py-1 text-xs font-semibold",
                      tone,
                    )}
                  >
                    <Icon
                      className="size-3.5"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    {label}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-sm text-ink-700">
                    {booking.purpose} · {booking.people} orang
                  </p>

                  {canCancel ? (
                    <button
                      type="button"
                      onClick={() => cancelBooking(booking)}
                      className="min-h-11 rounded-pill px-1 text-sm font-semibold text-action-hover hover:underline"
                    >
                      Batalkan pengajuan
                    </button>
                  ) : booking.status === "rejected" ? (
                    <p className="text-sm font-semibold text-action-hover">
                      {booking.note}
                    </p>
                  ) : booking.status === "cancelled" ? (
                    <Link
                      href="/peta"
                      className="text-sm font-semibold text-brand-700 hover:underline"
                    >
                      Ajukan lagi
                    </Link>
                  ) : (
                    <Link
                      href="/peta"
                      className="text-sm font-semibold text-brand-700 hover:underline"
                    >
                      Lihat ruangan
                    </Link>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </article>
    </div>
  );
}
