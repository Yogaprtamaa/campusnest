import { cn } from "@/lib/cn";

const legend = [
  { label: "Kosong", swatch: "swatch-empty" },
  { label: "Pending", swatch: "swatch-pending" },
  { label: "Terisi", swatch: "swatch-booked" },
  { label: "Nonaktif", swatch: "swatch-off" },
];

export function StatusLegend({ className }: { className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-x-4 gap-y-2", className)}>
      {legend.map((item) => (
        <li
          key={item.label}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-700"
        >
          <span
            aria-hidden="true"
            className={`size-5 rounded-[3px] ${item.swatch}`}
          />
          {item.label}
        </li>
      ))}
    </ul>
  );
}
