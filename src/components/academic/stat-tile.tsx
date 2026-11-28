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
    <article className="card-soft min-w-0 p-4">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-ink-500">{label}</p>
        <span
          className={cn(
            "grid size-9 shrink-0 place-items-center rounded-full",
            tones[tone],
          )}
        >
          <Icon className="size-4" strokeWidth={2} aria-hidden="true" />
        </span>
      </div>
      <p className="mt-2 font-display text-2xl font-extrabold tracking-tight text-ink-900">
        {value}
      </p>
      {hint ? <p className="mt-1 text-xs text-ink-500">{hint}</p> : null}
    </article>
  );
}
