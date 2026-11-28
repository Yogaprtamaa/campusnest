import { cn } from "@/lib/cn";

export function WaveDivider({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 60"
      preserveAspectRatio="none"
      className={cn("block w-full", className)}
    >
      <path
        d="M0 28C180 58 300 2 480 24s300 36 480 8 300-30 480-2v30H0Z"
        fill="currentColor"
      />
    </svg>
  );
}
