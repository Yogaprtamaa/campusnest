import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Clock,
  Minus,
  RotateCcw,
  Users,
  X,
  XCircle,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";
import type {
  ClassStatus,
  InvoiceStatus,
  KrsStatus,
  PaymentStatus,
  StudentStatus,
  VerificationStatus,
} from "@/lib/admin-data";

type Tone = "mint" | "sun" | "peach" | "mist" | "neutral";

const tones: Record<Tone, string> = {
  mint: "border-brand-500 bg-brand-100 text-brand-900",
  sun: "border-status-pending bg-sun-100 text-brand-900",
  peach: "border-action bg-peach-100 text-action-hover",
  mist: "border-lilac-500 bg-mist-100 text-lilac-600",
  neutral: "border-dashed border-status-off bg-cream-50 text-ink-500",
};

function AdminChip({
  label,
  Icon,
  tone,
  className,
}: {
  label: string;
  Icon: LucideIcon;
  tone: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-pill border px-2.5 py-1 text-xs font-semibold whitespace-nowrap",
        tones[tone],
        className,
      )}
    >
      <Icon className="size-3.5" strokeWidth={2.5} aria-hidden="true" />
      {label}
    </span>
  );
}

const krsConfig: Record<
  KrsStatus,
  { label: string; Icon: LucideIcon; tone: Tone }
> = {
  pending: { label: "Menunggu", Icon: Clock, tone: "sun" },
  approved: { label: "Disetujui", Icon: CheckCircle2, tone: "mint" },
  revision: { label: "Perlu revisi", Icon: RotateCcw, tone: "mist" },
  rejected: { label: "Ditolak", Icon: XCircle, tone: "peach" },
};

export function KrsStatusChip({
  status,
  className,
}: {
  status: KrsStatus;
  className?: string;
}) {
  const { label, Icon, tone } = krsConfig[status];
  return <AdminChip label={label} Icon={Icon} tone={tone} className={className} />;
}

const paymentConfig: Record<
  PaymentStatus,
  { label: string; Icon: LucideIcon; tone: Tone }
> = {
  Lunas: { label: "Lunas", Icon: CheckCircle2, tone: "mint" },
  Sebagian: { label: "Sebagian", Icon: Clock, tone: "sun" },
  Menunggak: { label: "Menunggak", Icon: AlertTriangle, tone: "peach" },
};

export function PaymentChip({
  status,
  className,
}: {
  status: PaymentStatus;
  className?: string;
}) {
  const { label, Icon, tone } = paymentConfig[status];
  return <AdminChip label={label} Icon={Icon} tone={tone} className={className} />;
}

const studentConfig: Record<
  StudentStatus,
  { label: string; Icon: LucideIcon; tone: Tone }
> = {
  Aktif: { label: "Aktif", Icon: Check, tone: "mint" },
  Cuti: { label: "Cuti", Icon: Clock, tone: "sun" },
  Nonaktif: { label: "Nonaktif", Icon: Minus, tone: "neutral" },
};

export function StudentStatusChip({
  status,
  className,
}: {
  status: StudentStatus;
  className?: string;
}) {
  const { label, Icon, tone } = studentConfig[status];
  return <AdminChip label={label} Icon={Icon} tone={tone} className={className} />;
}

const classConfig: Record<
  ClassStatus,
  { label: string; Icon: LucideIcon; tone: Tone }
> = {
  Dibuka: { label: "Dibuka", Icon: Check, tone: "mint" },
  Penuh: { label: "Penuh", Icon: Users, tone: "sun" },
  Ditutup: { label: "Ditutup", Icon: Minus, tone: "neutral" },
};

export function ClassStatusChip({
  status,
  className,
}: {
  status: ClassStatus;
  className?: string;
}) {
  const { label, Icon, tone } = classConfig[status];
  return <AdminChip label={label} Icon={Icon} tone={tone} className={className} />;
}

const invoiceConfig: Record<
  InvoiceStatus,
  { label: string; Icon: LucideIcon; tone: Tone }
> = {
  Lunas: { label: "Lunas", Icon: CheckCircle2, tone: "mint" },
  "Belum bayar": { label: "Belum bayar", Icon: Clock, tone: "sun" },
  Terlambat: { label: "Terlambat", Icon: AlertTriangle, tone: "peach" },
};

export function InvoiceStatusChip({
  status,
  className,
}: {
  status: InvoiceStatus;
  className?: string;
}) {
  const { label, Icon, tone } = invoiceConfig[status];
  return <AdminChip label={label} Icon={Icon} tone={tone} className={className} />;
}

const verificationConfig: Record<
  VerificationStatus,
  { label: string; Icon: LucideIcon; tone: Tone }
> = {
  Menunggu: { label: "Menunggu", Icon: Clock, tone: "sun" },
  Terverifikasi: { label: "Terverifikasi", Icon: CheckCircle2, tone: "mint" },
  Ditolak: { label: "Ditolak", Icon: X, tone: "peach" },
};

export function VerificationStatusChip({
  status,
  className,
}: {
  status: VerificationStatus;
  className?: string;
}) {
  const { label, Icon, tone } = verificationConfig[status];
  return <AdminChip label={label} Icon={Icon} tone={tone} className={className} />;
}
