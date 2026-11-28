import Link from "next/link";
import { ArrowLeft, Info } from "lucide-react";
import { PaymentPanel } from "@/components/academic/payment-panel";
import {
  invoices,
  paymentMethods,
  student,
} from "@/lib/student-data";

export const metadata = {
  title: "Keuangan",
  description: "Tagihan, riwayat pembayaran, dan simulasi pembayaran.",
};

export default function KeuanganPage() {
  return (
    <div className="space-y-5 pb-4">
      <Link
        href="/akademik"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:underline"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Kembali ke Akademik
      </Link>

      <div>
        <p className="type-eyebrow text-brand-700">
          Keuangan mahasiswa · {student.period}
        </p>
        <h2 className="type-h1 mt-1 text-ink-900">Tagihan & Pembayaran</h2>
        <p className="type-body mt-2 max-w-2xl text-ink-500">
          Lihat tagihan semester ini dan coba alur pembayaran. Semua transaksi
          di halaman ini adalah simulasi.
        </p>
      </div>

      <div className="flex items-start gap-2 rounded-2xl border border-line bg-surface px-4 py-3 text-sm text-ink-700">
        <Info
          className="mt-0.5 size-4 shrink-0 text-lilac-600"
          aria-hidden="true"
        />
        Pembayaran memakai mock gateway. Tidak ada permintaan nomor kartu dan
        tidak ada uang yang berpindah.
      </div>

      <PaymentPanel invoices={invoices} methods={paymentMethods} />
    </div>
  );
}
