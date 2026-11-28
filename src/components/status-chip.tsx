import { Check, Clock, Minus, X } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";
import type { RoomStatus } from "@/lib/pilot-data";

type StatusConfig = {
  label: string;
  Icon: LucideIcon;
  tone: string;
};

export const statusChipConfig: Record<RoomStatus, StatusConfig> = {
  empty: {
    label: "Kosong",
    Icon: Check,
    tone: "border-brand-500 bg-brand-100 text-brand-900",
  },
  pending: {
    label: "Pending",
    Icon: Clock,
    tone: "border-status-pending bg-cream-100 text-brand-900",
  },
  booked: {
    label: "Terisi",
    Icon: X,
    tone: "border-action bg-action text-white",
  },
  off: {
    label: "Nonaktif",
    Icon: Minus,
    tone: "border-dashed border-status-off bg-cream-50 text-ink-500",
  },
};

export function StatusChip({
  status,
  className,
}: {
  status: RoomStatus;
  className?: string;
}) {
  const { label, Icon, tone } = statusChipConfig[status];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-pill border px-2.5 py-1 text-xs font-semibold whitespace-nowrap",
        tone,
        className,
      )}
    >
      <Icon aria-hidden="true" className="size-3.5" strokeWidth={2.5} />
      {label}
    </span>
  );
}
