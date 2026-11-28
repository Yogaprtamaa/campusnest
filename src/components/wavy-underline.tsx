import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function WavyUnderline({
  children,
  tone = "yellow",
}: {
  children: ReactNode;
  tone?: "yellow" | "green";
}) {
  return (
    <span className="relative inline-block whitespace-nowrap">
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 200 12"
        preserveAspectRatio="none"
        className={cn(
          "absolute -bottom-1 left-0 h-2.5 w-full",
          tone === "yellow" ? "text-accent-yellow" : "text-brand-500",
        )}
      >
        <path
          d="M2 8c20-7 38 1 58-2s40-6 60-4 38 8 78 1"
          fill="none"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}
