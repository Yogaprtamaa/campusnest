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
            ? "bg-brand-600 text-white"
            : "bg-white text-brand-600",
        )}
      >
        <DoorOpen className="size-5" strokeWidth={2} aria-hidden="true" />
      </span>
      <span
        className={cn(
          "font-display text-lg font-extrabold tracking-tight",
          tone === "light" ? "text-ink-900" : "text-white",
        )}
      >
        CampusNest
      </span>
    </span>
  );
}
