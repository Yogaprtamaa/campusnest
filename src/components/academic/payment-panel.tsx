"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  CreditCard,
  ReceiptText,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import {
  formatRupiah,
  type Invoice,
} from "@/lib/student-data";

const statusStyles = {
  unpaid: "bg-sun-100 text-brand-900",
  paid: "bg-mint-100 text-brand-700",
  overdue: "bg-peach-100 text-action-hover",
} as const;

const statusLabels = {
  unpaid: "Belum dibayar",
  paid: "Lunas",
  overdue: "Terlambat",
} as const;

export function PaymentPanel({
  invoices,
  methods,
}: {
  invoices: Invoice[];
  methods: { id: string; label: string; detail: string }[];
}) {
  const [items, setItems] = useState(invoices);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [method, setMethod] = useState(methods[0].id);
  const [notice, setNotice] = useState<string | null>(null);

  const unpaid = items.filter((invoice) => invoice.status !== "paid");
  const paid = items.filter((invoice) => invoice.status === "paid");
  const totalUnpaid = unpaid.reduce(
    (total, invoice) => total + invoice.amount,
    0,
  );
  const totalPaid = paid.reduce((total, invoice) => total + invoice.amount, 0);
  const active = items.find((invoice) => invoice.id === activeId);

  function pay() {
    if (!active) return;
    setItems((current) =>
      current.map((invoice) =>
        invoice.id === active.id
          ? { ...invoice, status: "paid" as const, paidLabel: "Hari ini" }
          : invoice,
      ),
    );
    setNotice(
      `Pembayaran ${formatRupiah(active.amount)} untuk ${active.title} berhasil. Ini transaksi mock, tidak ada uang yang berpindah.`,
    );
    setActiveId(null);
  }

  return (
    <div className="space-y-5">
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <article className="card-soft bg-peach-100 p-4">
          <p className="inline-flex items-center gap-1.5 text-sm text-brand-900">
            <Wallet className="size-4" aria-hidden="true" />
            Total tagihan
          </p>
          <p className="mt-1 font-display text-xl font-extrabold text-ink-900">
            {formatRupiah(totalUnpaid)}
          </p>
          <p className="mt-1 text-xs text-brand-900/80">
            {unpaid.length} tagihan belum dibayar
          </p>
        </article>
        <article className="card-soft p-4">
          <p className="text-sm text-ink-500">Sudah dibayar</p>
          <p className="mt-1 font-display text-xl font-extrabold text-ink-900">
            {formatRupiah(totalPaid)}
          </p>
          <p className="mt-1 text-xs text-ink-500">
            {paid.length} transaksi tercatat
          </p>
        </article>
        <article className="card-soft bg-mint-50 p-4">
          <p className="inline-flex items-center gap-1.5 text-sm text-brand-900">
            <ShieldCheck className="size-4" aria-hidden="true" />
            Status akses KRS
          </p>
          <p className="mt-1 font-display text-xl font-extrabold text-ink-900">
            {totalUnpaid === 0 ? "Terbuka" : "Ditahan"}
          </p>
          <p className="mt-1 text-xs text-ink-500">
            {totalUnpaid === 0
              ? "Semua tagihan lunas"
              : "Lunasi UKT untuk membuka validasi"}
          </p>
        </article>
      </section>

      {notice ? (
        <div
          role="status"
          className="flex items-start gap-2 rounded-2xl border border-brand-500/25 bg-mint-50 px-4 py-3 text-sm text-ink-900"
        >
          <CheckCircle2
            className="mt-0.5 size-4 shrink-0 text-brand-700"
            aria-hidden="true"
          />
          {notice}
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
        <article className="card-soft p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="type-h3 text-ink-900">Tagihan aktif</h3>
              <p className="mt-1 text-sm text-ink-500">
                Pilih tagihan untuk melihat simulasi pembayaran.
              </p>
            </div>
            <span className="rounded-pill bg-surface-soft px-2.5 py-1 text-xs font-semibold text-ink-700">
              {unpaid.length} belum lunas
            </span>
          </div>

          {unpaid.length === 0 ? (
            <p className="mt-4 rounded-2xl border border-dashed border-line bg-surface-soft px-4 py-6 text-center text-sm text-ink-500">
              Semua tagihan sudah lunas. Tidak ada aksi yang diperlukan.
            </p>
          ) : (
            <ul className="mt-4 space-y-3">
              {unpaid.map((invoice) => (
                <li
                  key={invoice.id}
                  className={cn(
                    "rounded-2xl border p-4",
                    activeId === invoice.id
                      ? "border-brand-500/40 bg-mint-50"
                      : "border-line bg-surface-soft",
                  )}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs text-ink-500">{invoice.id}</p>
                      <h4 className="mt-0.5 text-sm font-semibold text-ink-900">
                        {invoice.title}
                      </h4>
                      <p className="mt-0.5 text-xs text-ink-500">
                        {invoice.period} · jatuh tempo {invoice.dueLabel}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-display text-lg font-extrabold text-ink-900">
                        {formatRupiah(invoice.amount)}
                      </p>
                      <span
                        className={cn(
                          "mt-1 inline-flex items-center gap-1 rounded-pill px-2 py-0.5 text-xs font-semibold",
                          statusStyles[invoice.status],
                        )}
                      >
                        <Clock className="size-3" aria-hidden="true" />
                        {statusLabels[invoice.status]}
                      </span>
                    </div>
                  </div>
                  <div className="mt-3 flex justify-end">
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => {
                        setActiveId(invoice.id);
                        setNotice(null);
                      }}
                    >
                      <CreditCard className="size-4" aria-hidden="true" />
                      Bayar
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-6">
            <h3 className="type-h3 text-ink-900">Riwayat pembayaran</h3>
            {paid.length === 0 ? (
              <p className="mt-3 text-sm text-ink-500">
                Belum ada pembayaran tercatat.
              </p>
            ) : (
              <ul className="mt-3 divide-y divide-line">
                {paid.map((invoice) => (
                  <li
                    key={invoice.id}
                    className="flex flex-wrap items-center justify-between gap-3 py-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-ink-900">
                        {invoice.title}
                      </p>
                      <p className="text-xs text-ink-500">
                        {invoice.id} · dibayar {invoice.paidLabel}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-semibold tabular-nums text-ink-900">
                        {formatRupiah(invoice.amount)}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-pill bg-mint-100 px-2 py-0.5 text-xs font-semibold text-brand-700">
                        <CheckCircle2
                          className="size-3"
                          aria-hidden="true"
                        />
                        Lunas
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </article>

        <aside className="min-w-0">
          <article className="card-soft p-5 xl:sticky xl:top-6">
            <div className="flex items-center gap-2">
              <span className="grid size-9 place-items-center rounded-full bg-mist-50 text-lilac-600">
                <ReceiptText
                  className="size-4"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </span>
              <h3 className="type-h3 text-ink-900">Pembayaran</h3>
            </div>

            {active ? (
              <>
                <p className="mt-3 text-xs text-ink-500">{active.id}</p>
                <p className="text-sm font-semibold text-ink-900">
                  {active.title}
                </p>
                <p className="mt-2 font-display text-2xl font-extrabold text-ink-900">
                  {formatRupiah(active.amount)}
                </p>
                <p className="mt-1 text-xs text-ink-500">
                  Jatuh tempo {active.dueLabel}
                </p>

                <fieldset className="mt-4">
                  <legend className="text-sm font-medium text-ink-900">
                    Metode pembayaran
                  </legend>
                  <div className="mt-2 space-y-2">
                    {methods.map((option) => (
                      <label
                        key={option.id}
                        className={cn(
                          "flex cursor-pointer items-start gap-2.5 rounded-2xl border px-3 py-2.5",
                          method === option.id
                            ? "border-brand-500/40 bg-mint-50"
                            : "border-line bg-surface-soft",
                        )}
                      >
                        <input
                          type="radio"
                          name="metode-pembayaran"
                          value={option.id}
                          checked={method === option.id}
                          onChange={() => setMethod(option.id)}
                          className="mt-1 accent-brand-700"
                        />
                        <span>
                          <span className="block text-sm font-semibold text-ink-900">
                            {option.label}
                          </span>
                          <span className="block text-xs text-ink-500">
                            {option.detail}
                          </span>
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <Button type="button" className="mt-4 w-full" onClick={pay}>
                  <CreditCard className="size-4" aria-hidden="true" />
                  Bayar sekarang
                </Button>
                <button
                  type="button"
                  onClick={() => setActiveId(null)}
                  className="mt-2 w-full rounded-pill px-3 py-2 text-xs font-semibold text-ink-500 hover:bg-surface-soft"
                >
                  Batalkan pilihan
                </button>
                <p className="mt-3 text-xs text-ink-500">
                  Mock payment: tidak ada transaksi nyata dan tidak ada data
                  kartu yang diminta.
                </p>
              </>
            ) : (
              <div className="mt-3 rounded-2xl border border-dashed border-line bg-surface-soft px-4 py-6 text-center">
                <p className="text-sm font-semibold text-ink-900">
                  Belum ada tagihan dipilih
                </p>
                <p className="mt-1 text-xs text-ink-500">
                  Pilih tombol Bayar pada tagihan di samping untuk melihat
                  simulasi.
                </p>
              </div>
            )}
          </article>
        </aside>
      </div>
    </div>
  );
}
