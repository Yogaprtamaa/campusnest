import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

const tones = {
  mist: "bg-mist-50 text-lilac-600",
  mint: "bg-mint-50 text-brand-700",
  peach: "bg-peach-100 text-action-hover",
  sun: "bg-sun-100 text-brand-900",
} as const;

export function StatTile({
  icon: Icon,
  label,
  value,
  hint,
  tone = "mist",
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  hint?: string;
  tone?: keyof typeof tones;
}) {
  return (
    <article className="card-soft min-w-0 p-3.5 sm:p-4">
      <div className="flex items-start justify-between gap-2 sm:gap-3">
        <p className="text-xs font-medium text-ink-500 sm:text-sm">{label}</p>
        <span
          className={cn(
            "grid size-8 shrink-0 place-items-center rounded-full sm:size-9",
            tones[tone],
          )}
        >
          <Icon className="size-4" strokeWidth={2} aria-hidden="true" />
        </span>
      </div>
      <p className="mt-2 break-words font-display text-lg font-extrabold tracking-tight tabular-nums text-ink-900 sm:text-2xl">
        {value}
      </p>
      {hint ? <p className="mt-1 text-xs leading-snug text-ink-500">{hint}</p> : null}
    </article>
  );
}
