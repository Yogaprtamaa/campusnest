import { DoorOpen } from "lucide-react";
import { cn } from "@/lib/cn";

export function Logo({
  tone = "light",
  className,
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <span className={cn("flex items-center gap-2", className)}>
      <span
        className={cn(
          "grid size-9 place-items-center rounded-sm",
          tone === "light"
            ? "bg-brand-700 text-cream-50"
            : "bg-cream-50 text-brand-900",
        )}
      >
        <DoorOpen className="size-5" strokeWidth={2} aria-hidden="true" />
      </span>
      <span
        className={cn(
          "font-display text-lg font-extrabold tracking-tight",
          tone === "light" ? "text-brand-900" : "text-cream-50",
        )}
      >
        CampusNest
      </span>
    </span>
  );
}
